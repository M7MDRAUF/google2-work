# Architecture & Data Contracts (P03)

## System Boundaries
1. **Core Pure Domain (`src/core/`):** Zero database or network side effects; deterministically unit-tested via `node:test`.
   - `titleTaxonomy.ts`: 86 seeded titles, Unicode/punctuation normalization, token-aware early-career qualification & seniority exclusion.
   - `geography.ts`: 24 Link 1 + 10 Link 2 station anchors, King/Snohomish corridor municipalities, multi-location consolidation, DC/out-of-state guards.
   - `sourceRegistry.ts`: 102 seeded sources (`SRC-001`..`SRC-102`), corpus deduplication/malformed rejection, compliance classification.
   - `dedup.ts`: URL canonicalization, scoped external ID matching, cross-post linking, conservative SHA-256 identity fingerprinting.
   - `freshness.ts`: UTC internal timestamps, `America/Los_Angeles` date boundary evaluation, baseline suppression, missing-date post-baseline eligibility.
   - `qualification.ts`: Combines title, geography, freshness, and reachable canonical URL verification.
   - `cron.ts`: Strict 5-field cron parser & next-occurrence calculator for `0 */2 * * *` in `America/Los_Angeles` and `UTC`.
2. **Persistence & Migrations (`src/server/db/`):** `node:sqlite` (`DatabaseSync`) with WAL mode, `PRAGMA foreign_keys = ON`, transactional migrations (`001_initial.sql` with forward + rollback), unique constraints on `(source_id, external_job_id)`, `canonical_url`, and `notification_deliveries.idempotency_key`.
3. **Crawling & Adapters (`src/server/adapters/`):**
   - Typed `SourceAdapter` interface (`discover`, `fetchDetail`, `parse`, `normalize`, `healthCheck`, `getProvenance`).
   - Outbound HTTP guard: SSRF IP/host blocking, HTTPS enforcement, honest `User-Agent`, bounded domain concurrency, `ETag`/`Last-Modified`, `Retry-After` + exponential backoff + jitter, Zod payload validation, malformed record quarantine.
4. **Notification & Scheduler (`src/server/services/`):**
   - `notifier.ts`: HTTPS Webhook dispatcher + isolated local test receiver (`mode=test`), HTML escaping, provider message ID & redacted result persistence, retryable vs permanent error routing, DB idempotency enforcement.
   - `scheduler.ts`: 2-hour interval runner + DB lease lock (`scheduler_leases`) with expiry/crash recovery, pause/resume state, manual run command sharing the exact pipeline.
5. **Web Operator Console (`src/App.tsx` + `src/components/`):** Express API + Vite React SPA for inspecting runs, baseline activation, discovered jobs, qualification audit reasons, sources, taxonomy, geography sandbox, notifications, and scheduler state.

## Canonical Target Entities
- `activation_state`
- `sources`
- `crawl_runs`
- `jobs`
- `job_observations`
- `qualification_results`
- `notification_deliveries`
- `source_failures`
- `system_events`
- `scheduler_leases` (for distributed/process lease safety)
- `schema_migrations` (for migration versioning)
