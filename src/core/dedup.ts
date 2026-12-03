import { createHash } from 'node:crypto';

const TRACKING_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'fbclid',
  'gclid',
  'dclid',
  'msclkid',
  'mc_cid',
  'mc_eid',
  'ref',
  'referrer',
  'source',
  'src',
  'gh_src',
  'lever-source',
  'lever-origin',
  'sessionid',
  'sid',
  '_ga',
  '_gl',
  'trk',
]);

/**
 * Canonicalizes a job detail/application URL by removing tracking parameters,
 * session identifiers, and fragments while preserving requisition-identifying
 * query parameters (such as gh_jid, jobId, id, rid, postingId).
 */
export function canonicalizeUrl(rawUrl: string): string {
  const parsed = new URL(rawUrl.trim());
  parsed.protocol = parsed.protocol.toLowerCase();
  parsed.hostname = parsed.hostname.toLowerCase();
  parsed.hash = '';

  const kept: Array<[string, string]> = [];
  for (const [k, v] of parsed.searchParams.entries()) {
    const lowerKey = k.toLowerCase();
    if (lowerKey.startsWith('utm_') || TRACKING_PARAMS.has(lowerKey)) {
      continue;
    }
    kept.push([k, v]);
  }
  kept.sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));

  parsed.search = '';
  for (const [k, v] of kept) {
    parsed.searchParams.append(k, v);
  }

  if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
    parsed.pathname = parsed.pathname.slice(0, -1);
  }

  return parsed.toString();
}

export function normalizeCompanyName(rawCompany: string): string {
  return rawCompany
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[.,]/g, ' ')
    .replace(/\b(?:inc|incorporated|llc|corp|corporation|ltd|limited|co|company)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function computeContentHash(parts: {
  titleRaw: string;
  locationRaw: string;
  descriptionSnippet?: string;
  canonicalUrl: string;
}): string {
  const payload = JSON.stringify({
    titleRaw: parts.titleRaw,
    locationRaw: parts.locationRaw,
    descriptionSnippet: parts.descriptionSnippet ?? '',
    canonicalUrl: parts.canonicalUrl,
  });
  return createHash('sha256').update(payload).digest('hex');
}

export function computeIdentityFingerprint(parts: {
  companyNormalized: string;
  titleNormalized: string;
  externalJobId: string;
  canonicalUrl: string;
}): string {
  const stableId = parts.externalJobId.trim().toLowerCase() || parts.canonicalUrl;
  const base = `${parts.companyNormalized}|${parts.titleNormalized}|${stableId}`;
  return createHash('sha256').update(base).digest('hex');
}

export interface ExistingJobIdentity {
  id: string;
  sourceId: string;
  externalJobId: string;
  canonicalUrl: string;
  companyNormalized: string;
  titleNormalized: string;
  sourcePostedAt: string | null;
}

export interface DedupResolution {
  isDuplicate: boolean;
  matchedJobId: string | null;
  priorRelatedJobId: string | null;
  reasonCode:
    | 'NEW_LOGICAL_JOB'
    | 'SAME_SOURCE_EXTERNAL_ID'
    | 'SAME_CANONICAL_URL'
    | 'CROSS_POST_REQUISITION'
    | 'REOPENED_NEW_REQUISITION';
}

export function resolveJobIdentity(
  candidate: {
    sourceId: string;
    externalJobId: string;
    canonicalUrl: string;
    companyNormalized: string;
    titleNormalized: string;
    sourcePostedAt: string | null;
  },
  existing: readonly ExistingJobIdentity[],
): DedupResolution {
  // 1. Exact source + external_job_id
  const sameSourceExt = existing.find(
    (j) =>
      j.sourceId === candidate.sourceId &&
      j.externalJobId.toLowerCase() === candidate.externalJobId.toLowerCase(),
  );
  if (sameSourceExt) {
    return {
      isDuplicate: true,
      matchedJobId: sameSourceExt.id,
      priorRelatedJobId: null,
      reasonCode: 'SAME_SOURCE_EXTERNAL_ID',
    };
  }

  // 2. Exact canonical URL
  const sameUrl = existing.find((j) => j.canonicalUrl === candidate.canonicalUrl);
  if (sameUrl) {
    return {
      isDuplicate: true,
      matchedJobId: sameUrl.id,
      priorRelatedJobId: null,
      reasonCode: 'SAME_CANONICAL_URL',
    };
  }

  // 3. Cross-posting between employer career site and ATS:
  // requires same normalized company AND (same non-empty external requisition ID OR exact same title + exact same official posted date)
  const crossPost = existing.find((j) => {
    if (j.companyNormalized !== candidate.companyNormalized) {
      return false;
    }
    const bothHaveReqId =
      candidate.externalJobId.trim().length >= 3 &&
      j.externalJobId.trim().length >= 3 &&
      j.externalJobId.toLowerCase() === candidate.externalJobId.toLowerCase();
    if (bothHaveReqId) {
      return true;
    }
    const sameTitleAndDate =
      j.titleNormalized === candidate.titleNormalized &&
      Boolean(candidate.sourcePostedAt) &&
      j.sourcePostedAt === candidate.sourcePostedAt;
    return sameTitleAndDate;
  });
  if (crossPost) {
    return {
      isDuplicate: true,
      matchedJobId: crossPost.id,
      priorRelatedJobId: null,
      reasonCode: 'CROSS_POST_REQUISITION',
    };
  }

  // 4. Conservative repost detection: same company + same title with a DIFFERENT external_job_id
  // Treated as a new logical requisition, linked to prior history for auditability.
  const priorReopened = existing.find(
    (j) =>
      j.companyNormalized === candidate.companyNormalized &&
      j.titleNormalized === candidate.titleNormalized &&
      j.externalJobId.toLowerCase() !== candidate.externalJobId.toLowerCase(),
  );
  if (priorReopened) {
    return {
      isDuplicate: false,
      matchedJobId: null,
      priorRelatedJobId: priorReopened.id,
      reasonCode: 'REOPENED_NEW_REQUISITION',
    };
  }

  return {
    isDuplicate: false,
    matchedJobId: null,
    priorRelatedJobId: null,
    reasonCode: 'NEW_LOGICAL_JOB',
  };
}
