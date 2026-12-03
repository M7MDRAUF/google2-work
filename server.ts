import 'dotenv/config';
import express from 'express';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer as createViteServer } from 'vite';
import { z } from 'zod';
import {
  ADJACENT_MUNICIPALITIES,
  CORE_CORRIDOR_CITIES,
  GEOGRAPHY_POLICY_VERSION,
  TRANSIT_STATION_ANCHORS,
  evaluateLocations,
} from './src/core/geography';
import {
  MANDATORY_TITLE_SEEDS,
  TITLE_TAXONOMY_VERSION,
  evaluateTitle,
} from './src/core/titleTaxonomy';
import { redactSensitiveString } from './src/core/security';
import { getSourceAdapter } from './src/server/adapters/registry';
import type { SourceConfigRow } from './src/server/adapters/types';
import { openDatabase } from './src/server/db/database';
import { validateNotificationConfig } from './src/server/services/notifier';
import {
  getSchedulerStatus,
  runLeasedDiscovery,
  startBackgroundScheduler,
} from './src/server/services/scheduler';

const PORT = Number(process.env.PORT) || 3000;
const DB_PATH = process.env.DATABASE_PATH || 'data/job_discovery.db';

const RunExecuteSchema = z.object({
  triggerType: z.enum(['activation_baseline', 'manual']).default('manual'),
  mode: z.enum(['live', 'test']).default('live'),
  sourceIds: z.array(z.string().min(1)).max(50).optional(),
  testWebhookUrl: z.string().url().optional(),
});

const SandboxEvalSchema = z.object({
  title: z.string().max(500),
  location: z.string().max(500),
  allowUsRemote: z.boolean().optional(),
});

async function startServer() {
  const db = openDatabase(DB_PATH);
  const schedulerHandle = startBackgroundScheduler(db, 'live');
  const app = express();

  app.use(express.json({ limit: '256kb' }));

  // Health Check: process liveness + SQLite readiness + scheduler freshness
  app.get('/api/health', (_req, res) => {
    try {
      const dbCheck = db.prepare('SELECT 1 AS ok').get() as { ok: number };
      const activation = db
        .prepare('SELECT * FROM activation_state WHERE id = ?')
        .get('default') as {
        status: string;
        activation_completed_at: string | null;
      };
      const lastCompletedRun = db
        .prepare(
          "SELECT id, completed_at, status FROM crawl_runs WHERE status IN ('completed', 'partial') ORDER BY completed_at DESC LIMIT 1",
        )
        .get() as { id: string; completed_at: string | null; status: string } | undefined;

      const scheduler = getSchedulerStatus(db);
      const staleThresholdMs = 4 * 60 * 60 * 1000; // 2x two-hour interval
      let schedulerFresh = true;
      if (
        activation.status === 'completed' &&
        !scheduler.paused &&
        lastCompletedRun?.completed_at
      ) {
        const ageMs = Date.now() - new Date(lastCompletedRun.completed_at).getTime();
        schedulerFresh = ageMs <= staleThresholdMs;
      }

      res.json({
        status: dbCheck.ok === 1 ? 'ok' : 'degraded',
        liveness: 'up',
        databaseReady: dbCheck.ok === 1,
        activationStatus: activation.status,
        schedulerPaused: scheduler.paused,
        schedulerFresh,
        lastCompletedRunAt: lastCompletedRun?.completed_at ?? null,
        nextScheduledForUtc: scheduler.nextScheduledForUtc,
      });
    } catch (err) {
      res.status(503).json({
        status: 'unhealthy',
        error: redactSensitiveString(err instanceof Error ? err.message : String(err)),
      });
    }
  });

  app.get('/api/overview', (_req, res) => {
    const activation = db.prepare('SELECT * FROM activation_state WHERE id = ?').get('default');
    const scheduler = getSchedulerStatus(db);
    const notificationConfig = validateNotificationConfig();

    const jobCounts = db
      .prepare(
        `SELECT
          COUNT(*) AS totalJobs,
          SUM(CASE WHEN baseline_suppressed = 1 THEN 1 ELSE 0 END) AS baselineSuppressed,
          SUM(CASE WHEN active_status = 'quarantined' THEN 1 ELSE 0 END) AS quarantinedJobs,
          SUM(CASE WHEN first_eligible_at IS NOT NULL THEN 1 ELSE 0 END) AS eligibleJobs
         FROM jobs`,
      )
      .get();

    const sourceCounts = db
      .prepare(
        `SELECT
          COUNT(*) AS totalSources,
          SUM(CASE WHEN enabled = 1 THEN 1 ELSE 0 END) AS enabledSources,
          SUM(CASE WHEN access_method = 'disabled_compliance' THEN 1 ELSE 0 END) AS disabledComplianceSources
         FROM sources`,
      )
      .get();

    const deliveryCounts = db
      .prepare(
        `SELECT
          SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS deliveredCount,
          SUM(CASE WHEN status IN ('failed_permanent', 'failed_retryable') THEN 1 ELSE 0 END) AS failedCount
         FROM notification_deliveries`,
      )
      .get();

    const recentRuns = db
      .prepare('SELECT * FROM crawl_runs ORDER BY started_at DESC LIMIT 15')
      .all();

    const recentEvents = db
      .prepare('SELECT * FROM system_events ORDER BY occurred_at DESC LIMIT 15')
      .all();

    const sourceYieldTop = db
      .prepare(
        `SELECT s.id, s.domain, s.adapter_key AS adapterKey, s.tenant_slug AS tenantSlug,
                COUNT(j.id) AS jobCount
         FROM sources s
         JOIN jobs j ON j.source_id = s.id
         GROUP BY s.id
         ORDER BY jobCount DESC
         LIMIT 8`,
      )
      .all();

    const locationBreakdown = db
      .prepare(
        `SELECT location_class AS locationClass, COUNT(*) AS count
         FROM jobs
         GROUP BY location_class
         ORDER BY count DESC`,
      )
      .all();

    res.json({
      activation,
      scheduler,
      notificationConfig,
      counts: {
        ...(jobCounts as object),
        ...(sourceCounts as object),
        ...(deliveryCounts as object),
        mandatoryTitles: MANDATORY_TITLE_SEEDS.length,
        corridorStations: TRANSIT_STATION_ANCHORS.length,
      },
      sourceYieldTop,
      locationBreakdown,
      recentRuns,
      recentEvents,
    });
  });

  app.get('/api/jobs', (req, res) => {
    const q = String(req.query.q ?? '')
      .trim()
      .toLowerCase();
    const filter = String(req.query.filter ?? 'all');
    const locationClass = String(req.query.locationClass ?? 'all');
    const limit = Math.min(Math.max(Number(req.query.limit) || 100, 1), 250);

    const conditions: string[] = [];
    const params: Array<string | number> = [];

    if (q) {
      conditions.push(
        '(LOWER(j.title_raw) LIKE ? OR LOWER(j.company_raw) LIKE ? OR LOWER(j.location_raw) LIKE ?)',
      );
      params.push(`%${q}%`, `%${q}%`, `%${q}%`);
    }
    if (filter === 'eligible') {
      conditions.push('j.first_eligible_at IS NOT NULL');
    } else if (filter === 'baseline_suppressed') {
      conditions.push('j.baseline_suppressed = 1');
    } else if (filter === 'quarantined') {
      conditions.push("j.active_status = 'quarantined'");
    } else if (filter === 'notified') {
      conditions.push(
        "EXISTS (SELECT 1 FROM notification_deliveries nd WHERE nd.job_id = j.id AND nd.status = 'delivered')",
      );
    }
    if (locationClass === 'corridor') {
      conditions.push(
        "j.location_class IN ('exact_city', 'transit_corridor', 'nearby_municipality', 'hybrid_regional', 'remote_eligible')",
      );
    } else if (locationClass !== 'all') {
      conditions.push('j.location_class = ?');
      params.push(locationClass);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `
      SELECT j.*, s.name AS source_name, s.access_method AS source_access_method,
             qr.eligible AS qual_eligible, qr.quarantined AS qual_quarantined,
             qr.title_reasons, qr.location_reasons, qr.date_reasons, qr.exclusion_reasons, qr.review_reasons,
             (SELECT status FROM notification_deliveries nd WHERE nd.job_id = j.id ORDER BY attempted_at DESC LIMIT 1) AS delivery_status
      FROM jobs j
      JOIN sources s ON s.id = j.source_id
      LEFT JOIN qualification_results qr ON qr.id = (
        SELECT id FROM qualification_results q2 WHERE q2.job_id = j.id ORDER BY q2.evaluated_at DESC LIMIT 1
      )
      ${whereClause}
      ORDER BY j.first_seen_at DESC
      LIMIT ?
    `;

    const rows = db.prepare(sql).all(...params, limit);
    res.json({ jobs: rows });
  });

  app.get('/api/jobs/:id', (req, res) => {
    const job = db
      .prepare(
        `SELECT j.*, s.name AS source_name, s.domain AS source_domain
         FROM jobs j JOIN sources s ON s.id = j.source_id WHERE j.id = ?`,
      )
      .get(req.params.id);
    if (!job) {
      res.status(404).json({ error: 'Job not found' });
      return;
    }
    const observations = db
      .prepare('SELECT * FROM job_observations WHERE job_id = ? ORDER BY observed_at DESC')
      .all(req.params.id);
    const qualifications = db
      .prepare('SELECT * FROM qualification_results WHERE job_id = ? ORDER BY evaluated_at DESC')
      .all(req.params.id);
    const deliveries = db
      .prepare('SELECT * FROM notification_deliveries WHERE job_id = ? ORDER BY attempted_at DESC')
      .all(req.params.id);

    res.json({ job, observations, qualifications, deliveries });
  });

  app.get('/api/sources', (_req, res) => {
    const sources = db
      .prepare(
        `SELECT s.*,
          (SELECT COUNT(*) FROM jobs j WHERE j.source_id = s.id) AS job_count,
          (SELECT COUNT(*) FROM source_failures sf WHERE sf.source_id = s.id) AS failure_count
         FROM sources s
         ORDER BY s.id ASC`,
      )
      .all();
    res.json({ sources });
  });

  app.post('/api/sources/:id/toggle', (req, res) => {
    const source = db.prepare('SELECT * FROM sources WHERE id = ?').get(req.params.id) as
      SourceConfigRow | undefined;
    if (!source) {
      res.status(404).json({ error: 'Source not found' });
      return;
    }
    if (source.access_method === 'disabled_compliance' && !source.enabled) {
      res.status(400).json({
        error: 'Cannot auto-enable a compliance-disabled source without legal/robots review.',
      });
      return;
    }
    const nextEnabled = source.enabled ? 0 : 1;
    db.prepare('UPDATE sources SET enabled = ? WHERE id = ?').run(nextEnabled, source.id);
    res.json({ id: source.id, enabled: Boolean(nextEnabled) });
  });

  app.post('/api/sources/:id/health-check', async (req, res) => {
    try {
      const source = db.prepare('SELECT * FROM sources WHERE id = ?').get(req.params.id) as
        SourceConfigRow | undefined;
      if (!source) {
        res.status(404).json({ error: 'Source not found' });
        return;
      }
      const adapter = getSourceAdapter(source.adapter_key);
      const health = await adapter.healthCheck(source);
      if (health.healthy) {
        db.prepare('UPDATE sources SET last_validated_at = ? WHERE id = ?').run(
          new Date().toISOString(),
          source.id,
        );
      }
      res.json({ sourceId: source.id, ...health });
    } catch (err) {
      res.status(500).json({
        error: redactSensitiveString(err instanceof Error ? err.message : String(err)),
      });
    }
  });

  app.get('/api/taxonomy', (_req, res) => {
    res.json({
      version: TITLE_TAXONOMY_VERSION,
      count: MANDATORY_TITLE_SEEDS.length,
      titles: MANDATORY_TITLE_SEEDS,
    });
  });

  app.post('/api/taxonomy/evaluate', (req, res) => {
    const parsed = SandboxEvalSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid input' });
      return;
    }
    const schedulerRow = db
      .prepare('SELECT allow_us_remote FROM scheduler_state WHERE id = ?')
      .get('default') as { allow_us_remote: number };
    const titleResult = evaluateTitle(parsed.data.title);
    const geographyResult = evaluateLocations([parsed.data.location], {
      allowUsRemote: parsed.data.allowUsRemote ?? Boolean(schedulerRow.allow_us_remote),
    });
    res.json({ titleResult, geographyResult });
  });

  app.get('/api/geography', (_req, res) => {
    const schedulerRow = db
      .prepare('SELECT allow_us_remote FROM scheduler_state WHERE id = ?')
      .get('default') as { allow_us_remote: number };
    res.json({
      version: GEOGRAPHY_POLICY_VERSION,
      allowUsRemote: Boolean(schedulerRow.allow_us_remote),
      coreCities: CORE_CORRIDOR_CITIES,
      adjacentMunicipalities: ADJACENT_MUNICIPALITIES,
      stations: TRANSIT_STATION_ANCHORS,
    });
  });

  app.get('/api/notifications', (_req, res) => {
    const deliveries = db
      .prepare(
        `SELECT nd.*, j.title_raw, j.company_raw, j.canonical_url
         FROM notification_deliveries nd
         JOIN jobs j ON j.id = nd.job_id
         ORDER BY nd.attempted_at DESC
         LIMIT 100`,
      )
      .all();
    res.json({
      config: validateNotificationConfig(),
      deliveries,
    });
  });

  app.post('/api/runs/execute', async (req, res) => {
    const parsed = RunExecuteSchema.safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid run request parameters' });
      return;
    }
    try {
      const result = await runLeasedDiscovery(db, {
        triggerType: parsed.data.triggerType,
        mode: parsed.data.mode,
        sourceIds: parsed.data.sourceIds,
        testWebhookUrl: parsed.data.mode === 'test' ? parsed.data.testWebhookUrl : undefined,
        forceWhenPaused: true,
      });
      if (!result.executed) {
        res.status(409).json(result);
        return;
      }
      res.json(result.summary);
    } catch (err) {
      res.status(500).json({
        error: redactSensitiveString(err instanceof Error ? err.message : String(err)),
      });
    }
  });

  app.post('/api/scheduler/toggle-pause', (_req, res) => {
    const current = db
      .prepare('SELECT paused FROM scheduler_state WHERE id = ?')
      .get('default') as {
      paused: number;
    };
    const nextPaused = current.paused ? 0 : 1;
    db.prepare('UPDATE scheduler_state SET paused = ?, updated_at = ? WHERE id = ?').run(
      nextPaused,
      new Date().toISOString(),
      'default',
    );
    res.json(getSchedulerStatus(db));
  });

  app.post('/api/scheduler/toggle-remote', (_req, res) => {
    const current = db
      .prepare('SELECT allow_us_remote FROM scheduler_state WHERE id = ?')
      .get('default') as { allow_us_remote: number };
    const nextRemote = current.allow_us_remote ? 0 : 1;
    db.prepare('UPDATE scheduler_state SET allow_us_remote = ?, updated_at = ? WHERE id = ?').run(
      nextRemote,
      new Date().toISOString(),
      'default',
    );
    res.json(getSchedulerStatus(db));
  });

  app.post('/api/scheduler/tick', async (req, res) => {
    const expectedToken = (process.env.ADMIN_TRIGGER_TOKEN ?? '').trim();
    if (expectedToken) {
      const auth = req.header('authorization') ?? '';
      if (auth !== `Bearer ${expectedToken}`) {
        res.status(401).json({ error: 'Unauthorized scheduler tick' });
        return;
      }
    }
    try {
      const result = await runLeasedDiscovery(db, {
        triggerType: 'scheduled',
        mode: 'live',
        scheduledFor: new Date().toISOString(),
      });
      res.json(result);
    } catch (err) {
      res.status(500).json({
        error: redactSensitiveString(err instanceof Error ? err.message : String(err)),
      });
    }
  });

  app.get('/api/governance', (_req, res) => {
    const docs = [
      'AUDIT_REPORT.md',
      'CANONICAL_IMPLEMENTATION_PLAN.md',
      'EXECUTION_LEDGER.md',
      'DEFECT_AND_DECISION_REGISTER.md',
      'SOURCE_REGISTRY.md',
      'TITLE_TAXONOMY.md',
      'GEOGRAPHY_POLICY.md',
      'DATA_CONTRACTS.md',
      'SECURITY_AND_COMPLIANCE.md',
      'TEST_EVIDENCE.md',
      'FINAL_CERTIFICATION_REPORT.md',
    ].map((fileName) => {
      const full = resolve(process.cwd(), fileName);
      const exists = existsSync(full);
      const preview = exists ? readFileSync(full, 'utf8').slice(0, 1200) : '';
      return { fileName, exists, preview };
    });
    res.json({ docs });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(resolve(process.cwd(), 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(resolve(process.cwd(), 'dist/index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });

  const shutdown = () => {
    schedulerHandle.stop();
    server.close(() => {
      db.close();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

void startServer();
