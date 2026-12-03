# Geographic Coverage & Expansion Policy (`P05`)

**Policy Version:** `2026.12.03-v1`  
**Anchor Provenance:** Sound Transit Link 1 (24 stations) & Link 2 (10 stations) enumerated in `/public/assets/aistudio/CLAUDE_CODE_SCHEDULED_JOB_DISCOVERY_MASTER_PROMPT_60f43787.md` lines 340–375.  
**Data Limitation Note:** The station list is treated strictly as a search-coverage requirement, not as municipal boundaries or live transit schedule proof.

## Covered Municipalities
1. **Core Corridor Cities (9):** `Seattle`, `Bellevue`, `Redmond`, `Lynnwood`, `Mountlake Terrace`, `Shoreline`, `Tukwila`, `SeaTac`, `Federal Way`.
   - *Federal Way Downtown note:* Marked as active target municipality (`Federal Way, WA`) rather than permanently excluded by the image's "coming soon" label.
2. **Adjacent King / South Snohomish Municipalities (20):** `Kirkland`, `Bothell`, `Issaquah`, `Renton`, `Mercer Island`, `Burien`, `Kent`, `Auburn`, `Des Moines`, `Edmonds`, `Mukilteo`, `Everett`, `Woodinville`, `Sammamish`, `Kenmore`, `Lake Forest Park`, `Brier`, `Mill Creek`, `Newcastle`, `Normandy Park`.
   - **Expansion Algorithm:** Deterministic King / South Snohomish commute-shed adjacency (~20-mile corridor radius around Link 1/2 terminals), explicitly excluding distant Washington State cities (`Spokane`, `Richland`, `Olympia`, `Bellingham`, `Yakima`, `Vancouver, WA`).
3. **Location Classes:** `exact_city`, `transit_corridor`, `nearby_municipality`, `hybrid_regional`, `remote_eligible`, `location_unknown`, `out_of_region`.
4. **False-Positive Protections:**
   - Rejects `Washington, DC`, `Washington DC`, `D.C.`, `District of Columbia`.
   - Rejects `Eastside` without WA/Seattle-area context.
   - Quarantines `location_unknown` rather than guessing eligibility.
   - Keeps US-wide remote configurable (`allowUsRemote`, default `false` unless explicitly enabled; WA-specific remote eligible).
   - Evaluates multi-location postings as one logical opportunity without duplicate alerts.
