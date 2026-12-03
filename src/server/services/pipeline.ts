import { randomUUID } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import {
  canonicalizeUrl,
  computeContentHash,
  computeIdentityFingerprint,
  normalizeCompanyName,
  resolveJobIdentity,
  type ExistingJobIdentity,
} from '../../core/dedup';
import { evaluateFreshness } from '../../core/freshness';
import { evaluateLocations } from '../../core/geography';
import { evaluateQualification } from '../../core/qualification';
import { boundField, redactSensitiveString } from '../../core/security';
import { evaluateTitle } from '../../core/titleTaxonomy';
import type { RawJobListing, RunMode, RunTriggerType } from '../../core/types';
import { verifyUrlReachable } from '../adapters/httpClient';
import { getSourceAdapter } from '../adapters/registry';
import type { SourceConfigRow } from '../adapters/types';
import { APP_CODE_VERSION } from '../db/database';
import { emitStructuredLog } from './logger';
import { deliverNotification } from './notifier';

export interface RunDiscoveryOptions {
  triggerType: RunTriggerType;
  mode: RunMode;
  scheduledFor?: string | null;
  sourceIds?: string[];
  testWebhookUrl?: string;
  liveWebhookUrl?: string;
  fetchImpl?: typeof fetch;
  skipUrlReachabilityCheck?: boolean;
  simulateBaselineFailure?: boolean;
  fixtureOverrides?: Record<string, RawJobListing[]>;
  silentLogs?: boolean;
}

export interface DiscoveryRunSummary {
  runId: string;
  status: 'completed' | 'failed' | 'partial';
  triggerType: RunTriggerType;
  mode: RunMode;
  isBaseline: boolean;
  sourceCount: number;
  listingCount: number;
  newCount: number;
  eligibleCount: number;
  notifiedCount: number;
  suppressedCount: number;
  quarantinedCount: number;
  errorCount: number;
}

interface ActivationRow {
  id: string;
  activation_started_at: string | null;
  activation_completed_at: string | null;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  baseline_run_id: string | null;
}

export async function executeDiscoveryRun(
  db: DatabaseSync,
  options: RunDiscoveryOptions,
): Promise<DiscoveryRunSummary> {
  const runId = randomUUID();
  const startedAt = new Date().toISOString();

  const activationBefore = db
    .prepare(
      'SELECT id, activation_started_at, activation_completed_at, status, baseline_run_id FROM activation_state WHERE id = ?',
    )
    .get('default') as unknown as ActivationRow;

  const isBaseline =
    options.triggerType === 'activation_baseline' || activationBefore.status !== 'completed';

  const effectiveTrigger: RunTriggerType = isBaseline ? 'activation_baseline' : options.triggerType;

  db.prepare(
    `INSERT INTO crawl_runs (
      id, trigger_type, mode, scheduled_for, started_at, completed_at, status,
      source_count, listing_count, new_count, notified_count, error_count, code_version, summary_json
    ) VALUES (?, ?, ?, ?, ?, NULL, 'running', 0, 0, 0, 0, 0, ?, NULL)`,
  ).run(
    runId,
    effectiveTrigger,
    options.mode,
    options.scheduledFor ?? null,
    startedAt,
    APP_CODE_VERSION,
  );

  let activationStartedAt = activationBefore.activation_started_at;
  if (isBaseline) {
    activationStartedAt = startedAt;
    db.prepare(
      `UPDATE activation_state
       SET activation_started_at = ?, activation_completed_at = NULL, status = 'in_progress', baseline_run_id = ?, updated_at = ?
       WHERE id = 'default'`,
    ).run(activationStartedAt, runId, startedAt);
  }

  const schedulerRow = db
    .prepare('SELECT allow_us_remote FROM scheduler_state WHERE id = ?')
    .get('default') as { allow_us_remote: number } | undefined;
  const allowUsRemote = Boolean(schedulerRow?.allow_us_remote);

  let sources = db
    .prepare('SELECT * FROM sources WHERE enabled = 1 ORDER BY id ASC')
    .all() as unknown as SourceConfigRow[];
  if (options.sourceIds && options.sourceIds.length > 0) {
    const filter = new Set(options.sourceIds);
    sources = sources.filter((s) => filter.has(s.id));
  }

  let listingCount = 0;
  let newCount = 0;
  let eligibleCount = 0;
  let notifiedCount = 0;
  let suppressedCount = 0;
  let quarantinedCount = 0;
  let errorCount = 0;

  try {
    if (options.simulateBaselineFailure && isBaseline) {
      throw new Error('SIMULATED_BASELINE_ABORT');
    }

    for (const source of sources) {
      const t0 = Date.now();
      const adapter = getSourceAdapter(source.adapter_key);

      let listings: RawJobListing[] = [];
      let httpStatus = 200;

      if (options.fixtureOverrides && options.fixtureOverrides[source.id]) {
        listings = options.fixtureOverrides[source.id];
      } else {
        const discovery = await adapter.discover(source, {
          fetchImpl: options.fetchImpl,
          allowLocalTestHttp: options.mode === 'test',
        });
        httpStatus = discovery.httpStatus;
        listings = discovery.listings;

        if (discovery.failureClass) {
          errorCount++;
          db.prepare(
            `INSERT INTO source_failures (
              id, source_id, run_id, occurred_at, failure_class, retryable, http_status, message_redacted, next_retry_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          ).run(
            randomUUID(),
            source.id,
            runId,
            new Date().toISOString(),
            discovery.failureClass,
            discovery.retryable ? 1 : 0,
            discovery.httpStatus,
            redactSensitiveString(discovery.errorRedacted ?? discovery.failureClass),
            discovery.retryable ? new Date(Date.now() + 15 * 60_000).toISOString() : null,
          );
          emitStructuredLog(
            {
              level: 'warn',
              runId,
              sourceId: source.id,
              adapterVersion: adapter.parserVersion,
              stage: 'discover',
              durationMs: Date.now() - t0,
              resultClass: discovery.failureClass,
              errorRedacted: discovery.errorRedacted,
            },
            options.silentLogs,
          );
          continue;
        }

        if (discovery.quarantined.length > 0) {
          quarantinedCount += discovery.quarantined.length;
          for (const q of discovery.quarantined.slice(0, 5)) {
            db.prepare(
              `INSERT INTO system_events (id, event_type, severity, occurred_at, run_id, metadata_redacted)
               VALUES (?, 'quarantined_malformed_record', 'warn', ?, ?, ?)`,
            ).run(randomUUID(), new Date().toISOString(), runId, JSON.stringify(q));
          }
        }
      }

      db.prepare('UPDATE sources SET last_validated_at = ? WHERE id = ?').run(
        new Date().toISOString(),
        source.id,
      );

      // Load existing jobs for identity matching
      const existingJobs = db
        .prepare(
          `SELECT id, source_id AS sourceId, external_job_id AS externalJobId,
                  canonical_url AS canonicalUrl, company_normalized AS companyNormalized,
                  title_normalized AS titleNormalized, source_posted_at AS sourcePostedAt
           FROM jobs`,
        )
        .all() as unknown as ExistingJobIdentity[];

      for (const raw of listings) {
        listingCount++;
        const now = new Date().toISOString();
        const canonicalUrl = canonicalizeUrl(raw.applyUrl ?? raw.url);
        const companyNormalized = normalizeCompanyName(raw.company);
        const titleEval = evaluateTitle(raw.title);
        const geoEval = evaluateLocations(raw.locations, { allowUsRemote });
        const locationRawJoined = raw.locations.join(' | ');
        const contentHash = computeContentHash({
          titleRaw: raw.title,
          locationRaw: locationRawJoined,
          descriptionSnippet: raw.descriptionSnippet,
          canonicalUrl,
        });
        const identityFp = computeIdentityFingerprint({
          companyNormalized,
          titleNormalized: titleEval.normalizedTitle,
          externalJobId: raw.externalJobId,
          canonicalUrl,
        });

        const dedup = resolveJobIdentity(
          {
            sourceId: source.id,
            externalJobId: raw.externalJobId,
            canonicalUrl,
            companyNormalized,
            titleNormalized: titleEval.normalizedTitle,
            sourcePostedAt: raw.sourcePostedAt ?? null,
          },
          existingJobs,
        );

        if (dedup.isDuplicate && dedup.matchedJobId) {
          suppressedCount++;
          db.prepare('UPDATE jobs SET last_seen_at = ? WHERE id = ?').run(now, dedup.matchedJobId);
          db.prepare(
            `INSERT INTO job_observations (
              id, job_id, run_id, observed_at, payload_hash, http_status, parser_version, raw_snapshot_reference, change_summary
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          ).run(
            randomUUID(),
            dedup.matchedJobId,
            runId,
            now,
            contentHash,
            httpStatus,
            adapter.parserVersion,
            `run:${runId}/src:${source.id}`,
            dedup.reasonCode,
          );
          continue;
        }

        // New logical job
        const preliminaryFresh = evaluateFreshness({
          isBaselineRun: isBaseline,
          activationStatus: isBaseline ? 'in_progress' : activationBefore.status,
          activationStartedAt,
          activationCompletedAt: activationBefore.activation_completed_at,
          sourcePostedAt: raw.sourcePostedAt ?? null,
          dateConfidence: raw.dateConfidence,
          firstSeenAt: now,
        });

        let urlReachable = true;
        // Verify canonical URL reachability when job otherwise qualifies for notification
        if (
          !isBaseline &&
          titleEval.matched &&
          geoEval.matched &&
          preliminaryFresh.eligible &&
          !options.skipUrlReachabilityCheck
        ) {
          const check = await verifyUrlReachable(canonicalUrl, {
            fetchImpl: options.fetchImpl,
            allowLocalTestHttp: options.mode === 'test',
          });
          urlReachable = check.reachable;
        }

        const qual = evaluateQualification({
          titleRaw: raw.title,
          locations: raw.locations,
          freshness: {
            isBaselineRun: isBaseline,
            activationStatus: isBaseline ? 'in_progress' : activationBefore.status,
            activationStartedAt,
            activationCompletedAt: activationBefore.activation_completed_at,
            sourcePostedAt: raw.sourcePostedAt ?? null,
            dateConfidence: raw.dateConfidence,
            firstSeenAt: now,
          },
          urlReachable,
          geographyOptions: { allowUsRemote },
        });

        const jobId = randomUUID();
        const baselineSuppressed = isBaseline ? 1 : 0;
        const activeStatus = qual.quarantined ? 'quarantined' : 'active';
        const firstEligibleAt = qual.eligible ? now : null;

        db.exec('BEGIN IMMEDIATE');
        try {
          db.prepare(
            `INSERT INTO jobs (
              id, source_id, external_job_id, canonical_url, raw_url, company_raw, company_normalized,
              title_raw, title_normalized, location_raw, location_normalized, location_class, employment_type,
              source_posted_at, source_updated_at, date_confidence, first_seen_at, last_seen_at,
              first_eligible_at, baseline_suppressed, active_status, content_hash, identity_fingerprint, prior_related_job_id
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          ).run(
            jobId,
            source.id,
            boundField(raw.externalJobId, 250),
            canonicalUrl,
            raw.url,
            boundField(raw.company, 250),
            companyNormalized,
            boundField(raw.title, 500),
            titleEval.normalizedTitle,
            boundField(locationRawJoined, 500),
            geoEval.normalizedLocation,
            geoEval.locationClass,
            raw.employmentType ?? null,
            raw.sourcePostedAt ?? null,
            raw.sourceUpdatedAt ?? null,
            preliminaryFresh.effectiveDateConfidence,
            now,
            now,
            firstEligibleAt,
            baselineSuppressed,
            activeStatus,
            contentHash,
            identityFp,
            dedup.priorRelatedJobId,
          );

          db.prepare(
            `INSERT INTO job_observations (
              id, job_id, run_id, observed_at, payload_hash, http_status, parser_version, raw_snapshot_reference, change_summary
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          ).run(
            randomUUID(),
            jobId,
            runId,
            now,
            contentHash,
            httpStatus,
            adapter.parserVersion,
            `run:${runId}/src:${source.id}`,
            dedup.reasonCode,
          );

          db.prepare(
            `INSERT INTO qualification_results (
              id, job_id, rule_version, evaluated_at, eligible, quarantined,
              title_reasons, location_reasons, date_reasons, exclusion_reasons, review_reasons
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          ).run(
            randomUUID(),
            jobId,
            qual.ruleVersion,
            now,
            qual.eligible ? 1 : 0,
            qual.quarantined ? 1 : 0,
            JSON.stringify(qual.titleReasons),
            JSON.stringify(qual.locationReasons),
            JSON.stringify(qual.dateReasons),
            JSON.stringify(qual.exclusionReasons),
            JSON.stringify(qual.reviewReasons),
          );

          db.exec('COMMIT');
        } catch (err) {
          db.exec('ROLLBACK');
          const msg = err instanceof Error ? err.message : String(err);
          if (msg.includes('UNIQUE constraint failed')) {
            suppressedCount++;
            continue;
          }
          throw err;
        }

        existingJobs.push({
          id: jobId,
          sourceId: source.id,
          externalJobId: raw.externalJobId,
          canonicalUrl,
          companyNormalized,
          titleNormalized: titleEval.normalizedTitle,
          sourcePostedAt: raw.sourcePostedAt ?? null,
        });

        newCount++;
        if (qual.quarantined) quarantinedCount++;
        if (baselineSuppressed) suppressedCount++;

        if (qual.eligible && !isBaseline) {
          eligibleCount++;
          const delivery = await deliverNotification(db, {
            jobId,
            title: raw.title,
            company: raw.company,
            location: locationRawJoined,
            sourcePostedAt: raw.sourcePostedAt ?? null,
            firstSeenAt: now,
            sourceName: source.name,
            canonicalUrl,
            qualificationReason: qual.summaryReason,
            mode: options.mode,
            testWebhookUrl: options.testWebhookUrl,
            liveWebhookUrl: options.liveWebhookUrl,
            fetchImpl: options.fetchImpl,
          });
          if (delivery.status === 'delivered') {
            notifiedCount++;
          } else if (delivery.status === 'duplicate_suppressed') {
            suppressedCount++;
          }
        }
      }

      emitStructuredLog(
        {
          level: 'info',
          runId,
          sourceId: source.id,
          adapterVersion: adapter.parserVersion,
          stage: 'source_complete',
          durationMs: Date.now() - t0,
          resultClass: 'ok',
          meta: { listingsObserved: listings.length },
        },
        options.silentLogs,
      );
    }

    const completedAt = new Date().toISOString();
    const runStatus = errorCount > 0 && sources.length > errorCount ? 'partial' : 'completed';

    if (isBaseline) {
      db.prepare(
        `UPDATE activation_state
         SET activation_completed_at = ?, status = 'completed', baseline_run_id = ?, updated_at = ?
         WHERE id = 'default'`,
      ).run(completedAt, runId, completedAt);
    }

    const summary: DiscoveryRunSummary = {
      runId,
      status: runStatus,
      triggerType: effectiveTrigger,
      mode: options.mode,
      isBaseline,
      sourceCount: sources.length,
      listingCount,
      newCount,
      eligibleCount,
      notifiedCount,
      suppressedCount,
      quarantinedCount,
      errorCount,
    };

    db.prepare(
      `UPDATE crawl_runs
       SET completed_at = ?, status = ?, source_count = ?, listing_count = ?, new_count = ?,
           notified_count = ?, error_count = ?, summary_json = ?
       WHERE id = ?`,
    ).run(
      completedAt,
      runStatus,
      sources.length,
      listingCount,
      newCount,
      notifiedCount,
      errorCount,
      JSON.stringify(summary),
      runId,
    );

    return summary;
  } catch (err) {
    const failedAt = new Date().toISOString();
    const errMsg = redactSensitiveString(err instanceof Error ? err.message : String(err));
    if (isBaseline) {
      db.prepare(
        `UPDATE activation_state
         SET status = 'failed', activation_completed_at = NULL, updated_at = ?
         WHERE id = 'default'`,
      ).run(failedAt);
    }
    db.prepare(
      `UPDATE crawl_runs
       SET completed_at = ?, status = 'failed', source_count = ?, listing_count = ?, new_count = ?,
           notified_count = ?, error_count = error_count + 1, summary_json = ?
       WHERE id = ?`,
    ).run(
      failedAt,
      sources.length,
      listingCount,
      newCount,
      notifiedCount,
      JSON.stringify({ error: errMsg }),
      runId,
    );
    db.prepare(
      `INSERT INTO system_events (id, event_type, severity, occurred_at, run_id, metadata_redacted)
       VALUES (?, 'crawl_run_failed', 'error', ?, ?, ?)`,
    ).run(randomUUID(), failedAt, runId, JSON.stringify({ error: errMsg, isBaseline }));

    return {
      runId,
      status: 'failed',
      triggerType: effectiveTrigger,
      mode: options.mode,
      isBaseline,
      sourceCount: sources.length,
      listingCount,
      newCount,
      eligibleCount,
      notifiedCount: 0,
      suppressedCount,
      quarantinedCount,
      errorCount: errorCount + 1,
    };
  }
}
