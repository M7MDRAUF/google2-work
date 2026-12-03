# Canonical Implementation Plan

**System:** Scheduled Seattle-Corridor New-Grad / Early-Career Job Discovery & Notification System  
**Recipient:** Mohammad Ra'uf Naser Al Batayneh  
**Governance Rule:** Checkboxes transition from `[ ]` to `[x]` only after Lead Agent verification of implementation, tests, and evidence.

## Phase Dependencies & Milestones

- [x] **P00**: Repository and environment discovery (`P00-T01`, `P00-T02`) — Verified Node 22.23.5, `node:sqlite`, `bun.lock`, Cloud Run env, outbound HTTPS, inline prompt corpora.
- [x] **P01**: Instruction and prompt hygiene audit (`P01-T01`, `P01-T02`) — Audited workspace files & master prompt; recorded `DEF-001`..`DEF-008`.
- [x] **P02**: Requirements traceability and canonical plan (`P02-T01`, `P02-T02`) — Established this Canonical Plan and Governance Artifact suite.
- [x] **P03**: Architecture and data-contract confirmation (`P03-T01`, `P03-T02`) — Confirm `DATA_CONTRACTS.md`, `metadata.json`, `index.html`, ESLint/Prettier/TypeScript tooling, `.env.example`.
- [x] **P04**: Title taxonomy ingestion and matcher (`P04-T01`, `P04-T02`) — Import all 86 titles into `src/core/titleTaxonomy.ts`, implement Unicode/punctuation/token-aware matcher with machine-readable reason codes & regression tests, write `TITLE_TAXONOMY.md`.
- [x] **P05**: Geographic policy and expansion (`P05-T01`, `P05-T02`) — Import all 24 Link 1 + 10 Link 2 station anchors, municipal expansion, location classification, DC false-positive guard, write `GEOGRAPHY_POLICY.md` & unit tests.
- [x] **P06**: Source registry and compliance classification (`P06-T01`, `P06-T02`) — Import all 102 source domains (`SRC-001`..`SRC-102`), classify access method/robots/rate-limits, write `SOURCE_REGISTRY.md` & tests.
- [x] **P07**: Database schema and migrations (`P07-T01`, `P07-T02`) — Implement `node:sqlite` migration runner (forward + rollback + clean DB), all 9 target entities + `scheduler_leases` + `schema_migrations`, constraints, foreign keys, unique indexes, and migration tests.
- [x] **P08**: Source adapter framework (`P08-T01`, `P08-T02`) — Typed adapter interface, SSRF/URL guard, bounded domain concurrency, ETag/Last-Modified, `Retry-After` + exponential backoff + jitter, Zod validation, quarantine.
- [x] **P09**: Priority ATS adapters (`P09-T01`, `P09-T02`) — Official JSON adapters for Greenhouse (`boards-api.greenhouse.io`), Lever (`api.lever.co`), Ashby (`api.ashbyhq.com`), SmartRecruiters (`api.smartrecruiters.com`), and Workday public CXS JSON (`myworkdayjobs.com`) with fixture contract tests.
- [x] **P10**: Employer-specific source integration (`P10-T01`, `P10-T02`) — Structured `schema.org/JobPosting` JSON-LD / sitemap adapter for compliant employer domains + explicit compliance classification for restricted portals (`SRC-028`..`SRC-102`).
- [x] **P11**: Normalization and qualification engine (`P11-T01`, `P11-T02`) — Combine title, geography, freshness, and URL reachability into persisted `qualification_results` with machine-readable reason codes.
- [x] **P12**: Deduplication and identity resolution (`P12-T01`, `P12-T02`) — URL canonicalization, scoped `external_job_id`, cross-posting detection, conservative identity fingerprinting, multi-location consolidation, concurrency tests.
- [x] **P13**: Activation baseline and freshness logic (`P13-T01`, `P13-T02`) — Transactional `activation_state`, `America/Los_Angeles` date boundary, `date_confidence` enum, baseline suppression, missing-date post-baseline eligibility, partial activation rollback tests.
- [x] **P14**: Notification integration (`P14-T01`, `P14-T02`) — HTTPS Webhook dispatcher + safe isolated test destination (`mode=test`), startup credential validation, idempotency key unique constraint, HTML/Markdown escaping, retries, permanent failure routing.
- [x] **P15**: Two-hour scheduling and concurrency control (`P15-T01`, `P15-T02`) — `0 */2 * * *` cron validator (`America/Los_Angeles` & `UTC`), DB lease lock + timeout crash recovery, pause/resume, manual run command, Express server integration.
- [x] **P16**: Security and privacy hardening (`P16-T01`, `P16-T02`) — SSRF guard, SQL parameterization, log redaction, bounded fields, XSS/HTML escape, secret scan, `SECURITY_AND_COMPLIANCE.md`.
- [x] **P17**: Observability and operations (`P17-T01`, `P17-T02`) — Structured JSON logs, metrics endpoint/service, liveness/readiness/freshness `/api/health`, zero-result & failure-spike alerts, operator UI dashboard (`src/App.tsx` + modular components).
- [x] **P18**: Automated test expansion (`P18-T01`, `P18-T02`) — Complete coverage of all 8 categories in the Mandatory Test Matrix + end-to-end integration test + browser UI verification (`playwright-cli`).
- [x] **P19**: Live controlled validation (`P19-T01`, `P19-T02`) — Run real live public ATS discovery (e.g., Seattle-region Greenhouse/Ashby/Lever boards) into isolated validation DB, establish baseline, verify suppression, verify repeat-run idempotency, verify test-destination notification flow, record exact evidence.
- [x] **P20**: Regression gate and final certification (`P20-T01`, `P20-T02`) — Run all quality gates (`npm run format:check`, `npm run lint`, `npm run typecheck`, unit/integration/e2e tests, `npm run build`, secret scan, dependency audit), write `TEST_EVIDENCE.md` and `FINAL_CERTIFICATION_REPORT.md`.
