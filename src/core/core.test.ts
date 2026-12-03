import test from 'node:test';
import assert from 'node:assert/strict';
import { MANDATORY_TITLE_SEEDS, evaluateTitle, normalizeTitleText } from './titleTaxonomy';
import { TRANSIT_STATION_ANCHORS, evaluateLocations } from './geography';
import { MANDATORY_SOURCE_SEEDS, importSourceCorpus } from './sourceRegistry';
import {
  canonicalizeUrl,
  computeIdentityFingerprint,
  normalizeCompanyName,
  resolveJobIdentity,
} from './dedup';
import { evaluateFreshness, formatPacificTimestamp, toPacificDateString } from './freshness';
import { evaluateQualification } from './qualification';
import { getNextCronRun, parseCronExpression } from './cron';
import {
  boundField,
  escapeHtml,
  redactSensitiveString,
  sanitizeExternalHref,
  validateOutboundUrl,
} from './security';

// 1. Title Matching Tests (all 86 seeds + edge cases)
test('all 86 mandatory title seeds match title taxonomy cleanly', () => {
  assert.equal(MANDATORY_TITLE_SEEDS.length, 86);
  for (const seed of MANDATORY_TITLE_SEEDS) {
    const res = evaluateTitle(seed);
    assert.equal(res.matched, true, `Expected seed to match: "${seed}" -> ${JSON.stringify(res)}`);
    assert.equal(res.excluded, false);
  }
});

test('title matching handles Unicode dashes, punctuation, abbreviations, and exclusions', () => {
  assert.equal(evaluateTitle('Software Engineer – New Grad').matched, true); // en dash
  assert.equal(evaluateTitle('Software Engineer | New Grad (BS/MS)').matched, true);
  assert.equal(evaluateTitle('SDE-1').matched, true);
  assert.equal(evaluateTitle('SWE I').matched, true);
  assert.equal(evaluateTitle('Associate Member of Technical Staff').matched, true);
  assert.equal(evaluateTitle('Jr. Full Stack Engineer').matched, true);
  assert.equal(evaluateTitle('New Grad Software Engineer, Backend').matched, true);

  // Req ID with Roman numeral must NOT falsely exclude Level I
  const withReqId = evaluateTitle('Software Engineer I (Req #2026-II)');
  assert.equal(withReqId.matched, true);

  // Level II+ and senior roles must be excluded
  assert.equal(evaluateTitle('Software Engineer II').matched, false);
  assert.equal(evaluateTitle('Senior Software Engineer').matched, false);
  assert.equal(evaluateTitle('Staff Software Engineer').matched, false);
  assert.equal(evaluateTitle('Software Engineer Intern').matched, false);

  // Non-software Engineer I must be excluded
  assert.equal(evaluateTitle('Civil Engineer I').matched, false);
  assert.equal(evaluateTitle('Mechanical Engineer I').matched, false);

  // Case and whitespace normalization
  assert.equal(
    normalizeTitleText('  Software   Engineer  —  New   Grad '),
    'software engineer - new grad'.replace(' - ', ' '),
  );
});

// 2. Geography Tests
test('geography imports all 24 Link 1 and 10 Link 2 station anchors', () => {
  const link1 = TRANSIT_STATION_ANCHORS.filter((s) => s.line === 'Link 1');
  const link2 = TRANSIT_STATION_ANCHORS.filter((s) => s.line === 'Link 2');
  assert.equal(link1.length, 24);
  assert.equal(link2.length, 10);
});

test('geography matches corridor cities, stations, adjacent municipalities, and blocks DC false positives', () => {
  assert.equal(evaluateLocations(['Seattle, WA']).locationClass, 'exact_city');
  assert.equal(evaluateLocations(['Bellevue, WA']).matched, true);
  assert.equal(evaluateLocations(['Redmond, WA']).matched, true);
  assert.equal(evaluateLocations(['Lynnwood, WA']).matched, true);
  assert.equal(evaluateLocations(['Shoreline N / 185th']).locationClass, 'transit_corridor');
  assert.equal(evaluateLocations(['SeaTac, WA']).matched, true);
  assert.equal(evaluateLocations(['Sea-Tac Airport, WA']).matched, true);
  assert.equal(evaluateLocations(['Tukwila, WA']).matched, true);
  assert.equal(evaluateLocations(['Federal Way, WA']).matched, true);
  assert.equal(evaluateLocations(['Kirkland, WA']).locationClass, 'nearby_municipality');
  assert.equal(
    evaluateLocations(['Hybrid - Greater Seattle, WA']).locationClass,
    'hybrid_regional',
  );

  // Washington DC must fail
  const dc = evaluateLocations(['Washington, DC']);
  assert.equal(dc.matched, false);
  assert.ok(dc.exclusionReasons.includes('WASHINGTON_DC_FALSE_POSITIVE'));

  // Spokane WA must NOT silently pass as Seattle corridor
  const spokane = evaluateLocations(['Spokane, WA']);
  assert.equal(spokane.matched, false);

  // Remote US is disabled unless explicitly enabled
  assert.equal(evaluateLocations(['Remote - US'], { allowUsRemote: false }).matched, false);
  assert.equal(evaluateLocations(['Remote - US'], { allowUsRemote: true }).matched, true);

  // Unknown location is quarantined
  const unknown = evaluateLocations(['Unknown']);
  assert.equal(unknown.matched, false);
  assert.equal(unknown.locationClass, 'location_unknown');

  // Multi-location consolidates to one match
  const multi = evaluateLocations(['Austin, TX; Seattle, WA; New York, NY']);
  assert.equal(multi.matched, true);
  assert.equal(multi.matchedMunicipality, 'Seattle');
});

// 3. Source Registry Tests
test('source registry imports all 102 domains and validates malformed corpus lines', () => {
  assert.equal(MANDATORY_SOURCE_SEEDS.length, 102);
  const report = importSourceCorpus([
    'boards-api.greenhouse.io',
    'https://boards-api.greenhouse.io/v1/boards/roblox/jobs',
    'not a domain!!',
    'zillow.wd5.myworkdayjobs.com',
  ]);
  assert.deepEqual(report.accepted, ['boards-api.greenhouse.io', 'zillow.wd5.myworkdayjobs.com']);
  assert.deepEqual(report.duplicatesRemoved, ['boards-api.greenhouse.io']);
  assert.equal(report.rejectedMalformed.length, 1);
});

// 4. Freshness & Baseline Tests (including Pacific boundary & DST)
test('freshness enforces baseline suppression, Pacific date boundary, and absent-date semantics', () => {
  const activationStartedAt = '2026-12-03T18:00:00Z'; // 2026-12-03 10:00 PST
  const activationCompletedAt = '2026-12-03T18:05:00Z';

  // Baseline suppresses notifications
  const baseline = evaluateFreshness({
    isBaselineRun: true,
    activationStatus: 'in_progress',
    activationStartedAt,
    activationCompletedAt: null,
    sourcePostedAt: '2026-12-03T17:00:00Z',
    dateConfidence: 'official_exact',
    firstSeenAt: '2026-12-03T18:01:00Z',
  });
  assert.equal(baseline.eligible, false);
  assert.equal(baseline.baselineSuppressed, true);

  // Historical posted date before activation day in America/Los_Angeles (2026-12-02 23:00 PST = 2026-12-03T07:00Z!)
  const lateUtcStillYesterdayLA = evaluateFreshness({
    isBaselineRun: false,
    activationStatus: 'completed',
    activationStartedAt,
    activationCompletedAt,
    sourcePostedAt: '2026-12-03T07:00:00Z', // 11 PM Dec 2 PST!
    dateConfidence: 'official_exact',
    firstSeenAt: '2026-12-03T20:00:00Z',
  });
  assert.equal(lateUtcStillYesterdayLA.eligible, false);
  assert.ok(
    lateUtcStillYesterdayLA.exclusionReasons.includes('HISTORICAL_POSTED_BEFORE_ACTIVATION'),
  );

  // Missing date discovered strictly after baseline completion IS eligible
  const absentPostBaseline = evaluateFreshness({
    isBaselineRun: false,
    activationStatus: 'completed',
    activationStartedAt,
    activationCompletedAt,
    sourcePostedAt: null,
    dateConfidence: 'absent',
    firstSeenAt: '2026-12-03T20:00:00Z',
  });
  assert.equal(absentPostBaseline.eligible, true);

  // Incomplete/rolled back activation suppresses everything
  const incomplete = evaluateFreshness({
    isBaselineRun: false,
    activationStatus: 'failed',
    activationStartedAt,
    activationCompletedAt: null,
    sourcePostedAt: null,
    dateConfidence: 'absent',
    firstSeenAt: '2026-12-03T20:00:00Z',
  });
  assert.equal(incomplete.eligible, false);
  assert.equal(toPacificDateString('2026-12-03T07:00:00Z'), '2026-12-02');
  assert.ok(formatPacificTimestamp('2026-12-03T18:00:00Z').includes('Dec'));
});

// 5. Deduplication Tests
test('dedup canonicalizes tracking params, resolves cross-posts, and links reopened requisitions', () => {
  const urlA = canonicalizeUrl(
    'https://boards.greenhouse.io/stripe/jobs/12345/?utm_source=linkedin&gh_jid=12345#apply',
  );
  const urlB = canonicalizeUrl(
    'https://boards.greenhouse.io/stripe/jobs/12345?gh_jid=12345&fbclid=xyz',
  );
  assert.equal(urlA, urlB);

  const fp1 = computeIdentityFingerprint({
    companyNormalized: normalizeCompanyName('Stripe, Inc.'),
    titleNormalized: normalizeTitleText('Software Engineer - New Grad'),
    externalJobId: '12345',
    canonicalUrl: urlA,
  });
  assert.equal(fp1.length, 64);

  const existing = [
    {
      id: 'job-1',
      sourceId: 'SRC-045',
      externalJobId: 'REQ-100',
      canonicalUrl: urlA,
      companyNormalized: 'stripe',
      titleNormalized: 'software engineer new grad',
      sourcePostedAt: '2026-12-03T18:30:00Z',
    },
  ];

  // Cross-post from another source with same req ID
  const cross = resolveJobIdentity(
    {
      sourceId: 'SRC-002',
      externalJobId: 'REQ-100',
      canonicalUrl: 'https://boards-api.greenhouse.io/v1/boards/stripe/jobs/12345',
      companyNormalized: 'stripe',
      titleNormalized: 'software engineer new grad',
      sourcePostedAt: '2026-12-03T18:30:00Z',
    },
    existing,
  );
  assert.equal(cross.isDuplicate, true);
  assert.equal(cross.reasonCode, 'CROSS_POST_REQUISITION');

  // Reopened with new req ID is linked but NOT silently dropped
  const reopened = resolveJobIdentity(
    {
      sourceId: 'SRC-045',
      externalJobId: 'REQ-200',
      canonicalUrl: 'https://boards.greenhouse.io/stripe/jobs/99999',
      companyNormalized: 'stripe',
      titleNormalized: 'software engineer new grad',
      sourcePostedAt: '2026-12-03T20:00:00Z',
    },
    existing,
  );
  assert.equal(reopened.isDuplicate, false);
  assert.equal(reopened.priorRelatedJobId, 'job-1');
  assert.equal(reopened.reasonCode, 'REOPENED_NEW_REQUISITION');
});

// 6. Qualification, Cron & Security Tests
test('qualification quarantines unreachable URLs and evaluates valid postings', () => {
  const unreachable = evaluateQualification({
    titleRaw: 'Software Engineer - New Grad',
    locations: ['Seattle, WA'],
    freshness: {
      isBaselineRun: false,
      activationStatus: 'completed',
      activationStartedAt: '2026-12-03T18:00:00Z',
      activationCompletedAt: '2026-12-03T18:05:00Z',
      sourcePostedAt: null,
      dateConfidence: 'absent',
      firstSeenAt: '2026-12-03T20:00:00Z',
    },
    urlReachable: false,
  });
  assert.equal(unreachable.eligible, false);
  assert.equal(unreachable.quarantined, true);

  const valid = evaluateQualification({
    titleRaw: 'Software Engineer - New Grad',
    locations: ['Bellevue, WA'],
    freshness: {
      isBaselineRun: false,
      activationStatus: 'completed',
      activationStartedAt: '2026-12-03T18:00:00Z',
      activationCompletedAt: '2026-12-03T18:05:00Z',
      sourcePostedAt: null,
      dateConfidence: 'absent',
      firstSeenAt: '2026-12-03T20:00:00Z',
    },
    urlReachable: true,
  });
  assert.equal(valid.eligible, true);
  assert.equal(valid.quarantined, false);
});

test('cron parser validates 0 */2 * * * and computes next run across DST', () => {
  const parsed = parseCronExpression('0 */2 * * *');
  assert.deepEqual(parsed.hour, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22]);
  assert.throws(() => parseCronExpression('0 */2 *'));

  // 2026-03-08 01:30 PST -> next 2-hour slot is 04:00 PDT (spring forward skips 02:00)
  const beforeDst = new Date('2026-03-08T09:30:00Z'); // 01:30 PST
  const nextDst = getNextCronRun('0 */2 * * *', beforeDst, 'America/Los_Angeles');
  assert.equal(nextDst.toISOString(), '2026-03-08T11:00:00.000Z'); // 04:00 PDT = 11:00 UTC
});

test('security helpers block SSRF, redact tokens, escape HTML, and bound fields', () => {
  assert.equal(validateOutboundUrl('http://169.254.169.254/latest/meta-data').valid, false);
  assert.equal(validateOutboundUrl('https://10.0.0.1/hook').valid, false);
  assert.equal(validateOutboundUrl('https://127.0.0.1:8080/hook').valid, false);
  assert.equal(
    validateOutboundUrl('http://127.0.0.1:8080/hook', { allowLocalTestHttp: true }).valid,
    true,
  );
  assert.equal(validateOutboundUrl('https://hooks.example.com/notify').valid, true);

  const redacted = redactSensitiveString(
    'Authorization: Bearer supersecret123 https://hooks.example.com/webhook/abc?token=xyz',
  );
  assert.equal(redacted.includes('supersecret123'), false);
  assert.equal(redacted.includes('xyz'), false);

  assert.equal(escapeHtml('<script>alert(1)</script>'), '&lt;script&gt;alert(1)&lt;/script&gt;');
  assert.equal(boundField('abcdefghij', 6), 'abc...');

  assert.equal(
    sanitizeExternalHref('https://boards.greenhouse.io/roblox/jobs/101'),
    'https://boards.greenhouse.io/roblox/jobs/101',
  );
  assert.equal(sanitizeExternalHref('javascript:alert(1)'), undefined);
  assert.equal(sanitizeExternalHref('data:text/html,<script>alert(1)</script>'), undefined);
  assert.equal(sanitizeExternalHref('not-a-valid-url'), undefined);
});
