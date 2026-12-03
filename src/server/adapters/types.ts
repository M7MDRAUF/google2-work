import type { RawJobListing } from '../../core/types';
import type { FetchFailureClass } from './httpClient';

export interface SourceConfigRow {
  id: string;
  name: string;
  domain: string;
  source_type: string;
  access_method: string;
  enabled: number;
  rate_limit_policy: string;
  robots_posture: string;
  parser_version: string;
  adapter_key: string;
  tenant_slug: string | null;
  evidence_url: string;
}

export interface QuarantinedRecord {
  sourceId: string;
  reason: string;
  redactedExcerpt: string;
}

export interface AdapterDiscoveryResult {
  listings: RawJobListing[];
  quarantined: QuarantinedRecord[];
  httpStatus: number;
  failureClass?: FetchFailureClass | 'invalid_payload' | 'schema_mismatch' | 'markup_drift';
  retryable: boolean;
  errorRedacted?: string;
}

export interface HealthCheckResult {
  healthy: boolean;
  status: number;
  latencyMs: number;
  message: string;
}

export interface SourceAdapter {
  readonly adapterKey: string;
  readonly parserVersion: string;
  discover(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<AdapterDiscoveryResult>;
  parse(
    rawText: string,
    source: SourceConfigRow,
  ): {
    listings: RawJobListing[];
    quarantined: QuarantinedRecord[];
  };
  healthCheck(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<HealthCheckResult>;
  getProvenance(source: SourceConfigRow): {
    sourceId: string;
    domain: string;
    accessMethod: string;
    evidenceUrl: string;
  };
}
