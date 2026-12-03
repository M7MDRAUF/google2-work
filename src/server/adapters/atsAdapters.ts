import * as cheerio from 'cheerio';
import { z } from 'zod';
import { boundField, redactSensitiveString } from '../../core/security';
import { RawJobListingSchema, type RawJobListing } from '../../core/types';
import { safeFetch } from './httpClient';
import type {
  AdapterDiscoveryResult,
  HealthCheckResult,
  QuarantinedRecord,
  SourceAdapter,
  SourceConfigRow,
} from './types';

function validateListing(
  candidate: unknown,
  sourceId: string,
  listings: RawJobListing[],
  quarantined: QuarantinedRecord[],
): void {
  const parsed = RawJobListingSchema.safeParse(candidate);
  if (parsed.success) {
    listings.push(parsed.data);
  } else {
    quarantined.push({
      sourceId,
      reason: `SCHEMA_MISMATCH:${parsed.error.issues[0]?.path.join('.') || 'root'}`,
      redactedExcerpt: boundField(redactSensitiveString(JSON.stringify(candidate ?? {})), 240),
    });
  }
}

// 1. Official Greenhouse Boards JSON API (v1)
const GreenhouseResponseSchema = z.object({
  jobs: z.array(
    z.object({
      id: z.union([z.number(), z.string()]),
      title: z.string(),
      absolute_url: z.string().url(),
      updated_at: z.string().nullable().optional(),
      first_published: z.string().nullable().optional(),
      location: z.object({ name: z.string().nullable().optional() }).nullable().optional(),
      metadata: z.array(z.unknown()).nullable().optional(),
      content: z.string().nullable().optional(),
    }),
  ),
});

export class GreenhouseAdapter implements SourceAdapter {
  readonly adapterKey = 'greenhouse_api';
  readonly parserVersion = '1.0.0';

  private buildUrl(source: SourceConfigRow): string {
    const slug = source.tenant_slug || 'roblox';
    return `https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(slug)}/jobs?content=false`;
  }

  parse(rawText: string, source: SourceConfigRow) {
    const listings: RawJobListing[] = [];
    const quarantined: QuarantinedRecord[] = [];
    let json: unknown;
    try {
      json = JSON.parse(rawText);
    } catch {
      quarantined.push({
        sourceId: source.id,
        reason: 'MALFORMED_JSON',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    const parsed = GreenhouseResponseSchema.safeParse(json);
    if (!parsed.success) {
      quarantined.push({
        sourceId: source.id,
        reason: 'SCHEMA_MISMATCH',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    for (const item of parsed.data.jobs) {
      const loc = item.location?.name?.trim() || 'Unknown';
      // Note: never substitute updated_at for sourcePostedAt unless first_published exists!
      const sourcePostedAt = item.first_published ?? null;
      validateListing(
        {
          externalJobId: String(item.id),
          url: item.absolute_url,
          applyUrl: item.absolute_url,
          company: source.tenant_slug ? capitalizeSlug(source.tenant_slug) : source.name,
          title: item.title,
          locations: [loc],
          sourcePostedAt,
          sourceUpdatedAt: item.updated_at ?? null,
          dateConfidence: sourcePostedAt ? 'official_exact' : 'absent',
        },
        source.id,
        listings,
        quarantined,
      );
    }
    return { listings, quarantined };
  }

  async discover(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<AdapterDiscoveryResult> {
    const endpoint = source.evidence_url.includes('boards-api.greenhouse.io')
      ? source.evidence_url
      : this.buildUrl(source);
    const res = await safeFetch(endpoint, {
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    if (!res.ok) {
      return {
        listings: [],
        quarantined: [],
        httpStatus: res.status,
        failureClass: res.failureClass,
        retryable: res.retryable,
        errorRedacted: res.errorRedacted,
      };
    }
    const { listings, quarantined } = this.parse(res.bodyText, source);
    const hasSchemaError = listings.length === 0 && quarantined.length > 0;
    return {
      listings,
      quarantined,
      httpStatus: res.status,
      failureClass: hasSchemaError ? 'schema_mismatch' : undefined,
      retryable: false,
    };
  }

  async healthCheck(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<HealthCheckResult> {
    const t0 = Date.now();
    const res = await safeFetch(this.buildUrl(source), {
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    return {
      healthy: res.ok,
      status: res.status,
      latencyMs: Date.now() - t0,
      message: res.ok ? 'Greenhouse JSON API reachable' : (res.errorRedacted ?? 'Unhealthy'),
    };
  }

  getProvenance(source: SourceConfigRow) {
    return {
      sourceId: source.id,
      domain: source.domain,
      accessMethod: source.access_method,
      evidenceUrl: this.buildUrl(source),
    };
  }
}

// 2. Official Lever Postings JSON API (v0)
const LeverResponseSchema = z.array(
  z.object({
    id: z.string(),
    text: z.string(),
    hostedUrl: z.string().url(),
    applyUrl: z.string().url().nullable().optional(),
    createdAt: z.number().nullable().optional(),
    categories: z
      .object({
        location: z.string().nullable().optional(),
        allLocations: z.array(z.string()).nullable().optional(),
        commitment: z.string().nullable().optional(),
      })
      .nullable()
      .optional(),
  }),
);

export class LeverAdapter implements SourceAdapter {
  readonly adapterKey = 'lever_api';
  readonly parserVersion = '1.0.0';

  private buildUrl(source: SourceConfigRow): string {
    const slug = source.tenant_slug || 'plaid';
    return `https://api.lever.co/v0/postings/${encodeURIComponent(slug)}?mode=json`;
  }

  parse(rawText: string, source: SourceConfigRow) {
    const listings: RawJobListing[] = [];
    const quarantined: QuarantinedRecord[] = [];
    let json: unknown;
    try {
      json = JSON.parse(rawText);
    } catch {
      quarantined.push({
        sourceId: source.id,
        reason: 'MALFORMED_JSON',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    const parsed = LeverResponseSchema.safeParse(json);
    if (!parsed.success) {
      quarantined.push({
        sourceId: source.id,
        reason: 'SCHEMA_MISMATCH',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    for (const item of parsed.data) {
      const locs =
        item.categories?.allLocations && item.categories.allLocations.length > 0
          ? item.categories.allLocations
          : [item.categories?.location || 'Unknown'];
      const postedIso =
        typeof item.createdAt === 'number' && Number.isFinite(item.createdAt)
          ? new Date(item.createdAt).toISOString()
          : null;
      validateListing(
        {
          externalJobId: item.id,
          url: item.hostedUrl,
          applyUrl: item.applyUrl ?? item.hostedUrl,
          company: source.tenant_slug ? capitalizeSlug(source.tenant_slug) : source.name,
          title: item.text,
          locations: locs,
          employmentType: item.categories?.commitment,
          sourcePostedAt: postedIso,
          dateConfidence: postedIso ? 'official_exact' : 'absent',
        },
        source.id,
        listings,
        quarantined,
      );
    }
    return { listings, quarantined };
  }

  async discover(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<AdapterDiscoveryResult> {
    if (!source.tenant_slug) {
      return { listings: [], quarantined: [], httpStatus: 200, retryable: false };
    }
    const res = await safeFetch(this.buildUrl(source), {
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    if (!res.ok) {
      return {
        listings: [],
        quarantined: [],
        httpStatus: res.status,
        failureClass: res.failureClass,
        retryable: res.retryable,
        errorRedacted: res.errorRedacted,
      };
    }
    const { listings, quarantined } = this.parse(res.bodyText, source);
    return {
      listings,
      quarantined,
      httpStatus: res.status,
      failureClass: listings.length === 0 && quarantined.length > 0 ? 'schema_mismatch' : undefined,
      retryable: false,
    };
  }

  async healthCheck(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<HealthCheckResult> {
    const t0 = Date.now();
    const res = await safeFetch(this.buildUrl(source), {
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    return {
      healthy: res.ok,
      status: res.status,
      latencyMs: Date.now() - t0,
      message: res.ok ? 'Lever JSON API reachable' : (res.errorRedacted ?? 'Unhealthy'),
    };
  }

  getProvenance(source: SourceConfigRow) {
    return {
      sourceId: source.id,
      domain: source.domain,
      accessMethod: source.access_method,
      evidenceUrl: this.buildUrl(source),
    };
  }
}

// 3. Official Ashby Posting JSON API
const AshbyResponseSchema = z.object({
  jobs: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      location: z.string().nullable().optional(),
      secondaryLocations: z
        .array(z.object({ location: z.string().nullable().optional() }))
        .nullable()
        .optional(),
      jobUrl: z.string().url(),
      applyUrl: z.string().url().nullable().optional(),
      publishedAt: z.string().nullable().optional(),
      employmentType: z.string().nullable().optional(),
    }),
  ),
});

export class AshbyAdapter implements SourceAdapter {
  readonly adapterKey = 'ashby_api';
  readonly parserVersion = '1.0.0';

  private buildUrl(source: SourceConfigRow): string {
    const slug = source.tenant_slug || 'snowflake';
    return `https://api.ashbyhq.com/posting-api/job-board/${encodeURIComponent(slug)}`;
  }

  parse(rawText: string, source: SourceConfigRow) {
    const listings: RawJobListing[] = [];
    const quarantined: QuarantinedRecord[] = [];
    let json: unknown;
    try {
      json = JSON.parse(rawText);
    } catch {
      quarantined.push({
        sourceId: source.id,
        reason: 'MALFORMED_JSON',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    const parsed = AshbyResponseSchema.safeParse(json);
    if (!parsed.success) {
      quarantined.push({
        sourceId: source.id,
        reason: 'SCHEMA_MISMATCH',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    for (const item of parsed.data.jobs) {
      const locs = [
        ...(item.location ? [item.location] : []),
        ...(item.secondaryLocations
          ?.map((s) => s.location)
          .filter((x): x is string => Boolean(x)) ?? []),
      ];
      validateListing(
        {
          externalJobId: item.id,
          url: item.jobUrl,
          applyUrl: item.applyUrl ?? item.jobUrl,
          company: source.tenant_slug ? capitalizeSlug(source.tenant_slug) : source.name,
          title: item.title,
          locations: locs.length > 0 ? locs : ['Unknown'],
          employmentType: item.employmentType,
          sourcePostedAt: item.publishedAt ?? null,
          dateConfidence: item.publishedAt ? 'official_exact' : 'absent',
        },
        source.id,
        listings,
        quarantined,
      );
    }
    return { listings, quarantined };
  }

  async discover(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<AdapterDiscoveryResult> {
    const res = await safeFetch(this.buildUrl(source), {
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    if (!res.ok) {
      return {
        listings: [],
        quarantined: [],
        httpStatus: res.status,
        failureClass: res.failureClass,
        retryable: res.retryable,
        errorRedacted: res.errorRedacted,
      };
    }
    const { listings, quarantined } = this.parse(res.bodyText, source);
    return {
      listings,
      quarantined,
      httpStatus: res.status,
      failureClass: listings.length === 0 && quarantined.length > 0 ? 'schema_mismatch' : undefined,
      retryable: false,
    };
  }

  async healthCheck(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<HealthCheckResult> {
    const t0 = Date.now();
    const res = await safeFetch(this.buildUrl(source), {
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    return {
      healthy: res.ok,
      status: res.status,
      latencyMs: Date.now() - t0,
      message: res.ok ? 'Ashby JSON API reachable' : (res.errorRedacted ?? 'Unhealthy'),
    };
  }

  getProvenance(source: SourceConfigRow) {
    return {
      sourceId: source.id,
      domain: source.domain,
      accessMethod: source.access_method,
      evidenceUrl: this.buildUrl(source),
    };
  }
}

// 4. Official SmartRecruiters Posting JSON API (v1) with pagination
const SmartRecruitersResponseSchema = z.object({
  totalFound: z.number().nullable().optional(),
  offset: z.number().nullable().optional(),
  limit: z.number().nullable().optional(),
  content: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      releasedDate: z.string().nullable().optional(),
      company: z.object({ name: z.string().nullable().optional() }).nullable().optional(),
      location: z
        .object({
          city: z.string().nullable().optional(),
          region: z.string().nullable().optional(),
          country: z.string().nullable().optional(),
          remote: z.boolean().nullable().optional(),
        })
        .nullable()
        .optional(),
      ref: z.string().url().nullable().optional(),
    }),
  ),
});

export class SmartRecruitersAdapter implements SourceAdapter {
  readonly adapterKey = 'smartrecruiters_api';
  readonly parserVersion = '1.0.0';

  private buildUrl(source: SourceConfigRow, offset = 0, limit = 100): string {
    const slug = source.tenant_slug || 'ServiceNow';
    return `https://api.smartrecruiters.com/v1/companies/${encodeURIComponent(slug)}/postings?limit=${limit}&offset=${offset}`;
  }

  parse(rawText: string, source: SourceConfigRow) {
    const listings: RawJobListing[] = [];
    const quarantined: QuarantinedRecord[] = [];
    let json: unknown;
    try {
      json = JSON.parse(rawText);
    } catch {
      quarantined.push({
        sourceId: source.id,
        reason: 'MALFORMED_JSON',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    const parsed = SmartRecruitersResponseSchema.safeParse(json);
    if (!parsed.success) {
      quarantined.push({
        sourceId: source.id,
        reason: 'SCHEMA_MISMATCH',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    const slug = source.tenant_slug || 'ServiceNow';
    for (const item of parsed.data.content) {
      const locParts = [item.location?.city, item.location?.region, item.location?.country].filter(
        Boolean,
      );
      const locStr = item.location?.remote
        ? `Remote (${locParts.join(', ') || 'US'})`
        : locParts.join(', ') || 'Unknown';
      const detailUrl = `https://jobs.smartrecruiters.com/${encodeURIComponent(slug)}/${encodeURIComponent(item.id)}`;
      validateListing(
        {
          externalJobId: item.id,
          url: detailUrl,
          applyUrl: detailUrl,
          company: item.company?.name || capitalizeSlug(slug),
          title: item.name,
          locations: [locStr],
          sourcePostedAt: item.releasedDate ?? null,
          dateConfidence: item.releasedDate ? 'official_exact' : 'absent',
        },
        source.id,
        listings,
        quarantined,
      );
    }
    return { listings, quarantined };
  }

  async discover(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<AdapterDiscoveryResult> {
    if (!source.tenant_slug) {
      return { listings: [], quarantined: [], httpStatus: 200, retryable: false };
    }
    const allListings: RawJobListing[] = [];
    const allQuarantined: QuarantinedRecord[] = [];
    let lastStatus = 200;
    // Bounded pagination up to 3 pages (300 postings) per run
    for (let page = 0; page < 3; page++) {
      const res = await safeFetch(this.buildUrl(source, page * 100, 100), {
        fetchImpl: opts?.fetchImpl,
        allowLocalTestHttp: opts?.allowLocalTestHttp,
      });
      lastStatus = res.status;
      if (!res.ok) {
        return {
          listings: allListings,
          quarantined: allQuarantined,
          httpStatus: res.status,
          failureClass: res.failureClass,
          retryable: res.retryable,
          errorRedacted: res.errorRedacted,
        };
      }
      const { listings, quarantined } = this.parse(res.bodyText, source);
      allListings.push(...listings);
      allQuarantined.push(...quarantined);
      if (listings.length < 100) break;
    }

    return {
      listings: allListings,
      quarantined: allQuarantined,
      httpStatus: lastStatus,
      retryable: false,
    };
  }

  async healthCheck(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<HealthCheckResult> {
    const t0 = Date.now();
    const res = await safeFetch(this.buildUrl(source, 0, 1), {
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    return {
      healthy: res.ok,
      status: res.status,
      latencyMs: Date.now() - t0,
      message: res.ok ? 'SmartRecruiters JSON API reachable' : (res.errorRedacted ?? 'Unhealthy'),
    };
  }

  getProvenance(source: SourceConfigRow) {
    return {
      sourceId: source.id,
      domain: source.domain,
      accessMethod: source.access_method,
      evidenceUrl: this.buildUrl(source),
    };
  }
}

// 5. Workday Public CXS JSON Search Endpoint (SRC-085..090)
const WorkdayCxsResponseSchema = z.object({
  total: z.number().nullable().optional(),
  jobPostings: z.array(
    z.object({
      title: z.string(),
      externalPath: z.string(),
      locationsText: z.string().nullable().optional(),
      postedOn: z.string().nullable().optional(),
      bulletFields: z.array(z.string()).nullable().optional(),
    }),
  ),
});

export class WorkdayCxsAdapter implements SourceAdapter {
  readonly adapterKey = 'workday_cxs';
  readonly parserVersion = '1.0.0';

  private getParts(source: SourceConfigRow) {
    if (!source.tenant_slug || !source.tenant_slug.includes('|')) {
      return null;
    }
    const [tenant, shard, site] = source.tenant_slug.split('|');
    return {
      tenant,
      shard,
      site,
      endpoint: `https://${tenant}.${shard}.myworkdayjobs.com/wday/cxs/${tenant}/${site}/jobs`,
      baseHost: `https://${tenant}.${shard}.myworkdayjobs.com`,
    };
  }

  parse(rawText: string, source: SourceConfigRow) {
    const listings: RawJobListing[] = [];
    const quarantined: QuarantinedRecord[] = [];
    const parts = this.getParts(source);
    if (!parts) return { listings, quarantined };

    let json: unknown;
    try {
      json = JSON.parse(rawText);
    } catch {
      quarantined.push({
        sourceId: source.id,
        reason: 'MALFORMED_JSON',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    const parsed = WorkdayCxsResponseSchema.safeParse(json);
    if (!parsed.success) {
      quarantined.push({
        sourceId: source.id,
        reason: 'SCHEMA_MISMATCH',
        redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
      });
      return { listings, quarantined };
    }

    for (const item of parsed.data.jobPostings) {
      const fullUrl = `${parts.baseHost}/en-US/${parts.site}${item.externalPath}`;
      const reqId =
        item.bulletFields?.[0]?.trim() || item.externalPath.split('_').pop() || item.externalPath;

      // Workday postedOn strings like "Posted Today" / "Posted 3 Days Ago" are low-confidence relative labels -> keep sourcePostedAt null & dateConfidence='absent' unless ISO date
      const isoMatch = /^\d{4}-\d{2}-\d{2}/.test(item.postedOn ?? '')
        ? (item.postedOn ?? null)
        : null;

      validateListing(
        {
          externalJobId: reqId,
          url: fullUrl,
          applyUrl: fullUrl,
          company: capitalizeSlug(parts.tenant),
          title: item.title,
          locations: [item.locationsText?.trim() || 'Unknown'],
          sourcePostedAt: isoMatch,
          dateConfidence: isoMatch ? 'official_date_only' : 'absent',
        },
        source.id,
        listings,
        quarantined,
      );
    }
    return { listings, quarantined };
  }

  async discover(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<AdapterDiscoveryResult> {
    const parts = this.getParts(source);
    if (!parts) {
      return { listings: [], quarantined: [], httpStatus: 200, retryable: false };
    }
    const res = await safeFetch(parts.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        appliedFacets: {},
        limit: 20,
        offset: 0,
        searchText: 'Software Engineer',
      }),
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    if (!res.ok) {
      return {
        listings: [],
        quarantined: [],
        httpStatus: res.status,
        failureClass: res.failureClass,
        retryable: res.retryable,
        errorRedacted: res.errorRedacted,
      };
    }
    const { listings, quarantined } = this.parse(res.bodyText, source);
    return {
      listings,
      quarantined,
      httpStatus: res.status,
      failureClass: listings.length === 0 && quarantined.length > 0 ? 'schema_mismatch' : undefined,
      retryable: false,
    };
  }

  async healthCheck(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<HealthCheckResult> {
    const parts = this.getParts(source);
    if (!parts) {
      return { healthy: false, status: 0, latencyMs: 0, message: 'No tenant slug configured' };
    }
    const t0 = Date.now();
    const res = await safeFetch(parts.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ appliedFacets: {}, limit: 1, offset: 0, searchText: '' }),
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    return {
      healthy: res.ok,
      status: res.status,
      latencyMs: Date.now() - t0,
      message: res.ok ? 'Workday CXS JSON reachable' : (res.errorRedacted ?? 'Unhealthy'),
    };
  }

  getProvenance(source: SourceConfigRow) {
    const parts = this.getParts(source);
    return {
      sourceId: source.id,
      domain: source.domain,
      accessMethod: source.access_method,
      evidenceUrl: parts?.endpoint ?? source.evidence_url,
    };
  }
}

// 6. Structured schema.org/JobPosting JSON-LD Parser for compliant employer pages
export class JsonLdEmployerAdapter implements SourceAdapter {
  readonly adapterKey = 'jsonld_employer';
  readonly parserVersion = '1.0.0';

  parse(rawText: string, source: SourceConfigRow) {
    const listings: RawJobListing[] = [];
    const quarantined: QuarantinedRecord[] = [];
    const $ = cheerio.load(rawText);
    const scripts = $('script[type="application/ld+json"]');
    if (scripts.length === 0) {
      // Distinguish empty legitimate response vs markup drift if page is clearly HTML without JobPosting
      if (rawText.trim().length > 0 && !/<html/i.test(rawText)) {
        quarantined.push({
          sourceId: source.id,
          reason: 'MARKUP_DRIFT_NON_HTML',
          redactedExcerpt: boundField(redactSensitiveString(rawText), 200),
        });
      }
      return { listings, quarantined };
    }

    scripts.each((_, el) => {
      const text = $(el).text().trim();
      if (!text) return;
      try {
        const parsed = JSON.parse(text);
        const items = Array.isArray(parsed) ? parsed : [parsed];
        for (const item of items) {
          if (item && typeof item === 'object' && item['@type'] === 'JobPosting') {
            const locName = item.jobLocation?.address?.addressLocality
              ? `${item.jobLocation.address.addressLocality}, ${item.jobLocation.address.addressRegion ?? ''}`.trim()
              : 'Unknown';
            validateListing(
              {
                externalJobId: String(item.identifier?.value ?? item.url ?? item.title),
                url: item.url || source.evidence_url,
                company: item.hiringOrganization?.name || source.name,
                title: item.title,
                locations: [locName],
                sourcePostedAt: item.datePosted ?? null,
                dateConfidence: item.datePosted ? 'official_date_only' : 'absent',
              },
              source.id,
              listings,
              quarantined,
            );
          }
        }
      } catch {
        quarantined.push({
          sourceId: source.id,
          reason: 'MALFORMED_JSON_LD',
          redactedExcerpt: boundField(redactSensitiveString(text), 200),
        });
      }
    });

    return { listings, quarantined };
  }

  async discover(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<AdapterDiscoveryResult> {
    const res = await safeFetch(source.evidence_url, {
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    if (!res.ok) {
      return {
        listings: [],
        quarantined: [],
        httpStatus: res.status,
        failureClass: res.failureClass,
        retryable: res.retryable,
        errorRedacted: res.errorRedacted,
      };
    }
    const { listings, quarantined } = this.parse(res.bodyText, source);
    return {
      listings,
      quarantined,
      httpStatus: res.status,
      retryable: false,
    };
  }

  async healthCheck(
    source: SourceConfigRow,
    opts?: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean },
  ): Promise<HealthCheckResult> {
    const t0 = Date.now();
    const res = await safeFetch(source.evidence_url, {
      method: 'HEAD',
      fetchImpl: opts?.fetchImpl,
      allowLocalTestHttp: opts?.allowLocalTestHttp,
    });
    return {
      healthy: res.ok,
      status: res.status,
      latencyMs: Date.now() - t0,
      message: res.ok ? 'Structured employer page reachable' : (res.errorRedacted ?? 'Unhealthy'),
    };
  }

  getProvenance(source: SourceConfigRow) {
    return {
      sourceId: source.id,
      domain: source.domain,
      accessMethod: source.access_method,
      evidenceUrl: source.evidence_url,
    };
  }
}

// 7. Manual Registry / Compliance-Disabled Adapter (never circumvents protections)
export class ManualRegistryAdapter implements SourceAdapter {
  readonly adapterKey = 'manual_registry';
  readonly parserVersion = '1.0.0';

  parse(_rawText: string, _source: SourceConfigRow) {
    return { listings: [], quarantined: [] };
  }

  async discover(_source: SourceConfigRow): Promise<AdapterDiscoveryResult> {
    return {
      listings: [],
      quarantined: [],
      httpStatus: 0,
      retryable: false,
    };
  }

  async healthCheck(source: SourceConfigRow): Promise<HealthCheckResult> {
    return {
      healthy: false,
      status: 0,
      latencyMs: 0,
      message: `Compliance posture: ${source.access_method} (${source.robots_posture})`,
    };
  }

  getProvenance(source: SourceConfigRow) {
    return {
      sourceId: source.id,
      domain: source.domain,
      accessMethod: source.access_method,
      evidenceUrl: source.evidence_url,
    };
  }
}

function capitalizeSlug(slug: string): string {
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}
