import type { GeographyMatchResult, LocationClass } from './types';

export const GEOGRAPHY_POLICY_VERSION = '2026.12.03-v1';

export interface TransitStationAnchor {
  line: 'Link 1' | 'Link 2';
  name: string;
  municipality: string;
  neighborhoodAliases: string[];
  imageNote?: string;
}

/**
 * Visible Sound Transit Link 1 and Link 2 corridor stations from the master prompt
 * (lines 340-375). Treated strictly as search-coverage anchors, not municipal boundaries.
 */
export const TRANSIT_STATION_ANCHORS: readonly TransitStationAnchor[] = [
  // Link 1 Line (24 visible anchors)
  {
    line: 'Link 1',
    name: 'Lynnwood City Center',
    municipality: 'Lynnwood',
    neighborhoodAliases: ['lynnwood city center', 'lynnwood'],
  },
  {
    line: 'Link 1',
    name: 'Mountlake Terrace',
    municipality: 'Mountlake Terrace',
    neighborhoodAliases: ['mountlake terrace'],
  },
  {
    line: 'Link 1',
    name: 'Shoreline N / 185th',
    municipality: 'Shoreline',
    neighborhoodAliases: ['shoreline north', 'shoreline n', '185th', 'shoreline'],
  },
  {
    line: 'Link 1',
    name: 'Shoreline S / 148th',
    municipality: 'Shoreline',
    neighborhoodAliases: ['shoreline south', 'shoreline s', '148th', 'shoreline'],
  },
  {
    line: 'Link 1',
    name: 'Northgate',
    municipality: 'Seattle',
    neighborhoodAliases: ['northgate'],
  },
  {
    line: 'Link 1',
    name: 'Roosevelt',
    municipality: 'Seattle',
    neighborhoodAliases: ['roosevelt'],
  },
  {
    line: 'Link 1',
    name: 'U District',
    municipality: 'Seattle',
    neighborhoodAliases: ['u district', 'university district'],
  },
  {
    line: 'Link 1',
    name: 'University of Washington',
    municipality: 'Seattle',
    neighborhoodAliases: ['university of washington', 'uw seattle'],
  },
  {
    line: 'Link 1',
    name: 'Capitol Hill',
    municipality: 'Seattle',
    neighborhoodAliases: ['capitol hill'],
  },
  {
    line: 'Link 1',
    name: 'Westlake',
    municipality: 'Seattle',
    neighborhoodAliases: ['westlake', 'downtown seattle'],
  },
  {
    line: 'Link 1',
    name: 'Symphony',
    municipality: 'Seattle',
    neighborhoodAliases: ['symphony', 'university street'],
  },
  {
    line: 'Link 1',
    name: 'Pioneer Square',
    municipality: 'Seattle',
    neighborhoodAliases: ['pioneer square'],
  },
  {
    line: 'Link 1',
    name: 'Intl District / Chinatown',
    municipality: 'Seattle',
    neighborhoodAliases: ['intl district', 'international district', 'chinatown'],
  },
  { line: 'Link 1', name: 'Stadium', municipality: 'Seattle', neighborhoodAliases: ['stadium'] },
  { line: 'Link 1', name: 'SODO', municipality: 'Seattle', neighborhoodAliases: ['sodo'] },
  {
    line: 'Link 1',
    name: 'Beacon Hill',
    municipality: 'Seattle',
    neighborhoodAliases: ['beacon hill'],
  },
  {
    line: 'Link 1',
    name: 'Mount Baker',
    municipality: 'Seattle',
    neighborhoodAliases: ['mount baker'],
  },
  {
    line: 'Link 1',
    name: 'Columbia City',
    municipality: 'Seattle',
    neighborhoodAliases: ['columbia city'],
  },
  { line: 'Link 1', name: 'Othello', municipality: 'Seattle', neighborhoodAliases: ['othello'] },
  {
    line: 'Link 1',
    name: 'Rainier Beach',
    municipality: 'Seattle',
    neighborhoodAliases: ['rainier beach'],
  },
  {
    line: 'Link 1',
    name: 'Tukwila Intl Blvd',
    municipality: 'Tukwila',
    neighborhoodAliases: ['tukwila intl blvd', 'tukwila international blvd', 'tukwila'],
  },
  {
    line: 'Link 1',
    name: 'SeaTac / Airport',
    municipality: 'SeaTac',
    neighborhoodAliases: ['seatac', 'sea-tac', 'sea tac', 'seatac airport'],
  },
  {
    line: 'Link 1',
    name: 'Angle Lake',
    municipality: 'SeaTac',
    neighborhoodAliases: ['angle lake'],
  },
  {
    line: 'Link 1',
    name: 'Federal Way Downtown',
    municipality: 'Federal Way',
    neighborhoodAliases: ['federal way', 'federal way downtown'],
    imageNote:
      'Shown as coming soon in the supplied image; included as an active target municipality per current policy.',
  },
  // Link 2 Line (10 visible anchors)
  {
    line: 'Link 2',
    name: 'Downtown Redmond',
    municipality: 'Redmond',
    neighborhoodAliases: ['downtown redmond', 'redmond'],
  },
  {
    line: 'Link 2',
    name: 'Marymoor Village',
    municipality: 'Redmond',
    neighborhoodAliases: ['marymoor village', 'marymoor', 'se redmond'],
  },
  {
    line: 'Link 2',
    name: 'Redmond Technology',
    municipality: 'Redmond',
    neighborhoodAliases: ['redmond technology', 'redmond tech'],
  },
  {
    line: 'Link 2',
    name: 'Overlake Village',
    municipality: 'Redmond',
    neighborhoodAliases: ['overlake village', 'overlake'],
  },
  {
    line: 'Link 2',
    name: 'BelRed',
    municipality: 'Bellevue',
    neighborhoodAliases: ['belred', 'bel-red'],
  },
  {
    line: 'Link 2',
    name: 'Spring District',
    municipality: 'Bellevue',
    neighborhoodAliases: ['spring district'],
  },
  {
    line: 'Link 2',
    name: 'Wilburton',
    municipality: 'Bellevue',
    neighborhoodAliases: ['wilburton'],
  },
  {
    line: 'Link 2',
    name: 'Bellevue Downtown',
    municipality: 'Bellevue',
    neighborhoodAliases: ['bellevue downtown', 'downtown bellevue', 'bellevue'],
  },
  {
    line: 'Link 2',
    name: 'East Main',
    municipality: 'Bellevue',
    neighborhoodAliases: ['east main'],
  },
  {
    line: 'Link 2',
    name: 'South Bellevue',
    municipality: 'Bellevue',
    neighborhoodAliases: ['south bellevue'],
  },
];

export const CORE_CORRIDOR_CITIES: readonly string[] = [
  'Seattle',
  'Bellevue',
  'Redmond',
  'Lynnwood',
  'Mountlake Terrace',
  'Shoreline',
  'Tukwila',
  'SeaTac',
  'Federal Way',
];

/**
 * Adjacent King / South Snohomish County municipalities within ~20 miles of
 * Link 1 / Link 2 corridor stations (explicitly NOT entire Washington state).
 */
export const ADJACENT_MUNICIPALITIES: readonly string[] = [
  'Kirkland',
  'Bothell',
  'Issaquah',
  'Renton',
  'Mercer Island',
  'Burien',
  'Kent',
  'Auburn',
  'Des Moines',
  'Edmonds',
  'Mukilteo',
  'Everett',
  'Woodinville',
  'Sammamish',
  'Kenmore',
  'Lake Forest Park',
  'Brier',
  'Mill Creek',
  'Newcastle',
  'Normandy Park',
];

const SEATTLE_NEIGHBORHOOD_TERMS = [
  'south lake union',
  'slu',
  'ballard',
  'fremont',
  'queen anne',
  'belltown',
  'wallingford',
  'green lake',
  'georgetown',
  'magnolia',
  'west seattle',
];

const REGIONAL_UMBRELLA_TERMS = [
  'greater seattle',
  'seattle metro',
  'seattle area',
  'puget sound',
  'eastside',
  'king county',
];

export interface GeographyEvalOptions {
  allowUsRemote?: boolean;
}

function normalizeLocationString(raw: string): string {
  return raw
    .normalize('NFKC')
    .replace(/[\u2010-\u2015]/g, '-')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function isWashingtonDcFalsePositive(norm: string): boolean {
  return /\b(?:washington\s*,?\s*d\.?c\.?|district of columbia|dc\b)/.test(norm);
}

function hasNonWaStateConflict(norm: string): boolean {
  // Explicitly reject other states when no WA marker or corridor city is present
  if (
    /\b(?:california|texas|new york|virginia|maryland|oregon|massachusetts|illinois|colorado|georgia|florida|north carolina|arizona|utah|ohio)\b/.test(
      norm,
    )
  ) {
    return !/\b(?:wa|washington)\b/.test(norm);
  }
  return false;
}

function evaluateSingleLocation(
  rawLoc: string,
  options: GeographyEvalOptions,
): GeographyMatchResult {
  const norm = normalizeLocationString(rawLoc);
  if (!norm || /^(?:unknown|n\/a|na|tbd|unspecified)$/.test(norm)) {
    return {
      matched: false,
      locationClass: 'location_unknown',
      normalizedLocation: norm || 'unknown',
      matchedMunicipality: null,
      matchedStation: null,
      locationReasons: [],
      exclusionReasons: ['LOCATION_UNKNOWN'],
      reviewReasons: ['QUARANTINE_MISSING_LOCATION'],
    };
  }

  if (isWashingtonDcFalsePositive(norm)) {
    return {
      matched: false,
      locationClass: 'out_of_region',
      normalizedLocation: norm,
      matchedMunicipality: null,
      matchedStation: null,
      locationReasons: [],
      exclusionReasons: ['WASHINGTON_DC_FALSE_POSITIVE'],
      reviewReasons: [],
    };
  }

  const isHybrid = /\bhybrid\b/.test(norm);
  const isRemote = /\bremote\b/.test(norm);

  // 1. Specific transit station & neighborhood corridor anchors (excluding bare city-name aliases)
  for (const anchor of TRANSIT_STATION_ANCHORS) {
    for (const alias of anchor.neighborhoodAliases) {
      if (alias === anchor.municipality.toLowerCase()) {
        continue;
      }
      const regex = new RegExp(`\\b${alias.replace(/\s+/g, '\\s+')}\\b`);
      if (regex.test(norm) && !hasNonWaStateConflict(norm)) {
        return {
          matched: true,
          locationClass: isHybrid ? 'hybrid_regional' : 'transit_corridor',
          normalizedLocation: norm,
          matchedMunicipality: anchor.municipality,
          matchedStation: anchor.name,
          locationReasons: [
            `TRANSIT_STATION:${anchor.line.replace(' ', '_')}:${anchor.name}`,
            ...(isHybrid ? ['HYBRID_REGIONAL_ELIGIBLE'] : []),
          ],
          exclusionReasons: [],
          reviewReasons: [],
        };
      }
    }
  }

  // 2. Exact core corridor cities
  for (const city of CORE_CORRIDOR_CITIES) {
    const cityNorm = city.toLowerCase();
    const cityRegex =
      cityNorm === 'seatac'
        ? /\b(?:seatac|sea-tac|sea tac)\b/
        : new RegExp(`\\b${cityNorm.replace(/\s+/g, '\\s+')}\\b`);
    if (cityRegex.test(norm) && !hasNonWaStateConflict(norm)) {
      // Guard against Bellevue, NE / Redmond, OR / Everett, MA
      if (
        /\b(?:ne|nebraska|or|oregon|ma|massachusetts|ky|kentucky|oh|ohio)\b/.test(norm) &&
        !/\bwa\b/.test(norm)
      ) {
        continue;
      }
      const locationClass: LocationClass = isHybrid ? 'hybrid_regional' : 'exact_city';
      return {
        matched: true,
        locationClass,
        normalizedLocation: norm,
        matchedMunicipality: city,
        matchedStation: null,
        locationReasons: [
          `CORE_CITY:${city.toUpperCase().replace(/\s+/g, '_')}`,
          ...(isHybrid ? ['HYBRID_REGIONAL_ELIGIBLE'] : []),
        ],
        exclusionReasons: [],
        reviewReasons: [],
      };
    }
  }

  for (const hood of SEATTLE_NEIGHBORHOOD_TERMS) {
    if (new RegExp(`\\b${hood.replace(/\s+/g, '\\s+')}\\b`).test(norm)) {
      return {
        matched: true,
        locationClass: isHybrid ? 'hybrid_regional' : 'transit_corridor',
        normalizedLocation: norm,
        matchedMunicipality: 'Seattle',
        matchedStation: null,
        locationReasons: [`SEATTLE_NEIGHBORHOOD:${hood.toUpperCase().replace(/\s+/g, '_')}`],
        exclusionReasons: [],
        reviewReasons: [],
      };
    }
  }

  // 3. Adjacent King / Snohomish municipalities
  for (const adj of ADJACENT_MUNICIPALITIES) {
    const regex = new RegExp(`\\b${adj.toLowerCase().replace(/\s+/g, '\\s+')}\\b`);
    if (regex.test(norm) && !hasNonWaStateConflict(norm)) {
      if (/\b(?:ny|new york|ma|massachusetts|wa\b.*\bor\b)\b/.test(norm) && !/\bwa\b/.test(norm)) {
        continue;
      }
      return {
        matched: true,
        locationClass: isHybrid ? 'hybrid_regional' : 'nearby_municipality',
        normalizedLocation: norm,
        matchedMunicipality: adj,
        matchedStation: null,
        locationReasons: [`ADJACENT_MUNICIPALITY:${adj.toUpperCase().replace(/\s+/g, '_')}`],
        exclusionReasons: [],
        reviewReasons: [],
      };
    }
  }

  // 4. Regional umbrella terms (Greater Seattle, Puget Sound, Eastside WA)
  for (const term of REGIONAL_UMBRELLA_TERMS) {
    if (new RegExp(`\\b${term.replace(/\s+/g, '\\s+')}\\b`).test(norm)) {
      if (
        term === 'eastside' &&
        !/\b(?:wa|washington|bellevue|redmond|kirkland|seattle)\b/.test(norm)
      ) {
        return {
          matched: false,
          locationClass: 'location_unknown',
          normalizedLocation: norm,
          matchedMunicipality: null,
          matchedStation: null,
          locationReasons: [],
          exclusionReasons: ['AMBIGUOUS_EASTSIDE_NO_WA_MARKER'],
          reviewReasons: ['NEEDS_STATE_DISAMBIGUATION'],
        };
      }
      return {
        matched: true,
        locationClass: isHybrid ? 'hybrid_regional' : 'transit_corridor',
        normalizedLocation: norm,
        matchedMunicipality: 'Greater Seattle',
        matchedStation: null,
        locationReasons: [`REGIONAL_CORRIDOR:${term.toUpperCase().replace(/\s+/g, '_')}`],
        exclusionReasons: [],
        reviewReasons: [],
      };
    }
  }

  // 5. Remote policy handling (explicitly configurable, never assumes all US remote works)
  if (isRemote) {
    const isWaSpecificRemote =
      /\b(?:wa|washington)\b/.test(norm) && !isWashingtonDcFalsePositive(norm);
    const isUsRemote = /\b(?:us|u\.s\.|usa|united states)\b/.test(norm) || norm === 'remote';
    if (isWaSpecificRemote || (options.allowUsRemote && isUsRemote)) {
      return {
        matched: true,
        locationClass: 'remote_eligible',
        normalizedLocation: norm,
        matchedMunicipality: isWaSpecificRemote ? 'Washington Remote' : 'US Remote',
        matchedStation: null,
        locationReasons: [
          isWaSpecificRemote ? 'REMOTE_WA_ELIGIBLE' : 'REMOTE_US_CONFIGURED_ELIGIBLE',
        ],
        exclusionReasons: [],
        reviewReasons: [],
      };
    }
    return {
      matched: false,
      locationClass: 'out_of_region',
      normalizedLocation: norm,
      matchedMunicipality: null,
      matchedStation: null,
      locationReasons: [],
      exclusionReasons: ['REMOTE_OUTSIDE_CONFIGURED_POLICY'],
      reviewReasons: ['REMOTE_ELIGIBILITY_POLICY_DISABLED'],
    };
  }

  // 6. Explicitly do NOT treat entire Washington State (e.g. Spokane, Richland, Olympia) as nearby
  if (/\b(?:spokane|richland|olympia|bellingham|yakima|vancouver,\s*wa|tri-cities)\b/.test(norm)) {
    return {
      matched: false,
      locationClass: 'out_of_region',
      normalizedLocation: norm,
      matchedMunicipality: null,
      matchedStation: null,
      locationReasons: [],
      exclusionReasons: ['WA_STATE_OUTSIDE_SEATTLE_CORRIDOR'],
      reviewReasons: [],
    };
  }

  // State-only "Washington" or "WA" without city
  if (/^(?:wa|washington|washington,?\s*usa|united states,?\s*wa)$/.test(norm)) {
    return {
      matched: false,
      locationClass: 'location_unknown',
      normalizedLocation: norm,
      matchedMunicipality: null,
      matchedStation: null,
      locationReasons: [],
      exclusionReasons: ['STATE_ONLY_WASHINGTON_NOT_CORRIDOR'],
      reviewReasons: ['AMBIGUOUS_STATE_ONLY_LOCATION'],
    };
  }

  return {
    matched: false,
    locationClass: 'out_of_region',
    normalizedLocation: norm,
    matchedMunicipality: null,
    matchedStation: null,
    locationReasons: [],
    exclusionReasons: ['OUT_OF_CORRIDOR_REGION'],
    reviewReasons: [],
  };
}

/**
 * Evaluates single or multi-location job postings as ONE logical opportunity.
 * Returns matched=true if ANY location qualifies within the configured policy.
 */
export function evaluateLocations(
  locations: readonly string[],
  options: GeographyEvalOptions = {},
): GeographyMatchResult {
  if (!locations || locations.length === 0) {
    return evaluateSingleLocation('', options);
  }

  // Expand semicolon/pipe separated multi-location strings while preserving single entries
  const expanded = locations
    .flatMap((loc) => loc.split(/\s*[;|]\s*/))
    .map((s) => s.trim())
    .filter(Boolean);

  if (expanded.length === 0) {
    return evaluateSingleLocation('', options);
  }

  const results = expanded.map((loc) => evaluateSingleLocation(loc, options));
  const bestMatch = results.find((r) => r.matched);
  if (bestMatch) {
    return {
      ...bestMatch,
      normalizedLocation: Array.from(new Set(results.map((r) => r.normalizedLocation))).join(' | '),
      locationReasons: Array.from(new Set(results.flatMap((r) => r.locationReasons))),
    };
  }

  const unknownOnly = results.every((r) => r.locationClass === 'location_unknown');
  return {
    matched: false,
    locationClass: unknownOnly ? 'location_unknown' : results[0].locationClass,
    normalizedLocation: Array.from(new Set(results.map((r) => r.normalizedLocation))).join(' | '),
    matchedMunicipality: null,
    matchedStation: null,
    locationReasons: [],
    exclusionReasons: Array.from(new Set(results.flatMap((r) => r.exclusionReasons))),
    reviewReasons: Array.from(new Set(results.flatMap((r) => r.reviewReasons))),
  };
}
