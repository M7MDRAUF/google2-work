export type DashboardTab = 'overview' | 'jobs' | 'sources' | 'policy' | 'deliveries';

export interface OverviewData {
  activation: {
    id: string;
    scope_version: string;
    activation_started_at: string | null;
    activation_completed_at: string | null;
    status: 'pending' | 'in_progress' | 'completed' | 'failed';
    baseline_run_id: string | null;
  };
  scheduler: {
    paused: boolean;
    cronExpression: string;
    timezone: string;
    allowUsRemote: boolean;
    lastScheduledFor: string | null;
    nextScheduledForUtc: string;
    activeLease: {
      holderId: string;
      acquiredAt: string;
      expiresAt: string;
    } | null;
  };
  notificationConfig: {
    liveConfigured: boolean;
    testConfigured: boolean;
    liveDestinationId: string | null;
    testDestinationId: string | null;
    reason?: string;
  };
  counts: {
    totalJobs: number;
    baselineSuppressed: number;
    quarantinedJobs: number;
    eligibleJobs: number;
    totalSources: number;
    enabledSources: number;
    disabledComplianceSources: number;
    deliveredCount: number;
    failedCount: number;
    mandatoryTitles: number;
    corridorStations: number;
  };
  sourceYieldTop: Array<{
    id: string;
    domain: string;
    adapterKey: string;
    tenantSlug: string | null;
    jobCount: number;
  }>;
  locationBreakdown: Array<{
    locationClass: string;
    count: number;
  }>;
  recentRuns: Array<{
    id: string;
    trigger_type: string;
    mode: string;
    scheduled_for: string | null;
    started_at: string;
    completed_at: string | null;
    status: string;
    source_count: number;
    listing_count: number;
    new_count: number;
    notified_count: number;
    error_count: number;
  }>;
  recentEvents: Array<{
    id: string;
    event_type: string;
    severity: string;
    occurred_at: string;
    run_id: string | null;
    metadata_redacted: string;
  }>;
}

export interface JobRow {
  id: string;
  source_id: string;
  source_name: string;
  external_job_id: string;
  canonical_url: string;
  company_raw: string;
  title_raw: string;
  location_raw: string;
  location_class: string;
  source_posted_at: string | null;
  date_confidence: string;
  first_seen_at: string;
  last_seen_at: string;
  first_eligible_at: string | null;
  baseline_suppressed: number;
  active_status: string;
  identity_fingerprint: string;
  prior_related_job_id: string | null;
  qual_eligible: number | null;
  qual_quarantined: number | null;
  title_reasons: string | null;
  location_reasons: string | null;
  date_reasons: string | null;
  exclusion_reasons: string | null;
  review_reasons: string | null;
  delivery_status: string | null;
}

export interface SourceRow {
  id: string;
  name: string;
  domain: string;
  source_type: string;
  access_method: string;
  enabled: number;
  robots_posture: string;
  adapter_key: string;
  tenant_slug: string | null;
  last_validated_at: string | null;
  evidence_url: string;
  job_count: number;
  failure_count: number;
}

export interface DeliveryRow {
  id: string;
  job_id: string;
  title_raw: string;
  company_raw: string;
  canonical_url: string;
  destination_id: string;
  channel: string;
  idempotency_key: string;
  attempted_at: string;
  delivered_at: string | null;
  status: string;
  provider_message_id: string | null;
  failure_code: string | null;
  retry_count: number;
}

export interface GeographyData {
  version: string;
  allowUsRemote: boolean;
  coreCities: string[];
  adjacentMunicipalities: string[];
  stations: Array<{
    line: 'Link 1' | 'Link 2';
    name: string;
    municipality: string;
    imageNote?: string;
  }>;
}

export interface TaxonomyData {
  version: string;
  count: number;
  titles: string[];
}
