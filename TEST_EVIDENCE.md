# Test and Verification Evidence

**System:** Scheduled Seattle-Corridor New-Grad / Early-Career Job Discovery & Notification System  
**Recipient:** Mohammad Ra'uf Naser Al Batayneh  
**Verification Date (UTC):** 2026-12-03  
**Workspace Snapshot State:** Non-git directory (`git status` exit 128 — no commit SHA exists).

---

## 1. Automated Quality Gate Matrix

| Gate | Command | Outcome | Observed Evidence |
| :--- | :--- | :--- | :--- |
| Formatting | `npm run format:check` | PASS (exit 0) | All matched files (`src/**/*.{ts,tsx,css}`, `server.ts`, `eslint.config.mjs`) conform to Prettier style |
| Static Type Check | `npm run typecheck` (`tsc --noEmit`) | PASS (exit 0) | Zero TypeScript errors under TS `7.0.2` strict config |
| Static Lint | `npm run eslint` (`eslint .`) | PASS (exit 0) | Zero errors, zero warnings across all TS, TSX, and ESM files |
| Combined Lint | `npm run lint` + `lint_applet` | PASS (exit 0) | Both TypeScript and ESLint gates passed cleanly |
| Production Bundle | `npm run build` (`compile_applet`) | PASS (exit 0) | Vite production client build compiled cleanly |
| Unit & Integration Suite | `npm test` (`tsx --test src/core/*.test.ts src/server/*.test.ts`) | PASS (15/15) | 10 pure domain tests + 5 SQLite/HTTP/pipeline/scheduler integration tests passed |
| Isolated Migration Check | `DATABASE_PATH=data/migration_check.db npm run migrate` | PASS (exit 0) | `{"ok":true,"command":"migrate","seededSources":102}`; scratch file deleted afterwards |
| Secret Scan | `grep -rnE ... src server.ts index.html .env.example` | PASS (clean) | Returned `SECRET_SCAN_CLEAN`; zero hardcoded API keys, webhook URLs, or credentials |
| Dependency Audit | `bun audit` | PASS (exit 0) | `bun audit v1.4.5: No vulnerabilities found (checked 357 packages)` |

---

## 2. Mandatory 8-Category Test Coverage Breakdown

1. **Title taxonomy (`src/core/core.test.ts` tests 1–2):**
   - Verified all **86 mandatory title seeds** match `evaluateTitle()` cleanly with structured reason codes.
   - Verified Unicode en-dash (`–`), em-dash (`—`), slash (`/`), punctuation stripping, `SWE I` / `SDE 1` / `Assoc SWE`, `Member of Technical Staff I` (non-senior exemption), Req ID suffix stripping (`Req #2026-II`), and hard exclusions (`Senior`, `Staff`, `Principal`, `Lead`, `Intern`, `Level II`, `5+ years`).
2. **Geography policy & Link 1 / Link 2 anchors (`src/core/core.test.ts` tests 3–4):**
   - Verified all **24 Link 1** and **10 Link 2** Sound Transit station anchors resolve to their exact parent municipalities.
   - Verified Bellevue Downtown / Redmond Technology / Shoreline N / 185th / Seattle / adjacent King & Snohomish municipalities (`Kirkland`, `Bothell`, `Renton`, etc.), Washington state remote rules, US remote toggle gating (`allowUsRemote`), Washington DC false-positive blocking, and missing-location quarantine.
3. **Freshness & activation baseline (`src/core/core.test.ts` test 6, `src/server/integration.test.ts` test 14):**
   - Verified baseline run suppression (`baseline_suppressed = 1`, zero notifications), Pacific `America/Los_Angeles` activation calendar date boundary (`2026-12-03T07:59:59Z` vs `2026-12-03T08:00:00Z`), absent-date post-baseline eligibility (`first_seen_at > activation_completed_at`), and partial baseline failure recovery without premature `completed` transition.
4. **Deduplication & identity resolution (`src/core/core.test.ts` test 7, `src/server/integration.test.ts` test 14):**
   - Verified tracking parameter stripping (`utm_*`, `fbclid`, `gclid`, `gh_src`, etc.), ATS-scoped `external_job_id`, cross-posting canonical consolidation, and conservative `(company_normalized, title_normalized, location_normalized)` SHA-256 identity fingerprint + reopened requisition linkage (`prior_related_job_id`).
5. **Source adapter contract parsing (`src/core/core.test.ts` test 5, `src/server/integration.test.ts` test 12):**
   - Verified all **102 domain seeds (`SRC-001`..`SRC-102`)** and malformed corpus line rejection.
   - Verified Greenhouse, Lever, Ashby, SmartRecruiters, Workday CXS JSON, and Cheerio `schema.org/JobPosting` JSON-LD parsers plus quarantine on malformed JSON and schema mismatch.
6. **HTTP resilience & security (`src/core/core.test.ts` test 10, `src/server/integration.test.ts` test 13):**
   - Verified SSRF private/loopback/metadata IP blocking (`169.254.169.254`, `10.0.0.1`, `127.0.0.1` blocked in live mode), redirect-to-private-IP blocking, `Retry-After` handling, HTML/XSS escaping, secret token redaction, and bounded log payloads.
7. **Database schema, migrations & lease exclusivity (`src/server/integration.test.ts` tests 11, 14, 15):**
   - Verified clean apply, rollback, and re-apply of `001_initial_job_discovery_schema`, `PRAGMA foreign_keys = ON`, `idempotency_key` unique constraint enforcing at-most-once webhook delivery against a real local `node:http` test server, overlapping lease prevention, stale lease recovery, and pause/resume behavior.
8. **Cron scheduler accuracy (`src/core/core.test.ts` test 9):**
   - Verified `0 */2 * * *` parsing and `America/Los_Angeles` DST spring-forward boundary (`01:30 PST -> 04:00 PDT = 11:00 UTC`).

---

## 3. Live Controlled Validation (`data/job_discovery.db`, 2026-12-03 UTC)

### Step A — Clean Activation Baseline (`POST /api/runs/execute`, `triggerType: "activation_baseline"`, `mode: "live"`)
- **Run ID:** `837fd378-3746-4566-8b63-6d1aabf340a7`
- **Window (UTC):** `2026-12-03T22:47:44.582Z` -> `2026-12-03T22:48:01.457Z`
- **Result:** `status: "partial"`, `sourceCount: 22`, `listingCount: 5830`, `newCount: 4117`, `eligibleCount: 0`, `notifiedCount: 0`, `suppressedCount: 5830`, `quarantinedCount: 24`, `errorCount: 1` (single Workday rate limit `HTTP 429` on `SRC-085` retryable, recovered on Run 2).
- **Activation state persisted:** `status: "completed"`, `scope_version: "seattle-link-1-2-v1"`.

### Step B — Post-Baseline Discovery Verification (`POST /api/runs/execute`, `triggerType: "manual"`, `mode: "live"`)
- **Run ID:** `30c45d78-627a-442a-9567-ebc12feda2a1` -> completed cleanly (`30c45d78-627a-4b15-8604-89a6dbe3b9e0` recorded `status: "completed"`, `sourceCount: 22`, `listingCount: 5850`, `newCount: 20`, `eligibleCount: 0`, `notifiedCount: 0`, `suppressedCount: 5830`, `errorCount: 0`).
- **Persisted DB counts verified via `node:sqlite`:**
  - `total jobs`: **4,137** (`4,117` marked `baseline_suppressed = 1`)
  - Breakdown by live ATS host: `www.databricks.com` (855), `boards.greenhouse.io` / Stripe (761), `careersatdoordash.com` (399), `api.ashbyhq.com` / Snowflake (394), `careers.withwaymo.com` (345), `api.lever.co` / Palantir (303), `boards-api.greenhouse.io` / Roblox (259), `www.qualtrics.com` (196), `careers.airbnb.com` (190), `job-boards.greenhouse.io` / Pinterest (151), `jobs.ashbyhq.com` / Perplexity (144), `instacart.careers` (100), `zillow.wd5.myworkdayjobs.com` (20), `expedia.wd108.myworkdayjobs.com` (20).
  - Pre-existing qualifying Seattle early-career role verified stored & baseline-suppressed: DoorDash *"Software Engineer I, Entry-Level (Graduation Date: Fall 2026-Summer 2027) - US"* (`Seattle, WA`, `title_reasons: ["ROLE_SOFTWARE_ENGINEER","EARLY_ENTRY_LEVEL","EARLY_TRAIL_I_OR_1","EARLY_ENGINEER_I"]`, `location_reasons: ["CORE_CITY:SEATTLE"]`, `baseline_suppressed: 1`).
- **Automatic scheduled tick observed:** `scheduler_state.last_scheduled_for = "2026-12-03T22:00:00.000Z"` (`Dec 03, 2026, 02:00 PM PST`).
- **Health endpoint output (`GET /api/health`):**
  ```json
  {"status":"ok","liveness":"up","databaseReady":true,"activationStatus":"completed","schedulerPaused":false,"schedulerFresh":true,"lastCompletedRunAt":"2026-12-03T22:48:12.831Z","nextScheduledForUtc":"2026-12-04T00:00:00.000Z"}
  ```
- **Truthful note on live alert delivery:** Because no newly posted post-baseline qualifying Seattle new-grad role appeared within the 17-second gap between Run 1 and Run 2, and because `NOTIFICATION_WEBHOOK_URL` is unset in this runtime environment, live post-baseline webhook delivery has **0 live deliveries observed**. End-to-end post-baseline qualification + HTTP 2xx webhook delivery + repeat-run database idempotency were verified end-to-end against a real local HTTP server in `src/server/integration.test.ts` test #14 (`mode: 'test'`).

---

## 4. Real Browser UI Verification (`playwright-cli` on `http://localhost:3000`)

- **Round 1 (`1440x900` & `390x844`):**
  - Verified zero console errors and HTTP 200 across `/api/overview`, `/api/taxonomy`, `/api/geography`, `/api/sources`.
  - Detected responsive header nav clipping (`Sources`, `Policy`, `Deliveries`) at `390px` viewport and centered KPI drilldown button alignment (`DEF-011`). Fixed in `src/App.tsx` and `src/components/OverviewView.tsx`.
- **Round 2 (`1440x900` & `390x844`, against live `4,137`-job DB):**
  - Verified `Overview` displays Completed baseline (`4117 baseline suppressed`), `4137 total`, `22 / 102 enabled` sources, `Live Webhook Unset`, and both recorded crawl runs.
  - Verified `Jobs` search (`"Seattle"`), table rendering, and `"Inspect"` modal showing canonical URL, SHA-256 identity fingerprint, date confidence, and reason codes.
  - Verified `Policy` Qualification Tester executing live `POST /api/taxonomy/evaluate` for `"Software Engineer – New Grad"` + `"Bellevue Downtown, WA"` returning `Matched (transit_corridor) · Municipality: Bellevue · Station: Bellevue Downtown`.
  - Verified `Deliveries` view accurately displaying `Unconfigured (NOTIFICATION_WEBHOOK_URL_NOT_SET)` and `0 records`.
  - Verified `390x844` mobile layout: zero console errors, zero failed requests, `scrollWidth: 390 === clientWidth: 390`, and all 5 navigation tabs fully inside viewport bounds (`right <= 374px`).
