# Repository & Prompt Hygiene Audit Report (P00 & P01)

**Audit Timestamp (UTC):** 2026-12-03T22:34:00Z  
**Audit Timestamp (America/Los_Angeles):** 2026-12-03T14:34:00-08:00  
**Target User:** Mohammad Ra'uf Naser Al Batayneh  
**Workspace Path:** `/app/applet` (root `/` in file tools)

---

## 1. Repository & Environment Discovery (P00)

| Property | Observed Value | Evidence Source |
| :--- | :--- | :--- |
| Git Repository | Not initialized (`fatal: not a git repository`) | `git status` exit 0/msg |
| Branch / HEAD SHA | None (non-git workspace snapshot) | `git status` |
| Node.js Runtime | `v22.23.5` (includes built-in `node:sqlite`) | `node -v`, `import('node:sqlite')` |
| Package Managers | `npm 10.9.9`, `bun` (`/usr/local/bin/bun`), `bun.lock` present | `npm -v`, `which bun`, `ls -la` |
| TypeScript Version | `7.0.2` | `node_modules/typescript/package.json` |
| Installed Core Stack | React `19.0.1`, Vite `8.3.0`, Express `4.21.2`, Tailwind CSS `4.3.3`, `tsx 4.21.0`, `zod`, `cheerio`, `eslint`, `@eslint/js`, `prettier` | `package.json` |
| Database Engine | None pre-configured; `node:sqlite` (`DatabaseSync`) verified working in Node `22.23.5` | Runtime check (`sqlite ok: true`) |
| Hosting / Runtime Env | Google Cloud Run container (`K_SERVICE`, `NGINX_PORT`, `APP_URL`, port `3000`) | `process.env` keys check |
| Existing Notification Channel | None pre-configured in `process.env` or `.env.example` | `process.env` keys & `.env.example` |
| Outbound HTTPS | Functional (`https://boards-api.greenhouse.io/v1/boards/roblox/jobs` returned HTTP 200) | `node -e "fetch(...)"` |
| Nearby Unrelated Projects | None in `/app/applet`; `/app/cloudsql` and `/app/control-plane-api` are platform infra | `ls -la ..` |

### Attached Corpus & Prompt Provenance Verification
1. **Prompt File:** `/public/assets/aistudio/CLAUDE_CODE_SCHEDULED_JOB_DISCOVERY_MASTER_PROMPT_60f43787.md` (3,469 lines, 225,088 bytes).
2. **Title Corpus (`jobs name 2.txt`):** Not mounted as a standalone `.txt` file in `/public/assets/aistudio/`; all **86 mandatory title variants** (items 1–86) are embedded verbatim in `# MANDATORY TITLE TAXONOMY` (lines 125–212) of the master prompt.
3. **Source Corpus (`attachment 2.txt`):** Not mounted as a standalone `.txt` file; all **102 domains** (27 ATS/structured platforms, 48 priority employer career sites, 27 specialized sources) are embedded verbatim in `# SOURCE REGISTRY REQUIREMENTS` (lines 225–331) and enumerated in `# PER-SOURCE AUDIT CARDS` (`SRC-001` through `SRC-102`).
4. **Corridor Image (Sound Transit Link 1 & Link 2):** Not mounted as a `.png`/`.jpg` file; all **24 Link 1 stations** (Lynnwood City Center through Federal Way Downtown) and **10 Link 2 stations** (Downtown Redmond through South Bellevue) are enumerated verbatim in `# GEOGRAPHIC COVERAGE CONTRACT` (lines 340–375).

---

## 2. Prompt & Instruction Hygiene Audit (P01)

### Files Audited
- Repository instructions inspected: `.env.example`, `.gitignore`, `index.html`, `metadata.json`, `package.json`, `tsconfig.json`, `vite.config.ts`, `src/App.tsx`, `src/main.tsx`, `src/index.css`.
- `CLAUDE.md`, `AGENTS.md`, `.claude/rules`, `.mcp.json`: **Absent** in repository.
- Master execution prompt: `/public/assets/aistudio/CLAUDE_CODE_SCHEDULED_JOB_DISCOVERY_MASTER_PROMPT_60f43787.md`.

### Findings & Contradictions / Risks Detected
1. **Missing standalone attachments (`DEF-001`):** The prompt references `<File>jobs name 2.txt</File>`, `<File>attachment 2.txt</File>`, and "the supplied image", which are not present as separate files in the container. **Resolution:** Import all 86 titles, 102 domains, and 34 stations directly from the inline master prompt into versioned configuration modules with explicit provenance metadata, and record truthfully that standalone `.txt`/image files were not mounted.
2. **Placeholder `metadata.json` and `index.html` (`DEF-002`):** `metadata.json` has empty `name` and `description`; `index.html` uses generic "My Google AI Studio App". **Resolution:** Set permanent app name/description in `metadata.json` and sync `index.html` metadata.
3. **TypeScript 7.0.2 vs `typescript-eslint` peer conflict (`DEF-003`):** `typescript@7.0.2` is installed, whereas `typescript-eslint` declares `typescript <6.1.0` peer dependency. **Resolution:** Use `tsc --noEmit` (TypeScript 7) for type checking and configure ESLint 10 (`eslint.config.mjs`) with an `esbuild`-backed TypeScript AST stripper/parser (already present in `devDependencies`) plus `prettier` so ESLint, Prettier, and `tsc --noEmit` all execute cleanly with zero dependency conflicts.
4. **No pre-configured live notification destination (`DEF-004`):** No Telegram, Discord, Slack, or SMTP credentials exist in `process.env`. **Resolution:** Implement a real HTTPS Webhook notification dispatcher + isolated local test destination mode (`test_http` / `test_sink`), fail-closed startup credential validation for live mode, and report truthfully that live delivery requires user-supplied `NOTIFICATION_WEBHOOK_URL` secret configuration.
5. **Cloud Run container & single-process hosting (`DEF-005`):** The container runs a single Node/Express process on port 3000 behind NGINX/Cloud Run (`K_SERVICE`), rather than a standalone OS crontab daemon. **Resolution:** Implement a database-leased 2-hour interval scheduler inside the Express server (`server.ts`) AND expose a CLI runner (`src/server/cli.ts`) + authenticated/internal webhook endpoint (`POST /api/scheduler/tick`) compatible with Google Cloud Scheduler (`0 */2 * * *` in `America/Los_Angeles`), plus full enable/disable/pause/resume and lease-recovery semantics.
6. **Sub-agent instruction vs single-agent runtime (`DEF-006`):** The master prompt includes sub-agent delegation rules; in this AI Studio environment, the Lead Agent executes directly without spawning external sub-agents. **Resolution:** All governance, implementation, diff review, and verification checks are performed directly by the Lead Agent with full file/symbol traceability.
7. **Master prompt length & duplication (`DEF-007`):** Notice `CLAUDE_CODE_SCHEDULED_JOB_DISCOVERY_MASTER_PROMPT_60f43787.md` duplicates identical 14-step boilerplate across P00–P20 and 10-bullet boilerplate across SRC-001..SRC-102. No prompt-file edits are applied automatically (read-only input artifact preserved intact in `/public/assets/aistudio/`).
