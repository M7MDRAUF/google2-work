import { randomUUID } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { getNextCronRun, parseCronExpression } from '../../core/cron';
import type { RunMode } from '../../core/types';
import {
  executeDiscoveryRun,
  type DiscoveryRunSummary,
  type RunDiscoveryOptions,
} from './pipeline';

export const DEFAULT_LEASE_NAME = 'discovery_runner';
export const DEFAULT_LEASE_TTL_MS = 15 * 60_000;

export function acquireLease(
  db: DatabaseSync,
  leaseName: string,
  holderId: string,
  ttlMs = DEFAULT_LEASE_TTL_MS,
  now = new Date(),
  runId: string | null = null,
): boolean {
  const nowIso = now.toISOString();
  const expiresIso = new Date(now.getTime() + ttlMs).toISOString();

  db.exec('BEGIN IMMEDIATE');
  try {
    // Delete expired lease (crash recovery protocol)
    db.prepare('DELETE FROM scheduler_leases WHERE lease_name = ? AND expires_at <= ?').run(
      leaseName,
      nowIso,
    );

    const existing = db
      .prepare('SELECT holder_id FROM scheduler_leases WHERE lease_name = ?')
      .get(leaseName) as { holder_id: string } | undefined;

    if (existing) {
      db.exec('COMMIT');
      return false;
    }

    db.prepare(
      `INSERT INTO scheduler_leases (lease_name, holder_id, acquired_at, expires_at, run_id)
       VALUES (?, ?, ?, ?, ?)`,
    ).run(leaseName, holderId, nowIso, expiresIso, runId);

    db.exec('COMMIT');
    return true;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export function releaseLease(db: DatabaseSync, leaseName: string, holderId: string): void {
  db.prepare('DELETE FROM scheduler_leases WHERE lease_name = ? AND holder_id = ?').run(
    leaseName,
    holderId,
  );
}

export interface SchedulerStatusSnapshot {
  paused: boolean;
  cronExpression: string;
  timezone: string;
  allowUsRemote: boolean;
  lastScheduledFor: string | null;
  nextScheduledForUtc: string;
  activeLease: {
    holderId: string;
    acquiredAt: string;
    expiresAt: string;
  } | null;
}

export function getSchedulerStatus(db: DatabaseSync, now = new Date()): SchedulerStatusSnapshot {
  const row = db.prepare('SELECT * FROM scheduler_state WHERE id = ?').get('default') as {
    paused: number;
    cron_expression: string;
    timezone: string;
    allow_us_remote: number;
    last_scheduled_for: string | null;
  };
  parseCronExpression(row.cron_expression);
  const nextRun = getNextCronRun(row.cron_expression, now, row.timezone);
  const lease = db
    .prepare(
      'SELECT holder_id, acquired_at, expires_at FROM scheduler_leases WHERE lease_name = ? AND expires_at > ?',
    )
    .get(DEFAULT_LEASE_NAME, now.toISOString()) as
    { holder_id: string; acquired_at: string; expires_at: string } | undefined;

  return {
    paused: Boolean(row.paused),
    cronExpression: row.cron_expression,
    timezone: row.timezone,
    allowUsRemote: Boolean(row.allow_us_remote),
    lastScheduledFor: row.last_scheduled_for,
    nextScheduledForUtc: nextRun.toISOString(),
    activeLease: lease
      ? {
          holderId: lease.holder_id,
          acquiredAt: lease.acquired_at,
          expiresAt: lease.expires_at,
        }
      : null,
  };
}

export async function runLeasedDiscovery(
  db: DatabaseSync,
  options: Omit<RunDiscoveryOptions, 'scheduledFor'> & {
    scheduledFor?: string | null;
    holderId?: string;
    leaseTtlMs?: number;
    forceWhenPaused?: boolean;
  },
): Promise<{ executed: boolean; reason?: string; summary?: DiscoveryRunSummary }> {
  const state = db
    .prepare('SELECT paused, cron_expression, timezone FROM scheduler_state WHERE id = ?')
    .get('default') as { paused: number; cron_expression: string; timezone: string };

  if (state.paused && !options.forceWhenPaused && options.triggerType === 'scheduled') {
    return { executed: false, reason: 'SCHEDULER_PAUSED' };
  }

  const holderId = options.holderId ?? `worker-${randomUUID().slice(0, 8)}`;
  const acquired = acquireLease(
    db,
    DEFAULT_LEASE_NAME,
    holderId,
    options.leaseTtlMs ?? DEFAULT_LEASE_TTL_MS,
  );
  if (!acquired) {
    return { executed: false, reason: 'LEASE_ALREADY_HELD' };
  }

  try {
    const scheduledFor = options.scheduledFor ?? new Date().toISOString();
    const summary = await executeDiscoveryRun(db, {
      ...options,
      scheduledFor,
    });
    if (options.triggerType === 'scheduled') {
      db.prepare(
        'UPDATE scheduler_state SET last_scheduled_for = ?, updated_at = ? WHERE id = ?',
      ).run(scheduledFor, new Date().toISOString(), 'default');
    }
    return { executed: true, summary };
  } finally {
    releaseLease(db, DEFAULT_LEASE_NAME, holderId);
  }
}

export function startBackgroundScheduler(
  db: DatabaseSync,
  mode: RunMode = 'live',
): { stop: () => void } {
  if (process.env.SCHEDULER_ENABLED === 'false') {
    return { stop: () => {} };
  }

  let running = false;
  const checkAndTrigger = async () => {
    if (running) return;
    running = true;
    try {
      const status = getSchedulerStatus(db);
      if (status.paused) return;

      const now = new Date();
      const twoHoursMs = 2 * 60 * 60 * 1000;
      const lastMs = status.lastScheduledFor ? new Date(status.lastScheduledFor).getTime() : 0;

      // Trigger if never scheduled yet or if >= 2 hours elapsed since last scheduled slot and minute == 0..5
      const activation = db
        .prepare('SELECT status FROM activation_state WHERE id = ?')
        .get('default') as { status: string };

      if (activation.status === 'completed' && now.getTime() - lastMs >= twoHoursMs) {
        const slot = new Date(Math.floor(now.getTime() / (60 * 60 * 1000)) * (60 * 60 * 1000));
        await runLeasedDiscovery(db, {
          triggerType: 'scheduled',
          mode,
          scheduledFor: slot.toISOString(),
        });
      }
    } catch (err) {
      db.prepare(
        `INSERT INTO system_events (id, event_type, severity, occurred_at, run_id, metadata_redacted)
         VALUES (?, 'scheduler_tick_error', 'error', ?, NULL, ?)`,
      ).run(
        randomUUID(),
        new Date().toISOString(),
        JSON.stringify({ message: err instanceof Error ? err.message : String(err) }),
      );
    } finally {
      running = false;
    }
  };

  const timer = setInterval(() => {
    void checkAndTrigger();
  }, 60_000);

  return {
    stop: () => clearInterval(timer),
  };
}
