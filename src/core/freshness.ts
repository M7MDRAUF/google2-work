import type { DateConfidence, FreshnessDecision } from './types';

export const USER_TIMEZONE = 'America/Los_Angeles';

/**
 * Extracts YYYY-MM-DD in America/Los_Angeles from a UTC ISO timestamp.
 */
export function toPacificDateString(isoUtc: string): string {
  const date = new Date(isoUtc);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid UTC timestamp: ${isoUtc}`);
  }
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: USER_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/**
 * Formats a UTC ISO timestamp for human-readable display in America/Los_Angeles.
 */
export function formatPacificTimestamp(isoUtc: string): string {
  const date = new Date(isoUtc);
  if (Number.isNaN(date.getTime())) {
    return 'Invalid timestamp';
  }
  return new Intl.DateTimeFormat('en-US', {
    timeZone: USER_TIMEZONE,
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  }).format(date);
}

export interface FreshnessInput {
  isBaselineRun: boolean;
  activationStatus: 'pending' | 'in_progress' | 'completed' | 'failed';
  activationStartedAt: string | null;
  activationCompletedAt: string | null;
  sourcePostedAt: string | null;
  dateConfidence: DateConfidence;
  firstSeenAt: string;
}

/**
 * Enforces canonical job freshness & baseline semantics:
 * - Baseline runs always suppress notifications (`baseline_suppressed = true`).
 * - Reliable dates strictly before activation date boundary in America/Los_Angeles are suppressed as historical.
 * - Reliable dates on or after activation date boundary pass freshness.
 * - Absent or low-confidence dates are evaluated strictly via first_seen_at > activation_completed_at.
 */
export function evaluateFreshness(input: FreshnessInput): FreshnessDecision {
  if (input.isBaselineRun) {
    return {
      eligible: false,
      baselineSuppressed: true,
      dateReasons: ['BASELINE_OBSERVED'],
      exclusionReasons: ['BASELINE_SUPPRESSED'],
      effectiveDateConfidence: input.dateConfidence,
    };
  }

  if (
    input.activationStatus !== 'completed' ||
    !input.activationCompletedAt ||
    !input.activationStartedAt
  ) {
    return {
      eligible: false,
      baselineSuppressed: false,
      dateReasons: [],
      exclusionReasons: ['ACTIVATION_NOT_COMPLETED'],
      effectiveDateConfidence: input.dateConfidence,
    };
  }

  const activationDayLA = toPacificDateString(input.activationStartedAt);
  const completedMs = new Date(input.activationCompletedAt).getTime();
  const firstSeenMs = new Date(input.firstSeenAt).getTime();

  const hasReliableDate =
    Boolean(input.sourcePostedAt) &&
    (input.dateConfidence === 'official_exact' || input.dateConfidence === 'official_date_only');

  if (hasReliableDate && input.sourcePostedAt) {
    const parsedPostedMs = new Date(input.sourcePostedAt).getTime();
    if (Number.isNaN(parsedPostedMs)) {
      // Malformed date falls back safely to absent-date semantics rather than inventing a date
      if (firstSeenMs > completedMs) {
        return {
          eligible: true,
          baselineSuppressed: false,
          dateReasons: ['DATE_UNPARSEABLE_FALLBACK_FIRST_SEEN_AFTER_BASELINE'],
          exclusionReasons: [],
          effectiveDateConfidence: 'absent',
        };
      }
      return {
        eligible: false,
        baselineSuppressed: false,
        dateReasons: [],
        exclusionReasons: ['HISTORICAL_FIRST_SEEN_BEFORE_BASELINE'],
        effectiveDateConfidence: 'absent',
      };
    }

    const postedDayLA =
      input.dateConfidence === 'official_date_only' &&
      /^\d{4}-\d{2}-\d{2}$/.test(input.sourcePostedAt.trim())
        ? input.sourcePostedAt.trim()
        : toPacificDateString(input.sourcePostedAt);

    if (postedDayLA < activationDayLA) {
      return {
        eligible: false,
        baselineSuppressed: false,
        dateReasons: [`POSTED_DATE_LA:${postedDayLA}`],
        exclusionReasons: ['HISTORICAL_POSTED_BEFORE_ACTIVATION'],
        effectiveDateConfidence: input.dateConfidence,
      };
    }

    return {
      eligible: true,
      baselineSuppressed: false,
      dateReasons: [`POSTED_ON_OR_AFTER_ACTIVATION:${postedDayLA}`],
      exclusionReasons: [],
      effectiveDateConfidence: input.dateConfidence,
    };
  }

  // Absent or derived_low_confidence date: never treat low-confidence date as authoritative
  if (firstSeenMs > completedMs) {
    return {
      eligible: true,
      baselineSuppressed: false,
      dateReasons: ['DATE_UNAVAILABLE_FIRST_SEEN_AFTER_BASELINE'],
      exclusionReasons: [],
      effectiveDateConfidence:
        input.dateConfidence === 'derived_low_confidence' ? 'derived_low_confidence' : 'absent',
    };
  }

  return {
    eligible: false,
    baselineSuppressed: false,
    dateReasons: [],
    exclusionReasons: ['HISTORICAL_FIRST_SEEN_BEFORE_BASELINE'],
    effectiveDateConfidence: input.dateConfidence,
  };
}
