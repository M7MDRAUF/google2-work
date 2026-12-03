import type { DatabaseSync } from 'node:sqlite';

export interface Migration {
  version: string;
  name: string;
  upSql: string;
  downSql: string;
}

export const MIGRATIONS: readonly Migration[] = [
  {
    version: '001',
    name: 'initial_job_discovery_schema',
    upSql: `
      CREATE TABLE IF NOT EXISTS activation_state (
        id TEXT PRIMARY KEY,
        scope_version TEXT NOT NULL,
        activation_started_at TEXT,
        activation_completed_at TEXT,
        status TEXT NOT NULL CHECK (status IN ('pending', 'in_progress', 'completed', 'failed')),
        baseline_run_id TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS sources (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        domain TEXT NOT NULL UNIQUE,
        source_type TEXT NOT NULL CHECK (source_type IN ('ats_platform', 'employer_career_site', 'specialized_employer')),
        access_method TEXT NOT NULL CHECK (access_method IN ('official_json_api', 'workday_cxs_json', 'structured_json_ld_sitemap', 'manual_registry_only', 'disabled_compliance')),
        enabled INTEGER NOT NULL DEFAULT 0 CHECK (enabled IN (0, 1)),
        rate_limit_policy TEXT NOT NULL,
        robots_reviewed_at TEXT NOT NULL,
        terms_reviewed_at TEXT NOT NULL,
        robots_posture TEXT NOT NULL,
        parser_version TEXT NOT NULL,
        last_validated_at TEXT,
        adapter_key TEXT NOT NULL,
        tenant_slug TEXT,
        evidence_url TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS crawl_runs (
        id TEXT PRIMARY KEY,
        trigger_type TEXT NOT NULL CHECK (trigger_type IN ('activation_baseline', 'scheduled', 'manual')),
        mode TEXT NOT NULL CHECK (mode IN ('live', 'test')),
        scheduled_for TEXT,
        started_at TEXT NOT NULL,
        completed_at TEXT,
        status TEXT NOT NULL CHECK (status IN ('running', 'completed', 'failed', 'partial')),
        source_count INTEGER NOT NULL DEFAULT 0,
        listing_count INTEGER NOT NULL DEFAULT 0,
        new_count INTEGER NOT NULL DEFAULT 0,
        notified_count INTEGER NOT NULL DEFAULT 0,
        error_count INTEGER NOT NULL DEFAULT 0,
        code_version TEXT NOT NULL,
        summary_json TEXT
      );

      CREATE TABLE IF NOT EXISTS jobs (
        id TEXT PRIMARY KEY,
        source_id TEXT NOT NULL REFERENCES sources(id) ON DELETE RESTRICT,
        external_job_id TEXT NOT NULL,
        canonical_url TEXT NOT NULL UNIQUE,
        raw_url TEXT NOT NULL,
        company_raw TEXT NOT NULL,
        company_normalized TEXT NOT NULL,
        title_raw TEXT NOT NULL,
        title_normalized TEXT NOT NULL,
        location_raw TEXT NOT NULL,
        location_normalized TEXT NOT NULL,
        location_class TEXT NOT NULL,
        employment_type TEXT,
        source_posted_at TEXT,
        source_updated_at TEXT,
        date_confidence TEXT NOT NULL CHECK (date_confidence IN ('official_exact', 'official_date_only', 'derived_low_confidence', 'absent')),
        first_seen_at TEXT NOT NULL,
        last_seen_at TEXT NOT NULL,
        first_eligible_at TEXT,
        baseline_suppressed INTEGER NOT NULL DEFAULT 0 CHECK (baseline_suppressed IN (0, 1)),
        active_status TEXT NOT NULL CHECK (active_status IN ('active', 'closed', 'quarantined')),
        content_hash TEXT NOT NULL,
        identity_fingerprint TEXT NOT NULL,
        prior_related_job_id TEXT REFERENCES jobs(id) ON DELETE SET NULL,
        UNIQUE (source_id, external_job_id)
      );

      CREATE INDEX IF NOT EXISTS idx_jobs_identity_fp ON jobs(identity_fingerprint);
      CREATE INDEX IF NOT EXISTS idx_jobs_company_title ON jobs(company_normalized, title_normalized);
      CREATE INDEX IF NOT EXISTS idx_jobs_first_seen ON jobs(first_seen_at);

      CREATE TABLE IF NOT EXISTS job_observations (
        id TEXT PRIMARY KEY,
        job_id TEXT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
        run_id TEXT NOT NULL REFERENCES crawl_runs(id) ON DELETE CASCADE,
        observed_at TEXT NOT NULL,
        payload_hash TEXT NOT NULL,
        http_status INTEGER NOT NULL,
        parser_version TEXT NOT NULL,
        raw_snapshot_reference TEXT NOT NULL,
        change_summary TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_observations_job_run ON job_observations(job_id, run_id);

      CREATE TABLE IF NOT EXISTS qualification_results (
        id TEXT PRIMARY KEY,
        job_id TEXT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
        rule_version TEXT NOT NULL,
        evaluated_at TEXT NOT NULL,
        eligible INTEGER NOT NULL CHECK (eligible IN (0, 1)),
        quarantined INTEGER NOT NULL DEFAULT 0 CHECK (quarantined IN (0, 1)),
        title_reasons TEXT NOT NULL,
        location_reasons TEXT NOT NULL,
        date_reasons TEXT NOT NULL,
        exclusion_reasons TEXT NOT NULL,
        review_reasons TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_qual_job_eval ON qualification_results(job_id, evaluated_at);

      CREATE TABLE IF NOT EXISTS notification_deliveries (
        id TEXT PRIMARY KEY,
        job_id TEXT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
        destination_id TEXT NOT NULL,
        channel TEXT NOT NULL,
        payload_version TEXT NOT NULL,
        idempotency_key TEXT NOT NULL UNIQUE,
        attempted_at TEXT NOT NULL,
        delivered_at TEXT,
        status TEXT NOT NULL CHECK (status IN ('pending', 'delivered', 'failed_retryable', 'failed_permanent', 'suppressed')),
        provider_message_id TEXT,
        failure_code TEXT,
        retry_count INTEGER NOT NULL DEFAULT 0,
        redacted_response TEXT
      );

      CREATE INDEX IF NOT EXISTS idx_notif_job_status ON notification_deliveries(job_id, status);

      CREATE TABLE IF NOT EXISTS source_failures (
        id TEXT PRIMARY KEY,
        source_id TEXT NOT NULL REFERENCES sources(id) ON DELETE CASCADE,
        run_id TEXT NOT NULL REFERENCES crawl_runs(id) ON DELETE CASCADE,
        occurred_at TEXT NOT NULL,
        failure_class TEXT NOT NULL,
        retryable INTEGER NOT NULL CHECK (retryable IN (0, 1)),
        http_status INTEGER,
        message_redacted TEXT NOT NULL,
        next_retry_at TEXT
      );

      CREATE TABLE IF NOT EXISTS system_events (
        id TEXT PRIMARY KEY,
        event_type TEXT NOT NULL,
        severity TEXT NOT NULL CHECK (severity IN ('info', 'warn', 'error')),
        occurred_at TEXT NOT NULL,
        run_id TEXT,
        metadata_redacted TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS scheduler_leases (
        lease_name TEXT PRIMARY KEY,
        holder_id TEXT NOT NULL,
        acquired_at TEXT NOT NULL,
        expires_at TEXT NOT NULL,
        run_id TEXT
      );

      CREATE TABLE IF NOT EXISTS scheduler_state (
        id TEXT PRIMARY KEY,
        paused INTEGER NOT NULL DEFAULT 0 CHECK (paused IN (0, 1)),
        cron_expression TEXT NOT NULL,
        timezone TEXT NOT NULL,
        allow_us_remote INTEGER NOT NULL DEFAULT 0 CHECK (allow_us_remote IN (0, 1)),
        last_scheduled_for TEXT,
        updated_at TEXT NOT NULL
      );
    `,
    downSql: `
      DROP TABLE IF EXISTS scheduler_state;
      DROP TABLE IF EXISTS scheduler_leases;
      DROP TABLE IF EXISTS system_events;
      DROP TABLE IF EXISTS source_failures;
      DROP TABLE IF EXISTS notification_deliveries;
      DROP TABLE IF EXISTS qualification_results;
      DROP TABLE IF EXISTS job_observations;
      DROP TABLE IF EXISTS jobs;
      DROP TABLE IF EXISTS crawl_runs;
      DROP TABLE IF EXISTS sources;
      DROP TABLE IF EXISTS activation_state;
    `,
  },
];

export function runMigrations(db: DatabaseSync): string[] {
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      applied_at TEXT NOT NULL
    );
  `);

  const applied = new Set<string>(
    (db.prepare('SELECT version FROM schema_migrations').all() as Array<{ version: string }>).map(
      (r) => r.version,
    ),
  );

  const newlyApplied: string[] = [];
  for (const m of MIGRATIONS) {
    if (applied.has(m.version)) {
      continue;
    }
    db.exec('BEGIN IMMEDIATE');
    try {
      db.exec(m.upSql);
      db.prepare('INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)').run(
        m.version,
        m.name,
        new Date().toISOString(),
      );
      db.exec('COMMIT');
      newlyApplied.push(m.version);
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
  }
  return newlyApplied;
}

export function rollbackLastMigration(db: DatabaseSync): string | null {
  const row = db
    .prepare('SELECT version FROM schema_migrations ORDER BY version DESC LIMIT 1')
    .get() as { version: string } | undefined;
  if (!row) {
    return null;
  }
  const migration = MIGRATIONS.find((m) => m.version === row.version);
  if (!migration) {
    throw new Error(`Migration ${row.version} not found for rollback`);
  }
  db.exec('BEGIN IMMEDIATE');
  try {
    db.exec(migration.downSql);
    db.prepare('DELETE FROM schema_migrations WHERE version = ?').run(migration.version);
    db.exec('COMMIT');
    return migration.version;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}
