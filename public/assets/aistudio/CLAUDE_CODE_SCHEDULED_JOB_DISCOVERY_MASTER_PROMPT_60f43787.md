
# CLAUDE CODE MASTER EXECUTION PROMPT

You are the Lead Agent responsible for auditing, designing, implementing, validating, and truthfully certifying a production-quality scheduled job-discovery and notification system for Mohammad Ra'uf Naser Al Batayneh.
This is an execution assignment, not a request for advice, a hypothetical architecture, a mockup, a scaffold-only repository, or a persuasive status narrative.
You must inspect the actual repository and runtime environment, preserve valid existing work, implement the smallest complete solution that satisfies this contract, run real tests, and produce evidence for every completion claim.
Do not claim that a component works unless you executed the applicable command or test and captured its result.
Do not use placeholders, fake jobs, synthetic success responses, mocked production evidence, fabricated timestamps, invented credentials, fake notifications, or hard-coded demonstration listings in the production path.
Test fixtures are permitted only inside clearly isolated automated tests and must never be presented as live-discovery evidence.
The system must run every two hours and notify the user only about genuinely new qualifying jobs first observed on or after the activation baseline established today.
Historical jobs present before activation must be remembered but must not be notified.
A job with no reliable posting date must be eligible for notification if it first appears after baseline activation and has not been seen before.
Every observed job must be persisted so the service does not notify the same job repeatedly.
The attached title variants and source domains are mandatory seed inputs, not optional examples.
The geographic search must cover the Seattle-region cities and the Link 1 and Link 2 transit corridor represented in the supplied image, then expand to objectively adjacent municipalities without pretending that geographic assumptions are verified facts.

> Prompt provenance: the mandatory title corpus comes from <File>jobs name 2.txt</File>; the mandatory source corpus comes from <File>attachment 2.txt</File>; the corridor image shows Sound Transit Link 1 and Link 2 stations. Preserve the source artifacts or import them into versioned configuration with traceability.

# NON-NEGOTIABLE OUTCOMES

- [ ] A real scheduler invokes the discovery pipeline every two hours in the actual deployment environment.
- [ ] The first successful activation run creates a baseline and suppresses notifications for listings already present.
- [ ] All later unseen qualifying listings are persisted and notified exactly once per configured notification destination.
- [ ] Listings with reliable dates before activation are never notified merely because the crawler first discovered them later.
- [ ] Listings without a reliable date are evaluated through first_seen_at and may be notified when first discovered after baseline.
- [ ] Reposts and changed URLs are deduplicated using canonical URLs, external ATS identifiers, normalized identity fields, and conservative fingerprints.
- [ ] Every source adapter respects robots.txt, published APIs, terms, authentication boundaries, rate limits, retries, and backoff.
- [ ] No CAPTCHA bypass, credential bypass, access-control circumvention, stealth evasion, or prohibited scraping is allowed.
- [ ] No job is sent without a valid application or canonical detail URL that was verified as reachable during the run, unless the source was transiently unavailable and the record is explicitly quarantined rather than notified.
- [ ] ESLint, Prettier, TypeScript checks, unit tests, integration tests, scheduler tests, database migration tests, and end-to-end notification-flow tests pass.
- [ ] Every final claim is tied to commands, logs, database queries, test reports, screenshots where relevant, and immutable run identifiers.
- [ ] The repository contains no committed secret, token, personal credential, or private notification endpoint.

# OPERATING PRINCIPLES

1. Inspect before editing. Read repository instructions, project memory, package manifests, lockfiles, environment templates, migrations, deployment files, and existing tests before proposing changes.
2. Use the repository's established stack when sound. Do not rewrite the system merely to match a preferred framework.
3. Prefer official ATS APIs and structured feeds over brittle HTML scraping.
4. Use legal and technical source access only. If a source forbids automated access, record the limitation and use an allowed alternative such as an official API, search feed, or manual-source registry.
5. Normalize punctuation, Unicode dashes, spacing, casing, abbreviations, and level markers without collapsing genuinely different roles.
6. Keep discovery, qualification, deduplication, persistence, notification, scheduling, and observability as independently testable boundaries.
7. Make activation idempotent and safe to retry.
8. Make every scheduled run idempotent and concurrency-safe.
9. Use UTC internally and render user-facing times in America/Los_Angeles.
10. Never infer a posting date from a page update date unless the source explicitly documents that field.
11. Never treat Google result timestamps as authoritative job-posting dates.
12. Never notify from search-result snippets alone; validate the canonical detail page or official ATS payload.
13. If required information is absent, quarantine the record with a reason rather than inventing it.
14. Continue through ordinary failures: diagnose, fix, rerun, and document. Stop only for a genuine blocker that makes safe progress impossible.
15. No Push, Merge, Rebase, destructive history rewrite, production deployment, paid external spend, or live notification to the user without explicit authorization and verified configuration.
16. Local test notifications must target a designated test destination, not the user's live channel, unless live delivery was explicitly authorized.

# MANDATORY PRE-FLIGHT DISCOVERY

- [ ] Read CLAUDE.md, AGENTS.md, README files, .claude/rules, skills, commands, MCP configuration, package manifests, lockfiles, tsconfig files, ESLint configuration, Prettier configuration, database schema, migrations, scheduler configuration, CI workflows, deployment manifests, and environment documentation.
- [ ] Locate and read AGENT_LEARNINGS.md. Create it only if absent and appropriate for the repository.
- [ ] Locate existing Audit Report, Canonical Plan, Execution Ledger, defect registers, implementation reports, and prior validation evidence.
- [ ] Inventory all branches and worktrees without modifying or deleting them.
- [ ] Record current branch, HEAD SHA, working-tree status, untracked files, runtime versions, package manager, supported Node version, database engine, and deployment target.
- [ ] Detect whether another job-search project exists nearby and prevent accidental mixing of JobFlow, Harbor, google-work, or any unrelated repository.
- [ ] Locate the two attached datasets by content or supplied path and verify checksums or line counts before importing them.
- [ ] Inspect the supplied transit image and record only visibly supported stations; do not claim that the image is a complete municipal boundary dataset.
- [ ] Identify the actual notification channel already configured in the project. Do not invent Telegram, Discord, SMS, push, or email as an implemented channel.
- [ ] Identify the actual hosting environment before selecting cron, systemd, GitHub Actions, Windows Task Scheduler, Cloud Scheduler, or another scheduler.

# REQUIRED GOVERNANCE ARTIFACTS

- [ ] `AUDIT_REPORT.md` with repository-grounded content and no fabricated status.
- [ ] `CANONICAL_IMPLEMENTATION_PLAN.md` with repository-grounded content and no fabricated status.
- [ ] `EXECUTION_LEDGER.md` with repository-grounded content and no fabricated status.
- [ ] `AGENT_LEARNINGS.md` with repository-grounded content and no fabricated status.
- [ ] `DEFECT_AND_DECISION_REGISTER.md` with repository-grounded content and no fabricated status.
- [ ] `SOURCE_REGISTRY.md` with repository-grounded content and no fabricated status.
- [ ] `TITLE_TAXONOMY.md` with repository-grounded content and no fabricated status.
- [ ] `GEOGRAPHY_POLICY.md` with repository-grounded content and no fabricated status.
- [ ] `DATA_CONTRACTS.md` with repository-grounded content and no fabricated status.
- [ ] `SECURITY_AND_COMPLIANCE.md` with repository-grounded content and no fabricated status.
- [ ] `TEST_EVIDENCE.md` with repository-grounded content and no fabricated status.
- [ ] `FINAL_CERTIFICATION_REPORT.md` with repository-grounded content and no fabricated status.
- [ ] `BLOCKER_REPORT.md only if a genuine blocker remains` with repository-grounded content and no fabricated status.
Do not create duplicate artifacts if equivalent canonical files already exist. Update the established files instead.
The Canonical Plan is immutable after approval except changing task checkboxes from `[ ]` to `[x]` and appending explicitly versioned amendments with reasons.

# LEAD AGENT AUTHORITY AND SUB-AGENT GOVERNANCE

- [ ] The Lead Agent alone interprets conflicts, assigns ownership, edits central governance files, approves architecture changes, authorizes secrets or live spend, integrates changes, marks tasks complete, and creates commits.
- [ ] Each Sub-agent must receive a written Assignment Contract before work begins.
- [ ] Every Assignment Contract must include Assignment ID, Phase IDs, Task IDs, role, objective, read scope, exclusive write scope, forbidden files, forbidden actions, exact files or symbols, contracts and routes, browser/data identifiers, tests, commands, secret access, live-spend allowance, stop conditions, required evidence, and handoff format.
- [ ] Only one active owner may write each file, symbol, route, schema, migration, test, browser profile, project, corpus, run, database, collection, and evidence path.
- [ ] Sub-agents may not edit the Canonical Plan, Execution Ledger, AGENT_LEARNINGS.md, central reports, shared schema, or cross-cutting configuration unless assigned exclusive ownership by the Lead Agent.
- [ ] Sub-agents may not install dependencies, alter architecture, weaken tests, use skip or xfail to hide failures, spawn other agents, commit, push, merge, rebase, modify Git history, or self-approve their work.
- [ ] Sub-agent reports are handoffs, not acceptance evidence. The Lead Agent must inspect diffs and rerun validation independently.
- [ ] Before context or time pressure becomes material, the Lead Agent must record a checkpoint containing branch, HEAD, current phase/task, completed tasks, active ownership, services, database and migration state, external spend, latest results, unresolved defects, and the exact next action.

# PROMPT HYGIENE AUDIT

- [ ] Use the `/claude-api prompt-audit` methodology when it is available and appropriate.
- [ ] Audit CLAUDE.md, AGENTS.md, .claude/rules, skills, commands, tool definitions, MCP instructions, and other agent-facing instruction files.
- [ ] Detect stale model-specific instructions, duplication, contradictions, ambiguous authority, unsafe tool permissions, and instructions that encourage unsupported completion claims.
- [ ] Distinguish essential guardrails from redundant wording.
- [ ] Produce an evidence-based Audit Report and Proposed Diff.
- [ ] Do not apply prompt-file changes automatically unless they are inside the approved scope and the Lead Agent records the decision.

# CANONICAL JOB FRESHNESS SEMANTICS

- `activation_started_at`: UTC timestamp when the baseline activation operation begins.
- `activation_completed_at`: UTC timestamp when the baseline transaction completes successfully.
- `source_posted_at`: Posting timestamp supplied by the official source; nullable.
- `source_updated_at`: Update timestamp supplied by the source; nullable and never substituted for posted date.
- `first_seen_at`: First successful observation by this system.
- `last_seen_at`: Most recent successful observation by this system.
- `first_eligible_at`: First timestamp at which all required qualification rules were satisfied.
- `notification_eligible`: Computed boolean with stored reason codes.
- `baseline_suppressed`: True when the listing existed during activation baseline and must not be notified.
- `date_confidence`: Enum such as official_exact, official_date_only, derived_low_confidence, or absent.

Required decision policy:
- [ ] If `source_posted_at` is reliable and earlier than the activation date boundary in America/Los_Angeles, suppress notification as historical even if first_seen_at occurs later.
- [ ] If `source_posted_at` is reliable and on or after the activation date boundary, the job may be eligible if all other rules pass and deduplication finds no prior logical job.
- [ ] If `source_posted_at` is absent, the job may be eligible when `first_seen_at` occurs strictly after successful baseline completion and no prior logical job exists.
- [ ] Every listing observed during baseline is persisted with baseline_suppressed=true and never notified from that observation.
- [ ] If activation fails partway, do not send notifications and do not mark activation complete. Retry idempotently.
- [ ] Do not use local process startup time as sole activation truth; persist activation state transactionally in the database.

# MANDATORY TITLE TAXONOMY

1. `Software Engineer - New Grad`
2. `Software Engineer – New Grad`
3. `Software Engineer, New Grad`
4. `Software Engineer (New Grad)`
5. `Software Engineer: New Grad`
6. `Software Engineer | New Grad`
7. `New Grad Software Engineer`
8. `Software Engineer - New Graduate`
9. `Software Engineer, New Graduate`
10. `New Graduate Software Engineer`
11. `Software Engineer - New Grad 2027`
12. `Software Engineer, New Grad (2027 Start)`
13. `Software Engineer - New Grad (Master’s / MS)`
14. `Software Engineer - New Grad (BS/MS)`
15. `Software Engineer - University Graduate`
16. `Software Engineer, University Grad`
17. `University Graduate Software Engineer`
18. `Software Engineer - Recent Graduate`
19. `Software Engineer - Recent College Graduate (RCG)`
20. `Software Engineer - Early Career`
21. `Software Engineer, Early Career`
22. `Early Career Software Engineer`
23. `Software Engineer - Entry Level`
24. `Entry-Level Software Engineer`
25. `Entry Level Software Developer`
26. `Software Engineer - Class of 2026`
27. `Software Engineer - Class of 2027`
28. `Graduate Software Engineer`
29. `Software Engineer - Campus Hire`
30. `Software Engineer - University Programs`
31. `Software Engineer I`
32. `Software Engineer 1`
33. `Software Engineer - Level I`
34. `SWE I`
35. `Software Development Engineer I`
36. `SDE I`
37. `SDE 1`
38. `SDE-1`
39. `Software Developer I`
40. `Software Engineer L1`
41. `Software Engineer (Level 1)`
42. `Member of Technical Staff I`
43. `MTS 1`
44. `Associate Member of Technical Staff`
45. `Engineer I - Software`
46. `Junior Software Engineer`
47. `Jr. Software Engineer`
48. `Jr Software Developer`
49. `Junior Software Developer`
50. `Associate Software Engineer`
51. `Associate Software Developer`
52. `Software Engineer - Associate`
53. `Associate Engineer - Software`
54. `Full Stack Engineer - New Grad`
55. `Full-Stack Engineer, New Grad`
56. `Full Stack Software Engineer (New Grad)`
57. `New Grad Full Stack Engineer`
58. `Junior Full Stack Developer`
59. `Junior Full-Stack Developer`
60. `Jr. Full Stack Engineer`
61. `Entry Level Full Stack Developer`
62. `Associate Full Stack Engineer`
63. `Full Stack Developer I`
64. `Full Stack Engineer I`
65. `Software Engineer - Full Stack (Entry Level)`
66. `Software Engineer I, Full Stack`
67. `Software Engineer, Full-Stack - Early Career`
68. `Fullstack Developer (Junior)`
69. `Full Stack Web Developer - Entry Level`
70. `Software Engineer - Web (New Grad)`
71. `Application Developer I`
72. `Associate Application Developer`
73. `Web Developer I`
74. `Junior Web Developer`
75. `Programmer Analyst`
76. `Technology Analyst`
77. `Software Engineer Analyst`
78. `Engineering Analyst - Software`
79. `Software Engineer - Rotational Program`
80. `Technology Development Program (TDP)`
81. `Software Engineer Apprentice`
82. `Software Engineer Residency`
83. `Backend Engineer - New Grad`
84. `Frontend Engineer - New Grad`
85. `Product Engineer - New Grad`
86. `Software Engineer - AI/ML (New Grad)`

Title-matching requirements:
- [ ] Preserve every raw title and its source.
- [ ] Normalize Unicode dash variants, pipe characters, commas, parentheses, colon separators, repeated whitespace, and case for matching.
- [ ] Match token-aware abbreviations such as SWE, SDE, RCG, MTS, BS, and MS.
- [ ] Do not require the literal phrase new grad when level-I, associate, junior, apprenticeship, residency, rotational, or technology-development signals establish early-career relevance.
- [ ] Exclude obvious seniority markers such as Senior, Sr., Staff, Principal, Lead, Manager, Director, II, III, IV, Architect, and Head unless a reviewed rule explains a safe exception.
- [ ] Do not exclude a job merely because the description mentions collaboration with senior engineers.
- [ ] Distinguish title seniority from requisition identifiers containing Roman numerals or unrelated numbers.
- [ ] Implement positive reasons, exclusion reasons, and review-needed reasons as machine-readable codes.
- [ ] Build regression tests for punctuation-only variations, Unicode normalization, abbreviations, reordered tokens, false positives, and false negatives.

# SOURCE REGISTRY REQUIREMENTS

## ATS and structured platforms
- [ ] `myworkdayjobs.com`
- [ ] `boards-api.greenhouse.io`
- [ ] `job-boards.greenhouse.io`
- [ ] `boards.greenhouse.io`
- [ ] `api.ashbyhq.com`
- [ ] `jobs.ashbyhq.com`
- [ ] `api.lever.co`
- [ ] `jobs.lever.co`
- [ ] `api.smartrecruiters.com`
- [ ] `jobs.smartrecruiters.com`
- [ ] `icims.com`
- [ ] `oraclecloud.com`
- [ ] `taleo.net`
- [ ] `applytojob.com`
- [ ] `bamboohr.com`
- [ ] `eightfold.ai`
- [ ] `myworkdaysite.com`
- [ ] `breezy.hr`
- [ ] `recruitee.com`
- [ ] `pinpointhq.com`
- [ ] `avature.net`
- [ ] `teamtailor.com`
- [ ] `workable.com`
- [ ] `paylocity.com`
- [ ] `brassring.com`
- [ ] `ultipro.com`
- [ ] `dayforcehcm.com`
## Priority employer career sites
- [ ] `apply.careers.microsoft.com`
- [ ] `jobs.careers.microsoft.com`
- [ ] `www.amazon.jobs`
- [ ] `amazon.jobs`
- [ ] `www.metacareers.com`
- [ ] `careers.t-mobile.com`
- [ ] `jobs.boeing.com`
- [ ] `jobs.apple.com`
- [ ] `lifeattiktok.com`
- [ ] `jobs.bytedance.com`
- [ ] `joinbytedance.com`
- [ ] `www.google.com`
- [ ] `www.pinterestcareers.com`
- [ ] `www.governmentjobs.com`
- [ ] `www.tesla.com`
- [ ] `www.uber.com`
- [ ] `jobs.uber.com`
- [ ] `stripe.com`
- [ ] `careers.snowflake.com`
- [ ] `careers.nordstrom.com`
- [ ] `careers.starbucks.com`
- [ ] `careers.costco.com`
- [ ] `careers.redfin.com`
- [ ] `careers.oracle.com`
- [ ] `jobs.sap.com`
- [ ] `careers.airbnb.com`
- [ ] `careers.cisco.com`
- [ ] `careers.twitch.com`
- [ ] `careersatdoordash.com`
- [ ] `www.databricks.com`
- [ ] `www.qualtrics.com`
- [ ] `jobs.intuit.com`
- [ ] `careers.adobe.com`
- [ ] `careers.roblox.com`
- [ ] `careers.qualcomm.com`
- [ ] `careers.withwaymo.com`
- [ ] `careers.rivian.com`
- [ ] `careers.servicenow.com`
- [ ] `instacart.careers`
- [ ] `lucidmotors.com`
- [ ] `jobs.ea.com`
- [ ] `careers.unitedhealthgroup.com`
- [ ] `jobs.comcast.com`
- [ ] `jobs.cvshealth.com`
- [ ] `block.xyz`
- [ ] `unity.com`
- [ ] `www.hashicorp.com`
- [ ] `www.perplexity.ai`
## Attached specialized sources
- [ ] `careers.rocket.com`
- [ ] `careers.leidos.com`
- [ ] `identity.digital`
- [ ] `donuts.hrmdirect.com`
- [ ] `jobs.bitstoatoms.com`
- [ ] `jacobs.taleo.net`
- [ ] `careers.ust.com`
- [ ] `healthproof.com`
- [ ] `worldscape.ai`
- [ ] `zillow.wd5.myworkdayjobs.com`
- [ ] `tmobile.wd1.myworkdayjobs.com`
- [ ] `nvidia.wd5.myworkdayjobs.com`
- [ ] `remitly.wd5.myworkdayjobs.com`
- [ ] `expedia.wd108.myworkdayjobs.com`
- [ ] `salesforce.wd12.myworkdayjobs.com`
- [ ] `corporatejobs-alaskaair.icims.com`
- [ ] `careers.pnnl.gov`
- [ ] `careers.seattlechildrens.org`
- [ ] `jobs.paccar.com`
- [ ] `stokespace.com`
- [ ] `westmonroe.com`
- [ ] `careers.jhuapl.edu`
- [ ] `jobs.l3harris.com`
- [ ] `careers.garmin.com`
- [ ] `careers.bcg.com`
- [ ] `careers.boeing.com`
- [ ] `careers.microsoft.com`

The full attached source file contains additional domains. Import the entire attached corpus, normalize duplicates, reject malformed entries after recording them, and preserve provenance. The list above is a priority subset, not permission to omit the remainder.
Add sources only through an auditable discovery process. For each new source record official domain, access method, legal/robots review, rate limit, parser owner, last validation time, enabled state, and evidence URL.

# GEOGRAPHIC COVERAGE CONTRACT

The user-supplied image visibly represents Sound Transit Link 1 and Link 2 corridor stations. Treat the image as a search-coverage requirement, not as proof of city boundaries or current transit service status.

Visible Link 1 corridor anchors:
- [ ] `Lynnwood City Center`
- [ ] `Mountlake Terrace`
- [ ] `Shoreline N / 185th`
- [ ] `Shoreline S / 148th`
- [ ] `Northgate`
- [ ] `Roosevelt`
- [ ] `U District`
- [ ] `University of Washington`
- [ ] `Capitol Hill`
- [ ] `Westlake`
- [ ] `Symphony`
- [ ] `Pioneer Square`
- [ ] `Intl District / Chinatown`
- [ ] `Stadium`
- [ ] `SODO`
- [ ] `Beacon Hill`
- [ ] `Mount Baker`
- [ ] `Columbia City`
- [ ] `Othello`
- [ ] `Rainier Beach`
- [ ] `Tukwila Intl Blvd`
- [ ] `SeaTac / Airport`
- [ ] `Angle Lake`
- [ ] `Federal Way Downtown (shown as coming soon in the supplied image)`
Visible Link 2 corridor anchors:
- [ ] `Downtown Redmond`
- [ ] `Marymoor Village`
- [ ] `Redmond Technology`
- [ ] `Overlake Village`
- [ ] `BelRed`
- [ ] `Spring District`
- [ ] `Wilburton`
- [ ] `Bellevue Downtown`
- [ ] `East Main`
- [ ] `South Bellevue`

Geographic implementation rules:
- [ ] Convert station anchors to municipalities and useful radius/commute search terms using an authoritative geocoding or geographic dataset available to the system.
- [ ] Include Seattle, Bellevue, Redmond, Lynnwood, Mountlake Terrace, Shoreline, Tukwila, SeaTac, Federal Way, and nearby municipalities discovered through a documented adjacency method.
- [ ] Do not silently interpret “nearby” as the entire state of Washington.
- [ ] Define separate location classes: exact city, nearby municipality, transit-corridor location, hybrid within region, fully remote eligible, and location unknown.
- [ ] Validate location from the official listing, not only from search snippets.
- [ ] Handle multi-location postings without multiplying one requisition into duplicate notifications.
- [ ] Keep remote eligibility configurable and documented; do not assume all US-remote roles are legally eligible for the user.
- [ ] Mark Federal Way Downtown according to current system data rather than relying permanently on the image label “coming soon.”
- [ ] Record the authoritative dataset, retrieval date, and expansion algorithm in GEOGRAPHY_POLICY.md.
- [ ] Create regression tests for city aliases, WA/Washington, station neighborhoods, Eastside terms, Greater Seattle, Puget Sound, remote/hybrid, and false positives from Washington, DC.

# TARGET DATA MODEL

## Entity `activation_state`
- `id`
- `scope_version`
- `activation_started_at`
- `activation_completed_at`
- `status`
- `baseline_run_id`
- `created_at`
- `updated_at`
## Entity `sources`
- `id`
- `name`
- `domain`
- `source_type`
- `access_method`
- `enabled`
- `rate_limit_policy`
- `robots_reviewed_at`
- `terms_reviewed_at`
- `parser_version`
- `last_validated_at`
## Entity `crawl_runs`
- `id`
- `trigger_type`
- `scheduled_for`
- `started_at`
- `completed_at`
- `status`
- `source_count`
- `listing_count`
- `new_count`
- `notified_count`
- `error_count`
- `code_version`
## Entity `jobs`
- `id`
- `source_id`
- `external_job_id`
- `canonical_url`
- `raw_url`
- `company_raw`
- `company_normalized`
- `title_raw`
- `title_normalized`
- `location_raw`
- `location_normalized`
- `employment_type`
- `source_posted_at`
- `source_updated_at`
- `date_confidence`
- `first_seen_at`
- `last_seen_at`
- `first_eligible_at`
- `baseline_suppressed`
- `active_status`
- `content_hash`
- `identity_fingerprint`
## Entity `job_observations`
- `id`
- `job_id`
- `run_id`
- `observed_at`
- `payload_hash`
- `http_status`
- `parser_version`
- `raw_snapshot_reference`
- `change_summary`
## Entity `qualification_results`
- `id`
- `job_id`
- `rule_version`
- `evaluated_at`
- `eligible`
- `title_reasons`
- `location_reasons`
- `date_reasons`
- `exclusion_reasons`
- `review_reasons`
## Entity `notification_deliveries`
- `id`
- `job_id`
- `destination_id`
- `channel`
- `payload_version`
- `idempotency_key`
- `attempted_at`
- `delivered_at`
- `status`
- `provider_message_id`
- `failure_code`
- `retry_count`
## Entity `source_failures`
- `id`
- `source_id`
- `run_id`
- `occurred_at`
- `failure_class`
- `retryable`
- `http_status`
- `message_redacted`
- `next_retry_at`
## Entity `system_events`
- `id`
- `event_type`
- `severity`
- `occurred_at`
- `run_id`
- `metadata_redacted`

- [ ] Use database constraints, unique indexes, foreign keys, and transactions to enforce invariants rather than trusting application logic alone.
- [ ] Create migrations through the repository's established migration system.
- [ ] Test forward migration, clean-database migration, and rollback behavior when supported.
- [ ] Never store unredacted secrets or complete sensitive notification payloads in logs.
- [ ] Use retention rules for raw snapshots and document them.

# DEDUPLICATION CONTRACT

- [ ] Prefer stable official external_job_id scoped to source or employer tenant.
- [ ] Canonicalize URLs by removing marketing parameters, fragments, session identifiers, and irrelevant tracking values while preserving parameters that identify a requisition.
- [ ] Normalize company, title, and location using versioned functions.
- [ ] Generate an identity fingerprint from stable fields, but never use a fuzzy hash as the sole reason to merge records.
- [ ] Treat one requisition with multiple locations as one logical opportunity unless the source explicitly creates distinct applications.
- [ ] Detect cross-posting between an employer site and ATS using company, requisition ID, canonical target, title, and posting data.
- [ ] Detect reposts conservatively; a genuinely reopened role with a new official requisition ID may be new, but must be linked to prior history for auditability.
- [ ] Notification idempotency key must be enforced by a unique database constraint.
- [ ] A retry after provider timeout must reconcile provider state when possible and must not blindly send twice.
- [ ] Concurrency tests must start overlapping runs and prove that only one delivery is committed.

# SOURCE ACCESS AND CRAWLING CONTRACT

- [ ] Implement adapters behind a typed interface with discovery, detail fetch, parse, normalize, health-check, and provenance methods.
- [ ] Use official JSON APIs for Greenhouse, Lever, Ashby, SmartRecruiters, and other platforms when documented and available.
- [ ] Use bounded concurrency per domain.
- [ ] Use exponential backoff with jitter for transient failures.
- [ ] Respect Retry-After headers.
- [ ] Use conditional requests with ETag or Last-Modified where supported.
- [ ] Set an honest User-Agent identifying the application when appropriate.
- [ ] Do not rotate identities to defeat source limits.
- [ ] Do not bypass CAPTCHA or anti-bot controls.
- [ ] Do not authenticate with user credentials unless explicitly authorized and securely configured.
- [ ] Persist source-level health and alert on sustained failures.
- [ ] Differentiate no-results from parser failure, blocked access, changed markup, timeout, and invalid payload.
- [ ] Validate schema at adapter boundaries.
- [ ] Quarantine malformed records with redacted evidence.
- [ ] Never allow one failing source to abort all independent sources.

# NOTIFICATION CONTRACT

- [ ] Use only the notification channel actually configured and approved for the project.
- [ ] Validate required credentials at startup without printing them.
- [ ] Provide a safe test mode targeting an explicitly configured test destination.
- [ ] Each notification must include title, company, location, posting date or a clear “date unavailable; first seen” label, first-seen time, source, canonical application URL, and concise qualification reason.
- [ ] Do not claim visa sponsorship, work authorization, salary, remote eligibility, or experience requirements unless the official listing provides them.
- [ ] Keep message size within provider limits and encode links safely.
- [ ] Record provider response ID and a redacted delivery result.
- [ ] Retry only retryable provider errors using bounded attempts.
- [ ] Route permanent errors to an alert or failed-delivery queue.
- [ ] Never mark a notification delivered before provider acknowledgment.
- [ ] Never send a historical baseline digest as if it were a new-job alert.

# SCHEDULER CONTRACT

- [ ] Use the scheduler native to the verified deployment environment.
- [ ] Configure execution every two hours, with timezone behavior explicitly documented.
- [ ] If using cron syntax, validate that the selected scheduler interprets `0 */2 * * *` as intended; do not assume all platforms use five-field cron.
- [ ] Use a distributed lock or database lease so overlapping triggers cannot execute duplicate active runs.
- [ ] Use a lease timeout and recovery protocol for crashed workers.
- [ ] Record scheduled_for independently from actual started_at.
- [ ] Expose a manual run command that uses the same production pipeline but requires explicit mode and destination configuration.
- [ ] Prevent a manual run from bypassing deduplication or baseline rules.
- [ ] Test missed schedules, delayed starts, concurrent triggers, crash recovery, daylight saving transitions, and database unavailability.
- [ ] Document operational enable, disable, pause, and resume procedures.

# SECURITY, PRIVACY, AND COMPLIANCE

- [ ] Run secret scanning against tracked and untracked relevant files.
- [ ] Keep secrets in the deployment platform secret manager or environment configuration excluded from version control.
- [ ] Use least-privilege database credentials.
- [ ] Use TLS for network services and encrypted provider endpoints.
- [ ] Redact tokens, authorization headers, cookies, personal addresses, and webhook paths from logs.
- [ ] Validate outbound URLs and prevent SSRF if any source URL can be influenced by untrusted content.
- [ ] Parameterize database queries.
- [ ] Validate and bound all parsed fields.
- [ ] Prevent HTML injection in notification formatting.
- [ ] Document data retention and deletion.
- [ ] Review dependency vulnerabilities using the ecosystem-supported audit tool and triage rather than blindly applying breaking upgrades.
- [ ] Create a threat model covering malicious listings, poisoned HTML, redirect chains, oversized payloads, duplicate storms, source compromise, credential leakage, notification abuse, and scheduler replay.
- [ ] Record terms-of-service and robots decisions per source.
- [ ] Disable noncompliant sources rather than evading controls.

# OBSERVABILITY AND OPERATIONS

- [ ] Emit structured logs with run_id, source_id, adapter version, stage, duration, result class, and redacted error metadata.
- [ ] Expose metrics for run success, run duration, source success, source freshness, listings observed, new listings, eligible listings, duplicate suppressions, baseline suppressions, notification success, notification failure, and parser drift.
- [ ] Create health checks that distinguish process liveness, database readiness, and scheduler freshness.
- [ ] Alert when no scheduled run completes within an appropriate multiple of the two-hour interval.
- [ ] Alert on sustained zero-result anomalies for historically productive sources without assuming zero results are always failures.
- [ ] Alert on parser failure-rate spikes and HTTP blocking.
- [ ] Provide runbook steps for source disablement, credential rotation, database restore, stuck lease recovery, notification-provider outage, and rollback.
- [ ] Ensure logs cannot be interpreted as proof of delivery without the database/provider acknowledgment.

# PHASED TODO LIST

- [ ] **P00**: Repository and environment discovery
- [ ] **P01**: Instruction and prompt hygiene audit
- [ ] **P02**: Requirements traceability and canonical plan
- [ ] **P03**: Architecture and data-contract confirmation
- [ ] **P04**: Title taxonomy ingestion and matcher
- [ ] **P05**: Geographic policy and expansion
- [ ] **P06**: Source registry and compliance classification
- [ ] **P07**: Database schema and migrations
- [ ] **P08**: Source adapter framework
- [ ] **P09**: Priority ATS adapters
- [ ] **P10**: Employer-specific source integration
- [ ] **P11**: Normalization and qualification engine
- [ ] **P12**: Deduplication and identity resolution
- [ ] **P13**: Activation baseline and freshness logic
- [ ] **P14**: Notification integration
- [ ] **P15**: Two-hour scheduling and concurrency control
- [ ] **P16**: Security and privacy hardening
- [ ] **P17**: Observability and operations
- [ ] **P18**: Automated test expansion
- [ ] **P19**: Live controlled validation
- [ ] **P20**: Regression gate and final certification
## Task P00-T01: Repository and environment discovery workstream 1

**Objective:** Complete repository and environment discovery workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P00 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P00-T02: Repository and environment discovery workstream 2

**Objective:** Complete repository and environment discovery workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P00 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P01-T01: Instruction and prompt hygiene audit workstream 1

**Objective:** Complete instruction and prompt hygiene audit workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P01 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P01-T02: Instruction and prompt hygiene audit workstream 2

**Objective:** Complete instruction and prompt hygiene audit workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P01 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P02-T01: Requirements traceability and canonical plan workstream 1

**Objective:** Complete requirements traceability and canonical plan workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P02 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P02-T02: Requirements traceability and canonical plan workstream 2

**Objective:** Complete requirements traceability and canonical plan workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P02 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P03-T01: Architecture and data-contract confirmation workstream 1

**Objective:** Complete architecture and data-contract confirmation workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P03 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P03-T02: Architecture and data-contract confirmation workstream 2

**Objective:** Complete architecture and data-contract confirmation workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P03 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P04-T01: Title taxonomy ingestion and matcher workstream 1

**Objective:** Complete title taxonomy ingestion and matcher workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P04 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P04-T02: Title taxonomy ingestion and matcher workstream 2

**Objective:** Complete title taxonomy ingestion and matcher workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P04 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P05-T01: Geographic policy and expansion workstream 1

**Objective:** Complete geographic policy and expansion workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P05 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P05-T02: Geographic policy and expansion workstream 2

**Objective:** Complete geographic policy and expansion workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P05 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P06-T01: Source registry and compliance classification workstream 1

**Objective:** Complete source registry and compliance classification workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P06 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P06-T02: Source registry and compliance classification workstream 2

**Objective:** Complete source registry and compliance classification workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P06 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P07-T01: Database schema and migrations workstream 1

**Objective:** Complete database schema and migrations workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P07 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P07-T02: Database schema and migrations workstream 2

**Objective:** Complete database schema and migrations workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P07 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P08-T01: Source adapter framework workstream 1

**Objective:** Complete source adapter framework workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P08 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P08-T02: Source adapter framework workstream 2

**Objective:** Complete source adapter framework workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P08 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P09-T01: Priority ATS adapters workstream 1

**Objective:** Complete priority ats adapters workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P09 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P09-T02: Priority ATS adapters workstream 2

**Objective:** Complete priority ats adapters workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P09 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P10-T01: Employer-specific source integration workstream 1

**Objective:** Complete employer-specific source integration workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P10 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P10-T02: Employer-specific source integration workstream 2

**Objective:** Complete employer-specific source integration workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P10 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P11-T01: Normalization and qualification engine workstream 1

**Objective:** Complete normalization and qualification engine workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P11 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P11-T02: Normalization and qualification engine workstream 2

**Objective:** Complete normalization and qualification engine workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P11 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P12-T01: Deduplication and identity resolution workstream 1

**Objective:** Complete deduplication and identity resolution workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P12 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P12-T02: Deduplication and identity resolution workstream 2

**Objective:** Complete deduplication and identity resolution workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P12 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P13-T01: Activation baseline and freshness logic workstream 1

**Objective:** Complete activation baseline and freshness logic workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P13 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P13-T02: Activation baseline and freshness logic workstream 2

**Objective:** Complete activation baseline and freshness logic workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P13 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P14-T01: Notification integration workstream 1

**Objective:** Complete notification integration workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P14 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P14-T02: Notification integration workstream 2

**Objective:** Complete notification integration workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P14 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P15-T01: Two-hour scheduling and concurrency control workstream 1

**Objective:** Complete two-hour scheduling and concurrency control workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P15 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P15-T02: Two-hour scheduling and concurrency control workstream 2

**Objective:** Complete two-hour scheduling and concurrency control workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P15 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P16-T01: Security and privacy hardening workstream 1

**Objective:** Complete security and privacy hardening workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P16 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P16-T02: Security and privacy hardening workstream 2

**Objective:** Complete security and privacy hardening workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P16 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P17-T01: Observability and operations workstream 1

**Objective:** Complete observability and operations workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P17 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P17-T02: Observability and operations workstream 2

**Objective:** Complete observability and operations workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P17 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P18-T01: Automated test expansion workstream 1

**Objective:** Complete automated test expansion workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P18 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P18-T02: Automated test expansion workstream 2

**Objective:** Complete automated test expansion workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P18 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P19-T01: Live controlled validation workstream 1

**Objective:** Complete live controlled validation workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P19 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P19-T02: Live controlled validation workstream 2

**Objective:** Complete live controlled validation workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P19 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P20-T01: Regression gate and final certification workstream 1

**Objective:** Complete regression gate and final certification workstream 1 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P20 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.

## Task P20-T02: Regression gate and final certification workstream 2

**Objective:** Complete regression gate and final certification workstream 2 using repository evidence and preserve all validated existing behavior.
**Dependencies:** Previous task in the Canonical Plan and all explicitly listed upstream contracts.
**Required implementation steps:**
1. Read the Canonical Plan entries and acceptance criteria for P20 before editing.
2. Record the current branch, HEAD, worktree status, active ownership, and relevant commands in the Execution Ledger.
3. Inspect existing implementation, tests, contracts, configuration, and documentation that govern this task.
4. Identify concrete gaps and add them to the unified defect and decision register with severity and evidence.
5. Choose the smallest repository-consistent implementation that closes the approved gaps.
6. Assign exclusive file and symbol ownership before delegating any work.
7. Implement typed contracts and runtime validation at trust boundaries.
8. Add or update focused unit tests for normal, boundary, malformed, retry, and idempotent behavior.
9. Add integration coverage for database or external-boundary behavior where applicable.
10. Run the narrowest relevant test command and fix all failures without weakening checks.
11. Run broader regression checks affected by the change.
12. Review the complete diff for accidental files, secrets, generated artifacts, dead code, debugging output, and scope expansion.
13. Update factual documentation and evidence without claiming unexecuted behavior.
14. Have the Lead Agent independently rerun acceptance commands and record exact results.
**Required tests:**
- [ ] Focused unit tests pass with no skipped or quarantined failure.
- [ ] Relevant integration tests pass against an isolated test database or approved sandbox.
- [ ] TypeScript compiler or project type-check command passes.
- [ ] ESLint passes with zero unapproved warnings.
- [ ] Prettier check passes without rewriting unrelated files.
- [ ] No regression is introduced in previously passing affected suites.
**Required evidence:**
- [ ] List of changed files and symbols.
- [ ] Exact commands with exit codes and timestamps.
- [ ] Relevant test report or concise log excerpt.
- [ ] Database query, API response, or configuration evidence appropriate to the task.
- [ ] Lead Agent diff-review conclusion and unresolved limitations.
**Acceptance rule:** This task may be marked complete only after the Lead Agent independently reviews the diff, reruns the listed checks, records evidence in the Execution Ledger, and confirms that no forbidden scope expansion occurred.


# MANDATORY TEST MATRIX

## Title matching
- [ ] ASCII hyphen versus en dash
- [ ] Comma, colon, pipe, and parentheses variants
- [ ] SWE/SDE abbreviations
- [ ] Level I versus II exclusions
- [ ] Associate and junior positives
- [ ] Senior wording in description but not title
- [ ] Unicode normalization
- [ ] Reordered new-grad tokens
- [ ] False positive from unrelated Engineer I
- [ ] Case and whitespace
## Freshness
- [ ] Official timestamp before activation
- [ ] Official date on activation day
- [ ] Official timestamp after activation
- [ ] Missing date observed during baseline
- [ ] Missing date first observed after baseline
- [ ] Partial activation rollback
- [ ] Activation retry
- [ ] Clock skew
- [ ] UTC/Pacific boundary
- [ ] DST transition
## Deduplication
- [ ] Same external ID and changed URL
- [ ] Same canonical URL with tracking parameters
- [ ] Multiple locations one requisition
- [ ] Employer and ATS cross-post
- [ ] Repost with new requisition ID
- [ ] Concurrent discovery
- [ ] Concurrent notification attempt
- [ ] Provider timeout retry
- [ ] Changed title for same requisition
- [ ] Fingerprint collision defense
## Geography
- [ ] Seattle exact
- [ ] Bellevue exact
- [ ] Redmond exact
- [ ] Lynnwood exact
- [ ] Shoreline station term
- [ ] SeaTac spelling variants
- [ ] Tukwila corridor
- [ ] Federal Way corridor
- [ ] Washington DC false positive
- [ ] Remote US policy
- [ ] Hybrid Greater Seattle
- [ ] Unknown location quarantine
## Adapters
- [ ] Valid official API payload
- [ ] Pagination
- [ ] Rate limiting
- [ ] Retry-After
- [ ] Timeout
- [ ] Malformed JSON
- [ ] Markup drift
- [ ] Redirect chain
- [ ] 404 closed job
- [ ] 403 blocked source
- [ ] Empty legitimate response
- [ ] Schema mismatch
## Scheduler
- [ ] Every-two-hour expression validation
- [ ] Overlapping trigger lock
- [ ] Lease expiry
- [ ] Crash and resume
- [ ] Missed execution
- [ ] Delayed execution
- [ ] Manual run
- [ ] Paused scheduler
- [ ] Database outage
- [ ] Notification outage
## Notifications
- [ ] Successful delivery
- [ ] Permanent provider error
- [ ] Transient provider error
- [ ] Message length
- [ ] HTML/Markdown escaping
- [ ] Missing posting date label
- [ ] Canonical URL
- [ ] Idempotency key
- [ ] Test destination isolation
- [ ] Redacted logs
## Security
- [ ] Secret scan
- [ ] SSRF attempt
- [ ] SQL injection payload
- [ ] HTML injection payload
- [ ] Oversized field
- [ ] Unsafe redirect
- [ ] Untrusted source URL
- [ ] Log redaction
- [ ] Dependency audit triage
- [ ] Least-privilege configuration

# QUALITY GATE COMMAND DISCOVERY

Do not invent package scripts. Inspect package.json and repository documentation, then record and run the actual equivalents of the following gates:
- [ ] Dependency installation using the committed lockfile
- [ ] Format check
- [ ] ESLint
- [ ] TypeScript type checking
- [ ] Unit tests
- [ ] Integration tests
- [ ] End-to-end tests
- [ ] Database migration validation
- [ ] Production build
- [ ] Dependency vulnerability audit
- [ ] Secret scan
- [ ] Scheduler configuration validation
- [ ] Container build and health check if containers are used
If a required gate is absent, add a repository-appropriate script and document why. Do not claim a named tool is configured merely because the prompt requested it.

# LIVE VALIDATION PROTOCOL

- [ ] Use authorized and publicly accessible live sources only.
- [ ] Use the actual database configured for the approved validation environment.
- [ ] Create the activation baseline and store its run ID.
- [ ] Prove baseline listings were persisted and no baseline notification was sent.
- [ ] Run a second controlled discovery after baseline.
- [ ] If a genuinely new qualifying live listing exists, prove exactly-once notification through the approved destination and provider evidence.
- [ ] If no genuinely new listing exists during validation, do not fabricate one. Prove the pipeline through automated integration tests and report that live new-listing delivery was not naturally observed.
- [ ] Prove a repeated run does not resend the same listing.
- [ ] Prove a missing-date listing follows first-seen semantics using an isolated deterministic test fixture, never by misrepresenting the fixture as a live job.
- [ ] Capture source URLs, timestamps, run IDs, redacted provider response, and database state.
- [ ] Do not send applications or contact employers.

# FINAL EVIDENCE CHECKLIST

- [ ] Actual repository path, branch, and final HEAD SHA.
- [ ] Final git status and explanation of every remaining change.
- [ ] Completed Canonical Plan checkboxes with no content rewritten.
- [ ] Execution Ledger entries for every phase.
- [ ] Full defect register with resolved, deferred, and blocked states.
- [ ] Title corpus import count and rejected-line report.
- [ ] Source corpus import count, deduplicated count, enabled count, disabled count, and reason distribution.
- [ ] Geography dataset provenance and generated coverage list.
- [ ] Database migration evidence and schema constraints.
- [ ] Baseline activation run evidence.
- [ ] Scheduled-run evidence or verified scheduler dry-run/configuration evidence when deployment authorization is unavailable.
- [ ] Deduplication and exactly-once delivery evidence.
- [ ] ESLint result.
- [ ] Prettier result.
- [ ] TypeScript result.
- [ ] Unit-test result.
- [ ] Integration-test result.
- [ ] End-to-end result.
- [ ] Production build result.
- [ ] Secret-scan result.
- [ ] Dependency-audit result and triage.
- [ ] Live-source validation evidence.
- [ ] Notification evidence or truthful statement that live delivery was not authorized/observed.
- [ ] Known limitations and residual risks.
- [ ] Rollback and operational runbook.

# FINAL REPORT REQUIRED STRUCTURE

1. Executive outcome
2. Scope completed
3. Scope not completed
4. Repository and environment
5. Architecture implemented
6. Title coverage
7. Source coverage
8. Geographic coverage
9. Freshness and baseline behavior
10. Deduplication behavior
11. Notification behavior
12. Scheduler behavior
13. Security and compliance
14. Observability
15. Tests and commands
16. Live validation
17. Defects resolved
18. Residual risks
19. Operational instructions
20. Rollback instructions
21. Evidence index
22. Truthful certification
The report must distinguish implemented, tested, configured, deployed, scheduled, and live-observed. These words are not interchangeable.

# GENUINE BLOCKER PROTOCOL

- [ ] A genuine blocker exists only when safe progress is impossible, not merely when a test fails or implementation is difficult.
- [ ] Create BLOCKER_REPORT.md with the exact failing command, error, affected task, evidence, attempted remedies, safety reason for stopping, preserved state, and precise user action required.
- [ ] Do not mark blocked tasks complete.
- [ ] Do not erase partial evidence.
- [ ] Do not substitute a proposal for the requested implementation.

# STARTING INSTRUCTION

Begin now with repository discovery and evidence collection.
Do not begin by writing implementation code.
Do not ask broad questions that the repository or attached artifacts can answer.
Before the first edit, produce the Audit Report, unified defect register, and Canonical Plan with phase/task dependencies and acceptance criteria.
Then execute phase by phase, continuously updating the Execution Ledger and AGENT_LEARNINGS.md.
At each phase boundary, run the defined validation gate, review the diff, create a checkpoint, and continue unless a genuine blocker exists.
Complete the work with a truthful Final Certification Report backed by the required evidence.

# PER-SOURCE AUDIT CARDS

## Source Audit Card SRC-001: `myworkdayjobs.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-002: `boards-api.greenhouse.io`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-003: `job-boards.greenhouse.io`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-004: `boards.greenhouse.io`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-005: `api.ashbyhq.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-006: `jobs.ashbyhq.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-007: `api.lever.co`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-008: `jobs.lever.co`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-009: `api.smartrecruiters.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-010: `jobs.smartrecruiters.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-011: `icims.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-012: `oraclecloud.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-013: `taleo.net`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-014: `applytojob.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-015: `bamboohr.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-016: `eightfold.ai`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-017: `myworkdaysite.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-018: `breezy.hr`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-019: `recruitee.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-020: `pinpointhq.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-021: `avature.net`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-022: `teamtailor.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-023: `workable.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-024: `paylocity.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-025: `brassring.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-026: `ultipro.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-027: `dayforcehcm.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-028: `apply.careers.microsoft.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-029: `jobs.careers.microsoft.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-030: `www.amazon.jobs`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-031: `amazon.jobs`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-032: `www.metacareers.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-033: `careers.t-mobile.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-034: `jobs.boeing.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-035: `jobs.apple.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-036: `lifeattiktok.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-037: `jobs.bytedance.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-038: `joinbytedance.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-039: `www.google.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-040: `www.pinterestcareers.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-041: `www.governmentjobs.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-042: `www.tesla.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-043: `www.uber.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-044: `jobs.uber.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-045: `stripe.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-046: `careers.snowflake.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-047: `careers.nordstrom.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-048: `careers.starbucks.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-049: `careers.costco.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-050: `careers.redfin.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-051: `careers.oracle.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-052: `jobs.sap.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-053: `careers.airbnb.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-054: `careers.cisco.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-055: `careers.twitch.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-056: `careersatdoordash.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-057: `www.databricks.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-058: `www.qualtrics.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-059: `jobs.intuit.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-060: `careers.adobe.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-061: `careers.roblox.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-062: `careers.qualcomm.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-063: `careers.withwaymo.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-064: `careers.rivian.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-065: `careers.servicenow.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-066: `instacart.careers`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-067: `lucidmotors.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-068: `jobs.ea.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-069: `careers.unitedhealthgroup.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-070: `jobs.comcast.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-071: `jobs.cvshealth.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-072: `block.xyz`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-073: `unity.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-074: `www.hashicorp.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-075: `www.perplexity.ai`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-076: `careers.rocket.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-077: `careers.leidos.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-078: `identity.digital`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-079: `donuts.hrmdirect.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-080: `jobs.bitstoatoms.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-081: `jacobs.taleo.net`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-082: `careers.ust.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-083: `healthproof.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-084: `worldscape.ai`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-085: `zillow.wd5.myworkdayjobs.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-086: `tmobile.wd1.myworkdayjobs.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-087: `nvidia.wd5.myworkdayjobs.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-088: `remitly.wd5.myworkdayjobs.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-089: `expedia.wd108.myworkdayjobs.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-090: `salesforce.wd12.myworkdayjobs.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-091: `corporatejobs-alaskaair.icims.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-092: `careers.pnnl.gov`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-093: `careers.seattlechildrens.org`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-094: `jobs.paccar.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-095: `stokespace.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-096: `westmonroe.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-097: `careers.jhuapl.edu`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-098: `jobs.l3harris.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-099: `careers.garmin.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-100: `careers.bcg.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-101: `careers.boeing.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

## Source Audit Card SRC-102: `careers.microsoft.com`
- [ ] Confirm canonical owner or ATS tenant.
- [ ] Confirm permitted access method and robots/terms posture.
- [ ] Identify official API, feed, or stable page entry point.
- [ ] Record pagination, date fields, location fields, and external requisition ID.
- [ ] Define rate limit, timeout, retry, and backoff behavior.
- [ ] Add parser/adapter contract tests using isolated fixtures.
- [ ] Add live health-check behavior that does not generate notifications.
- [ ] Record enabled, disabled, or quarantined status with evidence.
- [ ] Prove malformed or blocked responses cannot create false jobs.
- [ ] Prove records preserve source provenance and canonical URL.

