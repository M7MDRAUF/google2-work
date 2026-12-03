import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { MANDATORY_SOURCE_SEEDS } from '../../core/sourceRegistry';
import { runMigrations } from './migrations';

export const APP_CODE_VERSION = '1.0.0';
export const DEFAULT_SCOPE_VERSION = 'seattle-link-1-2-v1';

export function openDatabase(dbPath: string): DatabaseSync {
  const isMemory = dbPath === ':memory:';
  const resolved = isMemory ? ':memory:' : resolve(process.cwd(), dbPath);
  if (!isMemory) {
    mkdirSync(dirname(resolved), { recursive: true });
  }
  const db = new DatabaseSync(resolved);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA busy_timeout = 5000;');
  runMigrations(db);
  seedInitialState(db);
  return db;
}

export function seedInitialState(db: DatabaseSync): void {
  const now = new Date().toISOString();

  // Ensure activation_state singleton exists
  db.prepare(
    `INSERT OR IGNORE INTO activation_state (
      id, scope_version, activation_started_at, activation_completed_at, status, baseline_run_id, created_at, updated_at
    ) VALUES (?, ?, NULL, NULL, 'pending', NULL, ?, ?)`,
  ).run('default', DEFAULT_SCOPE_VERSION, now, now);

  // Ensure scheduler_state singleton exists
  db.prepare(
    `INSERT OR IGNORE INTO scheduler_state (
      id, paused, cron_expression, timezone, allow_us_remote, last_scheduled_for, updated_at
    ) VALUES (?, 0, ?, ?, 0, NULL, ?)`,
  ).run(
    'default',
    process.env.SCHEDULER_CRON || '0 */2 * * *',
    process.env.SCHEDULER_TIMEZONE || 'America/Los_Angeles',
    now,
  );

  // Idempotently seed all 102 mandatory sources while preserving operator enabled overrides if already present
  const insertSource = db.prepare(`
    INSERT INTO sources (
      id, name, domain, source_type, access_method, enabled, rate_limit_policy,
      robots_reviewed_at, terms_reviewed_at, robots_posture, parser_version,
      last_validated_at, adapter_key, tenant_slug, evidence_url
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      name = excluded.name,
      source_type = excluded.source_type,
      access_method = excluded.access_method,
      robots_reviewed_at = excluded.robots_reviewed_at,
      terms_reviewed_at = excluded.terms_reviewed_at,
      robots_posture = excluded.robots_posture,
      parser_version = excluded.parser_version,
      adapter_key = excluded.adapter_key,
      tenant_slug = excluded.tenant_slug,
      evidence_url = excluded.evidence_url,
      enabled = CASE WHEN excluded.access_method IN ('disabled_compliance', 'manual_registry_only') THEN 0 ELSE sources.enabled END
  `);

  db.exec('BEGIN IMMEDIATE');
  try {
    for (const s of MANDATORY_SOURCE_SEEDS) {
      insertSource.run(
        s.srcId,
        s.name,
        s.domain,
        s.sourceType,
        s.accessMethod,
        s.enabled ? 1 : 0,
        JSON.stringify(s.rateLimitPolicy),
        s.robotsReviewedAt,
        s.termsReviewedAt,
        s.robotsPosture,
        s.parserVersion,
        s.adapterKey,
        s.tenantSlug ?? null,
        s.evidenceUrl,
      );
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}
