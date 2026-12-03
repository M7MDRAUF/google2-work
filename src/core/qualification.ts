import { evaluateLocations, type GeographyEvalOptions } from './geography';
import { evaluateFreshness, type FreshnessInput } from './freshness';
import { evaluateTitle } from './titleTaxonomy';
import type { QualificationDecision } from './types';

export const QUALIFICATION_RULE_VERSION = '2026.12.03-v1';

export interface QualificationInput {
  titleRaw: string;
  locations: readonly string[];
  freshness: FreshnessInput;
  urlReachable: boolean;
  geographyOptions?: GeographyEvalOptions;
}

export function evaluateQualification(input: QualificationInput): QualificationDecision {
  const titleRes = evaluateTitle(input.titleRaw);
  const geoRes = evaluateLocations(input.locations, input.geographyOptions);
  const freshRes = evaluateFreshness(input.freshness);

  const exclusionReasons = [
    ...titleRes.exclusionReasons,
    ...geoRes.exclusionReasons,
    ...freshRes.exclusionReasons,
  ];
  const reviewReasons = [...titleRes.reviewReasons, ...geoRes.reviewReasons];

  let quarantined = false;
  if (!input.urlReachable) {
    exclusionReasons.push('CANONICAL_URL_UNREACHABLE_QUARANTINED');
    reviewReasons.push('VERIFY_URL_REACHABILITY');
    quarantined = true;
  }

  if (geoRes.locationClass === 'location_unknown') {
    quarantined = true;
  }

  const eligible =
    titleRes.matched &&
    geoRes.matched &&
    freshRes.eligible &&
    input.urlReachable &&
    exclusionReasons.length === 0;

  const summaryReason = eligible
    ? `${titleRes.titleReasons[0] ?? 'TITLE_MATCH'} | ${geoRes.locationReasons[0] ?? geoRes.locationClass} | ${freshRes.dateReasons[0] ?? 'FRESH'}`
    : (exclusionReasons[0] ?? 'NOT_ELIGIBLE');

  return {
    eligible,
    quarantined,
    ruleVersion: QUALIFICATION_RULE_VERSION,
    titleReasons: titleRes.titleReasons,
    locationReasons: geoRes.locationReasons,
    dateReasons: freshRes.dateReasons,
    exclusionReasons: Array.from(new Set(exclusionReasons)),
    reviewReasons: Array.from(new Set(reviewReasons)),
    summaryReason,
  };
}
