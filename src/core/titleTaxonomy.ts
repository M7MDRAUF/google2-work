import type { TitleMatchResult } from './types';

export const TITLE_TAXONOMY_VERSION = '2026.12.03-v1';

/**
 * All 86 mandatory title variants imported verbatim from
 * CLAUDE_CODE_SCHEDULED_JOB_DISCOVERY_MASTER_PROMPT_60f43787.md (lines 127-212).
 */
export const MANDATORY_TITLE_SEEDS: readonly string[] = [
  'Software Engineer - New Grad',
  'Software Engineer – New Grad',
  'Software Engineer, New Grad',
  'Software Engineer (New Grad)',
  'Software Engineer: New Grad',
  'Software Engineer | New Grad',
  'New Grad Software Engineer',
  'Software Engineer - New Graduate',
  'Software Engineer, New Graduate',
  'New Graduate Software Engineer',
  'Software Engineer - New Grad 2027',
  'Software Engineer, New Grad (2027 Start)',
  'Software Engineer - New Grad (Master’s / MS)',
  'Software Engineer - New Grad (BS/MS)',
  'Software Engineer - University Graduate',
  'Software Engineer, University Grad',
  'University Graduate Software Engineer',
  'Software Engineer - Recent Graduate',
  'Software Engineer - Recent College Graduate (RCG)',
  'Software Engineer - Early Career',
  'Software Engineer, Early Career',
  'Early Career Software Engineer',
  'Software Engineer - Entry Level',
  'Entry-Level Software Engineer',
  'Entry Level Software Developer',
  'Software Engineer - Class of 2026',
  'Software Engineer - Class of 2027',
  'Graduate Software Engineer',
  'Software Engineer - Campus Hire',
  'Software Engineer - University Programs',
  'Software Engineer I',
  'Software Engineer 1',
  'Software Engineer - Level I',
  'SWE I',
  'Software Development Engineer I',
  'SDE I',
  'SDE 1',
  'SDE-1',
  'Software Developer I',
  'Software Engineer L1',
  'Software Engineer (Level 1)',
  'Member of Technical Staff I',
  'MTS 1',
  'Associate Member of Technical Staff',
  'Engineer I - Software',
  'Junior Software Engineer',
  'Jr. Software Engineer',
  'Jr Software Developer',
  'Junior Software Developer',
  'Associate Software Engineer',
  'Associate Software Developer',
  'Software Engineer - Associate',
  'Associate Engineer - Software',
  'Full Stack Engineer - New Grad',
  'Full-Stack Engineer, New Grad',
  'Full Stack Software Engineer (New Grad)',
  'New Grad Full Stack Engineer',
  'Junior Full Stack Developer',
  'Junior Full-Stack Developer',
  'Jr. Full Stack Engineer',
  'Entry Level Full Stack Developer',
  'Associate Full Stack Engineer',
  'Full Stack Developer I',
  'Full Stack Engineer I',
  'Software Engineer - Full Stack (Entry Level)',
  'Software Engineer I, Full Stack',
  'Software Engineer, Full-Stack - Early Career',
  'Fullstack Developer (Junior)',
  'Full Stack Web Developer - Entry Level',
  'Software Engineer - Web (New Grad)',
  'Application Developer I',
  'Associate Application Developer',
  'Web Developer I',
  'Junior Web Developer',
  'Programmer Analyst',
  'Technology Analyst',
  'Software Engineer Analyst',
  'Engineering Analyst - Software',
  'Software Engineer - Rotational Program',
  'Technology Development Program (TDP)',
  'Software Engineer Apprentice',
  'Software Engineer Residency',
  'Backend Engineer - New Grad',
  'Frontend Engineer - New Grad',
  'Product Engineer - New Grad',
  'Software Engineer - AI/ML (New Grad)',
];

/**
 * Normalizes Unicode compatibility forms, Unicode dashes, smart quotes,
 * separator punctuation, and repeated whitespace without discarding alphanumeric tokens.
 */
export function normalizeTitleText(raw: string): string {
  return raw
    .normalize('NFKC')
    .replace(/[\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/g, '-')
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .toLowerCase()
    .replace(/[|,:;()[\]{}]/g, ' ')
    .replace(/\s*-\s*/g, ' ')
    .replace(/\//g, ' ')
    .replace(/\./g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(normalized: string): string[] {
  return normalized ? normalized.split(' ').filter(Boolean) : [];
}

/**
 * Strips requisition identifiers containing Roman numerals or numeric IDs
 * (e.g., "Req #2026-II", "ID: IV-998", "(Req II)") so they are not misclassified
 * as job-level seniority markers.
 */
function stripRequisitionIdentifiers(normalized: string): string {
  return normalized
    .replace(
      /\b(?:req|requisition|job|id|ref)\s*#?\s*[a-z0-9-]+(?:\s+(?:i|ii|iii|iv|v|[0-9]+))?\b/g,
      ' ',
    )
    .replace(/\s+/g, ' ')
    .trim();
}

const NORMALIZED_SEED_MAP: ReadonlyMap<string, string> = new Map(
  MANDATORY_TITLE_SEEDS.map((seed) => [normalizeTitleText(seed), seed]),
);

const SENIORITY_TOKEN_PATTERNS: ReadonlyArray<{ code: string; regex: RegExp }> = [
  { code: 'SENIORITY_SENIOR', regex: /\b(?:senior|sr)\b/ },
  { code: 'SENIORITY_PRINCIPAL', regex: /\bprincipal\b/ },
  { code: 'SENIORITY_LEAD', regex: /\b(?:lead|tech lead|team lead)\b/ },
  { code: 'SENIORITY_MANAGER', regex: /\b(?:manager|mgr|engineering manager|em)\b/ },
  { code: 'SENIORITY_DIRECTOR', regex: /\b(?:director|vp|vice president)\b/ },
  { code: 'SENIORITY_ARCHITECT', regex: /\barchitect\b/ },
  { code: 'SENIORITY_HEAD', regex: /\bhead of\b/ },
  { code: 'SENIORITY_FELLOW', regex: /\b(?:distinguished|fellow)\b/ },
  {
    code: 'SENIORITY_LEVEL_2_PLUS',
    regex: /\b(?:ii|iii|iv|v|level 2|level 3|level 4|l2|l3|l4|l5|l6)\b/,
  },
  {
    code: 'SENIORITY_NUMERIC_2_PLUS',
    regex: /\b(?:swe|sde|engineer|developer|mts)\s+(?:2|3|4|5)\b/,
  },
  { code: 'INTERN_EXCLUDED', regex: /\b(?:intern|internship|co op|coop)\b/ },
];

const NON_SOFTWARE_DISCIPLINE_PATTERNS: ReadonlyArray<{ code: string; regex: RegExp }> = [
  {
    code: 'NON_SOFTWARE_HARDWARE_MECH_CIVIL',
    regex:
      /\b(?:civil|mechanical|structural|electrical|chemical|industrial|manufacturing|aerospace|biomedical|environmental|geotechnical|field service|hvac|facilities|nursing|nurse|physician|pharmacist|accountant|recruiter|sales)\b/,
  },
];

const SOFTWARE_ROLE_PATTERNS: ReadonlyArray<{ code: string; regex: RegExp }> = [
  {
    code: 'ROLE_SOFTWARE_ENGINEER',
    regex: /\bsoftware\s+(?:engineer|developer|development\s+engineer)\b/,
  },
  { code: 'ROLE_SWE_SDE_ABBR', regex: /\b(?:swe|sde)\b/ },
  {
    code: 'ROLE_FULL_STACK',
    regex: /\bfull\s*stack\s+(?:software\s+)?(?:engineer|developer|web\s+developer)\b/,
  },
  { code: 'ROLE_WEB_APP_DEV', regex: /\b(?:application|web)\s+developer\b/ },
  {
    code: 'ROLE_FRONTEND_BACKEND_PRODUCT',
    regex: /\b(?:backend|front\s*end|frontend|product)\s+engineer\b/,
  },
  { code: 'ROLE_MTS', regex: /\b(?:member of technical staff|mts)\b/ },
  {
    code: 'ROLE_ANALYST_TECH',
    regex:
      /\b(?:programmer analyst|technology analyst|software engineer analyst|engineering analyst)\b/,
  },
  { code: 'ROLE_TDP', regex: /\b(?:technology development program|tdp)\b/ },
  { code: 'ROLE_ENGINEER_SOFTWARE', regex: /\bengineer\b.*\bsoftware\b/ },
];

const EARLY_CAREER_SIGNAL_PATTERNS: ReadonlyArray<{ code: string; regex: RegExp }> = [
  { code: 'EARLY_NEW_GRAD', regex: /\bnew\s+grad(?:uate)?\b/ },
  { code: 'EARLY_UNIVERSITY_GRAD', regex: /\buniversity\s+(?:grad(?:uate)?|programs?)\b/ },
  { code: 'EARLY_RECENT_GRAD', regex: /\brecent\s+(?:college\s+)?grad(?:uate)?\b/ },
  { code: 'EARLY_RCG', regex: /\brcg\b/ },
  {
    code: 'EARLY_GRADUATE_ROLE',
    regex: /\bgraduate\s+(?:software|backend|frontend|full\s*stack)\b/,
  },
  { code: 'EARLY_CAREER', regex: /\bearly\s+career\b/ },
  { code: 'EARLY_ENTRY_LEVEL', regex: /\bentry\s+level\b/ },
  { code: 'EARLY_CAMPUS_HIRE', regex: /\bcampus\s+hire\b/ },
  { code: 'EARLY_CLASS_COHORT', regex: /\bclass\s+of\s+202[67]\b/ },
  { code: 'EARLY_GRAD_YEAR', regex: /\b202[67]\s+start\b|\bnew\s+grad\s+202[67]\b/ },
  { code: 'EARLY_JUNIOR', regex: /\b(?:junior|jr)\b/ },
  { code: 'EARLY_ASSOCIATE', regex: /\bassociate\b/ },
  { code: 'EARLY_LEVEL_1', regex: /\b(?:level\s+i|level\s+1|l1)\b/ },
  { code: 'EARLY_TRAIL_I_OR_1', regex: /\b(?:engineer|developer|staff|swe|sde|mts)\s+(?:i|1)\b/ },
  { code: 'EARLY_ENGINEER_I', regex: /\bengineer\s+i\b/ },
  {
    code: 'EARLY_PROGRAM',
    regex:
      /\b(?:apprentice(?:ship)?|residency|rotational\s+program|technology\s+development\s+program|tdp)\b/,
  },
  {
    code: 'EARLY_ANALYST',
    regex:
      /\b(?:programmer analyst|technology analyst|software engineer analyst|engineering analyst)\b/,
  },
];

/**
 * Evaluates a raw job title against the 86 mandatory seeds and token-aware
 * early-career rules. Note: intentionally inspects ONLY the title for seniority
 * exclusions so descriptions mentioning "collaborate with senior engineers"
 * never cause false exclusions.
 */
export function evaluateTitle(rawTitle: string): TitleMatchResult {
  const normalizedTitle = normalizeTitleText(rawTitle);
  const tokens = tokenize(normalizedTitle);
  const titleWithoutReqIds = stripRequisitionIdentifiers(normalizedTitle);

  const titleReasons: string[] = [];
  const exclusionReasons: string[] = [];
  const reviewReasons: string[] = [];

  if (!normalizedTitle || tokens.length === 0) {
    return {
      matched: false,
      excluded: true,
      reviewNeeded: false,
      normalizedTitle: '',
      matchedSeed: null,
      titleReasons: [],
      exclusionReasons: ['EMPTY_TITLE'],
      reviewReasons: [],
    };
  }

  // Exact normalized seed match check
  const exactSeed = NORMALIZED_SEED_MAP.get(normalizedTitle) ?? null;
  if (exactSeed) {
    titleReasons.push('EXACT_SEED_MATCH');
  }

  // Check seniority exclusions on title (with req IDs stripped)
  for (const pattern of SENIORITY_TOKEN_PATTERNS) {
    if (pattern.regex.test(titleWithoutReqIds)) {
      exclusionReasons.push(pattern.code);
    }
  }
  if (
    /\bstaff\b/.test(titleWithoutReqIds) &&
    !/\bmember of technical staff\b/.test(titleWithoutReqIds)
  ) {
    exclusionReasons.push('SENIORITY_STAFF');
  }

  // Check unrelated engineering disciplines unless explicitly software/web/app
  const hasSoftwareRole = SOFTWARE_ROLE_PATTERNS.some((p) => p.regex.test(normalizedTitle));
  for (const disc of NON_SOFTWARE_DISCIPLINE_PATTERNS) {
    if (disc.regex.test(normalizedTitle) && !/\bsoftware\b/.test(normalizedTitle)) {
      exclusionReasons.push(disc.code);
    }
  }

  // Collect software role codes
  for (const role of SOFTWARE_ROLE_PATTERNS) {
    if (role.regex.test(normalizedTitle)) {
      titleReasons.push(role.code);
    }
  }

  // Collect early-career signal codes
  for (const sig of EARLY_CAREER_SIGNAL_PATTERNS) {
    if (sig.regex.test(normalizedTitle)) {
      titleReasons.push(sig.code);
    }
  }

  // Check if role is generic "engineer i" without software context
  if (!hasSoftwareRole && !exactSeed) {
    if (/\bengineer\s+(?:i|1)\b/.test(normalizedTitle)) {
      exclusionReasons.push('NON_SOFTWARE_ENGINEER_I');
    } else {
      exclusionReasons.push('NO_SOFTWARE_ROLE_SIGNAL');
    }
  }

  const hasEarlyCareerSignal =
    Boolean(exactSeed) || EARLY_CAREER_SIGNAL_PATTERNS.some((p) => p.regex.test(normalizedTitle));

  if (!hasEarlyCareerSignal) {
    exclusionReasons.push('NO_EARLY_CAREER_SIGNAL');
  }

  if (
    /\b(?:analyst|tdp|rotational)\b/.test(normalizedTitle) &&
    !/\bsoftware\b/.test(normalizedTitle)
  ) {
    reviewReasons.push('GENERIC_TECH_ANALYST_OR_PROGRAM_TITLE');
  }

  const excluded = exclusionReasons.length > 0;
  const matched = !excluded && hasSoftwareRole && hasEarlyCareerSignal;

  return {
    matched,
    excluded,
    reviewNeeded: reviewReasons.length > 0,
    normalizedTitle,
    matchedSeed: exactSeed,
    titleReasons: Array.from(new Set(titleReasons)),
    exclusionReasons: Array.from(new Set(exclusionReasons)),
    reviewReasons: Array.from(new Set(reviewReasons)),
  };
}
