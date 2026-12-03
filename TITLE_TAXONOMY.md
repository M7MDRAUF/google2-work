# Title Taxonomy & Matching Policy (`P04`)

**Taxonomy Version:** `2026.12.03-v1`  
**Seed Source:** `/public/assets/aistudio/CLAUDE_CODE_SCHEDULED_JOB_DISCOVERY_MASTER_PROMPT_60f43787.md` lines 127–212 (`jobs name 2.txt` embedded inline).  
**Total Mandatory Seeds Imported:** `86` (`0` rejected lines).

## Normalization Pipeline
1. Apply Unicode `NFKC` normalization.
2. Fold Unicode dashes (`–`, `—`, `−`, fullwidth hyphen) into ASCII `-` and smart quotes into ASCII `'`.
3. Lowercase and normalize separator punctuation (`|`, `,`, `:`, `;`, `(`, `)`, `/`, `.`) into single spaces.
4. Preserve raw title verbatim in `jobs.title_raw`; store normalized form in `jobs.title_normalized`.

## Matching & Exclusion Rules
- **Positive Role Signals:** Software Engineer/Developer, SDE, SWE, Full Stack Engineer/Developer, Frontend/Backend/Product Engineer, Application/Web Developer, Member of Technical Staff (MTS), Programmer/Technology/Software Engineer Analyst, Technology Development Program (TDP).
- **Positive Early-Career Signals:** New Grad / New Graduate, University Grad(uate) / University Programs, Recent (College) Graduate (RCG), Early Career, Entry Level, Campus Hire, Class of 2026/2027, Junior / Jr, Associate, Level I / Level 1 / L1 / trailing I or 1, Apprentice, Residency, Rotational Program, TDP, Tech/Software Analyst.
- **Seniority Exclusions (Title-Only):** `Senior`, `Sr.`, `Staff`, `Principal`, `Lead`, `Manager`, `Director`, `VP`, `Architect`, `Head of`, `Distinguished`, `Fellow`, `II`, `III`, `IV`, `V`, `Level 2+`, `L2–L6`, `Intern`/`Co-op`.
- **Requisition ID Guard:** Tokens like `Req #2026-II` or `ID: IV-123` are stripped before checking Roman numeral seniority.
- **Description Isolation:** Descriptions mentioning collaboration with senior engineers never trigger title seniority exclusions.
- **Non-Software Guard:** `Civil Engineer I`, `Mechanical Engineer I`, `Electrical Engineer I`, etc. are excluded with `NON_SOFTWARE_ENGINEER_I` / `NON_SOFTWARE_HARDWARE_MECH_CIVIL`.
