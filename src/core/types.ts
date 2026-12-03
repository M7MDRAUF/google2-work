import { z } from 'zod';

export type DateConfidence =
  'official_exact' | 'official_date_only' | 'derived_low_confidence' | 'absent';

export type LocationClass =
  | 'exact_city'
  | 'transit_corridor'
  | 'nearby_municipality'
  | 'hybrid_regional'
  | 'remote_eligible'
  | 'location_unknown'
  | 'out_of_region';

export type RunTriggerType = 'activation_baseline' | 'scheduled' | 'manual';
export type RunMode = 'live' | 'test';

export type AccessMethod =
  | 'official_json_api'
  | 'workday_cxs_json'
  | 'structured_json_ld_sitemap'
  | 'manual_registry_only'
  | 'disabled_compliance';

export type SourceType = 'ats_platform' | 'employer_career_site' | 'specialized_employer';

export const RawJobListingSchema = z.object({
  externalJobId: z.string().min(1).max(256),
  url: z.string().url().max(2048),
  applyUrl: z.string().url().max(2048).optional(),
  company: z.string().min(1).max(256),
  title: z.string().min(1).max(512),
  locations: z.array(z.string().max(512)).min(1),
  employmentType: z.string().max(128).optional(),
  sourcePostedAt: z.string().nullable().optional(),
  sourceUpdatedAt: z.string().nullable().optional(),
  dateConfidence: z
    .enum(['official_exact', 'official_date_only', 'derived_low_confidence', 'absent'])
    .default('absent'),
  descriptionSnippet: z.string().max(4000).optional(),
  rawPayload: z.unknown().optional(),
});

export type RawJobListing = z.infer<typeof RawJobListingSchema>;

export interface TitleMatchResult {
  matched: boolean;
  excluded: boolean;
  reviewNeeded: boolean;
  normalizedTitle: string;
  matchedSeed: string | null;
  titleReasons: string[];
  exclusionReasons: string[];
  reviewReasons: string[];
}

export interface GeographyMatchResult {
  matched: boolean;
  locationClass: LocationClass;
  normalizedLocation: string;
  matchedMunicipality: string | null;
  matchedStation: string | null;
  locationReasons: string[];
  exclusionReasons: string[];
  reviewReasons: string[];
}

export interface FreshnessDecision {
  eligible: boolean;
  baselineSuppressed: boolean;
  dateReasons: string[];
  exclusionReasons: string[];
  effectiveDateConfidence: DateConfidence;
}

export interface QualificationDecision {
  eligible: boolean;
  quarantined: boolean;
  ruleVersion: string;
  titleReasons: string[];
  locationReasons: string[];
  dateReasons: string[];
  exclusionReasons: string[];
  reviewReasons: string[];
  summaryReason: string;
}

export interface RateLimitPolicy {
  requestsPerMinute: number;
  maxConcurrency: number;
  minDelayMs: number;
}

export interface SourceSeedEntry {
  srcId: string;
  name: string;
  domain: string;
  sourceType: SourceType;
  accessMethod: AccessMethod;
  enabled: boolean;
  rateLimitPolicy: RateLimitPolicy;
  robotsReviewedAt: string;
  termsReviewedAt: string;
  robotsPosture: string;
  parserOwner: string;
  parserVersion: string;
  evidenceUrl: string;
  adapterKey: string;
  tenantSlug?: string;
  boardConfig?: Record<string, string>;
}

export interface NotificationPayload {
  jobId: string;
  title: string;
  company: string;
  location: string;
  postingDateDisplay: string;
  firstSeenDisplay: string;
  sourceName: string;
  canonicalUrl: string;
  qualificationReason: string;
  idempotencyKey: string;
}
