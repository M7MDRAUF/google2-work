# Source Registry & Compliance Audit (`P06`)

**Registry Version:** `2026.12.03-v1`  
**Total Seeded Sources:** `102` (`SRC-001` through `SRC-102` — 27 ATS platforms, 48 priority employer career sites, 27 specialized sources).  
**Malformed Entries Rejected:** `0` (`SRC-001..102` all validate against domain syntax rules).  

## Compliance & Access Distribution
- **`official_json_api` (Enabled):** Public, unauthenticated official ATS JSON APIs (`boards-api.greenhouse.io/v1`, `api.ashbyhq.com/posting-api`, `api.lever.co/v0`, `api.smartrecruiters.com/v1`) for `SRC-002..007`, `SRC-009`, `SRC-040`, `SRC-045`, `SRC-046`, `SRC-053`, `SRC-056`, `SRC-057`, `SRC-058`, `SRC-061`, `SRC-063`, `SRC-065`, `SRC-066`, `SRC-072`, `SRC-073`, `SRC-074`, `SRC-075`, `SRC-095`.
- **`workday_cxs_json` (Enabled for verified tenants):** Public Workday CXS JSON job-search endpoints (`SRC-085` Zillow, `SRC-086` T-Mobile, `SRC-087` NVIDIA, `SRC-088` Remitly, `SRC-089` Expedia, `SRC-090` Salesforce).
- **`manual_registry_only` (Disabled for auto-crawl):** Portals requiring authenticated sessions, proprietary signed APIs, or unverified tenant slugs (`SRC-012..024`, `SRC-026..031`, `SRC-035..039`, `SRC-041`, `SRC-043..044`, `SRC-048..051`, `SRC-054..055`, `SRC-059..060`, `SRC-062`, `SRC-064`, `SRC-067..071`, `SRC-076..078`, `SRC-080..084`, `SRC-092..094`, `SRC-096..102`).
- **`disabled_compliance` (Explicitly Disabled):** Portals with explicit anti-bot WAF/Akamai/ToS restrictions (`SRC-025` BrassRing, `SRC-032` Meta Careers, `SRC-042` Tesla). No CAPTCHA bypass, stealth evasion, or credential circumvention is implemented.
- **Note on Redirection/Aliasing:** `SRC-003`/`SRC-004` map to `boards-api.greenhouse.io`; `SRC-006` maps to `api.ashbyhq.com`; `SRC-031` aliases `SRC-030`; `SRC-033` maps to `SRC-086`; `SRC-040` maps to Greenhouse `pinterest`; `SRC-075` maps to Ashby `perplexityai`. Cross-posting deduplication links employer and ATS records cleanly.
