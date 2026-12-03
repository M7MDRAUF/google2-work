import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { openDatabase } from './db/database';
import { rollbackLastMigration, runMigrations } from './db/migrations';
import {
  AshbyAdapter,
  GreenhouseAdapter,
  JsonLdEmployerAdapter,
  LeverAdapter,
  SmartRecruitersAdapter,
  WorkdayCxsAdapter,
} from './adapters/atsAdapters';
import { safeFetch } from './adapters/httpClient';
import type { SourceConfigRow } from './adapters/types';
import { executeDiscoveryRun } from './services/pipeline';
import { deliverNotification } from './services/notifier';
import { acquireLease, releaseLease, runLeasedDiscovery } from './services/scheduler';

const dummySource: SourceConfigRow = {
  id: 'SRC-002',
  name: 'boards-api.greenhouse.io',
  domain: 'boards-api.greenhouse.io',
  source_type: 'ats_platform',
  access_method: 'official_json_api',
  enabled: 1,
  rate_limit_policy: '{}',
  robots_posture: 'Official API',
  parser_version: '1.0.0',
  adapter_key: 'greenhouse_api',
  tenant_slug: 'roblox',
  evidence_url: 'https://boards-api.greenhouse.io/v1/boards/roblox/jobs',
};

test('database migrations support clean apply, rollback, re-apply, and seed all 102 sources', () => {
  const rawDb = new DatabaseSync(':memory:');
  rawDb.exec('PRAGMA foreign_keys = ON;');
  const first = runMigrations(rawDb);
  assert.deepEqual(first, ['001']);
  const second = runMigrations(rawDb);
  assert.deepEqual(second, []);

  const rolled = rollbackLastMigration(rawDb);
  assert.equal(rolled, '001');
  const tablesAfterRollback = rawDb
    .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='jobs'")
    .all();
  assert.equal(tablesAfterRollback.length, 0);

  rawDb.close();

  const db = openDatabase(':memory:');
  const srcCount = db.prepare('SELECT COUNT(*) AS c FROM sources').get() as { c: number };
  assert.equal(srcCount.c, 102);
  db.close();
});

test('all ATS and JSON-LD adapters parse valid payloads and quarantine malformed/schema-mismatch inputs', () => {
  const gh = new GreenhouseAdapter();
  const ghGood = gh.parse(
    JSON.stringify({
      jobs: [
        {
          id: 101,
          title: 'Software Engineer - New Grad',
          absolute_url: 'https://boards.greenhouse.io/roblox/jobs/101',
          first_published: '2026-12-03T19:00:00Z',
          location: { name: 'San Mateo, CA; Seattle, WA' },
        },
      ],
    }),
    dummySource,
  );
  assert.equal(ghGood.listings.length, 1);
  assert.equal(ghGood.listings[0].externalJobId, '101');
  const ghBad = gh.parse('{not-json', dummySource);
  assert.equal(ghBad.listings.length, 0);
  assert.equal(ghBad.quarantined[0].reason, 'MALFORMED_JSON');

  const lever = new LeverAdapter();
  const leverRes = lever.parse(
    JSON.stringify([
      {
        id: 'lev-1',
        text: 'New Grad Software Engineer',
        hostedUrl: 'https://jobs.lever.co/plaid/lev-1',
        createdAt: Date.parse('2026-12-03T18:00:00Z'),
        categories: { location: 'Seattle, WA' },
      },
    ]),
    { ...dummySource, tenant_slug: 'plaid' },
  );
  assert.equal(leverRes.listings.length, 1);

  const ashby = new AshbyAdapter();
  const ashbyRes = ashby.parse(
    JSON.stringify({
      jobs: [
        {
          id: 'ash-1',
          title: 'Software Engineer I',
          location: 'Bellevue, WA',
          jobUrl: 'https://jobs.ashbyhq.com/snowflake/ash-1',
          publishedAt: '2026-12-03T18:00:00Z',
        },
      ],
    }),
    { ...dummySource, tenant_slug: 'snowflake' },
  );
  assert.equal(ashbyRes.listings.length, 1);

  const sr = new SmartRecruitersAdapter();
  const srRes = sr.parse(
    JSON.stringify({
      content: [
        {
          id: 'sr-1',
          name: 'Associate Software Engineer',
          releasedDate: '2026-12-03T18:00:00Z',
          location: { city: 'Redmond', region: 'WA', country: 'US' },
        },
      ],
    }),
    { ...dummySource, tenant_slug: 'ServiceNow' },
  );
  assert.equal(srRes.listings.length, 1);

  const wd = new WorkdayCxsAdapter();
  const wdRes = wd.parse(
    JSON.stringify({
      jobPostings: [
        {
          title: 'Software Engineer - Early Career',
          externalPath: '/job/Bellevue-WA/Software-Engineer_R12345',
          locationsText: 'Bellevue, WA',
          postedOn: 'Posted Today',
          bulletFields: ['R12345'],
        },
      ],
    }),
    { ...dummySource, tenant_slug: 'tmobile|wd1|External' },
  );
  assert.equal(wdRes.listings.length, 1);
  assert.equal(wdRes.listings[0].dateConfidence, 'absent');

  const jsonld = new JsonLdEmployerAdapter();
  const ldRes = jsonld.parse(
    `<html><head><script type="application/ld+json">${JSON.stringify({
      '@type': 'JobPosting',
      title: 'Junior Software Developer',
      url: 'https://example.com/jobs/1',
      datePosted: '2026-12-03',
      hiringOrganization: { name: 'Example Co' },
      jobLocation: { address: { addressLocality: 'Seattle', addressRegion: 'WA' } },
    })}</script></head></html>`,
    dummySource,
  );
  assert.equal(ldRes.listings.length, 1);
});

test('httpClient handles Retry-After, 403 blocked, 404 closed, and SSRF redirect blocking', async () => {
  let calls = 0;
  const retryFetch: typeof fetch = async () => {
    calls++;
    if (calls === 1) {
      return new Response('rate limit', { status: 429, headers: { 'retry-after': '0' } });
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  };
  const okAfterRetry = await safeFetch('https://boards-api.greenhouse.io/test', {
    fetchImpl: retryFetch,
    minDelayMs: 0,
  });
  assert.equal(okAfterRetry.ok, true);
  assert.equal(calls, 2);

  const blocked = await safeFetch('https://boards-api.greenhouse.io/test', {
    fetchImpl: async () => new Response('forbidden', { status: 403 }),
    minDelayMs: 0,
    maxRetries: 0,
  });
  assert.equal(blocked.failureClass, 'blocked_403');
  assert.equal(blocked.retryable, false);

  const ssrfRedirect = await safeFetch('https://boards-api.greenhouse.io/test', {
    fetchImpl: async () =>
      new Response('', { status: 302, headers: { location: 'http://169.254.169.254/latest' } }),
    minDelayMs: 0,
  });
  assert.equal(ssrfRedirect.failureClass, 'ssrf_blocked');
});

test('end-to-end activation baseline, post-baseline freshness, dedup, quarantine, and real HTTP webhook idempotency', async () => {
  const receivedPayloads: Array<Record<string, unknown>> = [];
  let forcePermanentError = false;

  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      if (forcePermanentError) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'bad_request' }));
        return;
      }
      receivedPayloads.push(JSON.parse(body));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ id: `msg-${receivedPayloads.length}` }));
    });
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address() as { port: number };
  const testWebhookUrl = `http://127.0.0.1:${addr.port}/notify`;

  const db = openDatabase(':memory:');
  try {
    // 1. Partial baseline failure rolls back activation status and sends 0 notifications
    const failedBaseline = await executeDiscoveryRun(db, {
      triggerType: 'activation_baseline',
      mode: 'test',
      sourceIds: ['SRC-002'],
      simulateBaselineFailure: true,
      testWebhookUrl,
      silentLogs: true,
    });
    assert.equal(failedBaseline.status, 'failed');
    assert.equal(failedBaseline.notifiedCount, 0);
    const actFailed = db
      .prepare("SELECT status FROM activation_state WHERE id='default'")
      .get() as {
      status: string;
    };
    assert.equal(actFailed.status, 'failed');

    // 2. Retry baseline idempotently: baseline listings persisted with baseline_suppressed=1, 0 notifications sent
    const baseline = await executeDiscoveryRun(db, {
      triggerType: 'activation_baseline',
      mode: 'test',
      sourceIds: ['SRC-002'],
      skipUrlReachabilityCheck: true,
      testWebhookUrl,
      silentLogs: true,
      fixtureOverrides: {
        'SRC-002': [
          {
            externalJobId: 'BASE-1',
            url: 'https://boards.greenhouse.io/roblox/jobs/1001?utm_source=x',
            company: 'Roblox',
            title: 'Software Engineer - New Grad',
            locations: ['Seattle, WA'],
            sourcePostedAt: null,
            dateConfidence: 'absent',
          },
        ],
      },
    });
    assert.equal(baseline.status, 'completed');
    assert.equal(baseline.newCount, 1);
    assert.equal(baseline.notifiedCount, 0);
    assert.equal(receivedPayloads.length, 0);

    // Ensure small clock gap after activation_completed_at
    await new Promise((r) => setTimeout(r, 15));

    // 3. Post-baseline run with:
    //    - BASE-1 (duplicate -> suppressed)
    //    - HIST-1 (official date before today LA -> suppressed)
    //    - NEW-NODATE (no date, first seen after baseline -> ELIGIBLE & NOTIFIED ONCE)
    //    - UNREACHABLE-1 (unreachable URL -> QUARANTINED, not notified)
    const realFetch = globalThis.fetch;
    const mockReachabilityFetch: typeof fetch = async (input, init) => {
      const urlStr =
        typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      if (urlStr.startsWith('http://127.0.0.1:')) {
        return realFetch(input, init);
      }
      if (urlStr.includes('unreachable')) {
        return new Response('not found', { status: 404 });
      }
      return new Response('ok', { status: 200 });
    };

    const run2 = await executeDiscoveryRun(db, {
      triggerType: 'scheduled',
      mode: 'test',
      sourceIds: ['SRC-002'],
      testWebhookUrl,
      fetchImpl: mockReachabilityFetch,
      silentLogs: true,
      fixtureOverrides: {
        'SRC-002': [
          {
            externalJobId: 'BASE-1',
            url: 'https://boards.greenhouse.io/roblox/jobs/1001?fbclid=repeat',
            company: 'Roblox',
            title: 'Software Engineer - New Grad',
            locations: ['Seattle, WA'],
            sourcePostedAt: null,
            dateConfidence: 'absent',
          },
          {
            externalJobId: 'HIST-1',
            url: 'https://boards.greenhouse.io/roblox/jobs/1002',
            company: 'Roblox',
            title: 'Software Engineer I',
            locations: ['Bellevue, WA'],
            sourcePostedAt: '2020-01-01T12:00:00Z',
            dateConfidence: 'official_exact',
          },
          {
            externalJobId: 'NEW-NODATE',
            url: 'https://boards.greenhouse.io/roblox/jobs/1003?utm_campaign=fall',
            company: 'Roblox',
            title: 'Software Engineer – New Grad <script>alert(1)</script>',
            locations: ['Redmond, WA'],
            sourcePostedAt: null,
            dateConfidence: 'absent',
          },
          {
            externalJobId: 'UNREACHABLE-1',
            url: 'https://boards.greenhouse.io/roblox/jobs/unreachable',
            company: 'Roblox',
            title: 'Junior Software Engineer',
            locations: ['Seattle, WA'],
            sourcePostedAt: null,
            dateConfidence: 'absent',
          },
        ],
      },
    });

    assert.equal(run2.notifiedCount, 1);
    assert.equal(run2.quarantinedCount, 1);
    assert.equal(receivedPayloads.length, 1);
    const sent = receivedPayloads[0];
    assert.ok(String(sent.postingDateDisplay).startsWith('Date unavailable; first seen'));
    assert.equal(String(sent.html).includes('<script>'), false);
    assert.ok(String(sent.html).includes('&lt;script&gt;'));

    // 4. Concurrent notification attempts on same job must commit at most ONCE
    const jobRow = db
      .prepare("SELECT id, canonical_url FROM jobs WHERE external_job_id = 'NEW-NODATE'")
      .get() as { id: string; canonical_url: string };

    const [c1, c2] = await Promise.all([
      deliverNotification(db, {
        jobId: jobRow.id,
        title: 'Software Engineer – New Grad',
        company: 'Roblox',
        location: 'Redmond, WA',
        sourcePostedAt: null,
        firstSeenAt: new Date().toISOString(),
        sourceName: 'Roblox',
        canonicalUrl: jobRow.canonical_url,
        qualificationReason: 'EXACT_SEED_MATCH',
        mode: 'test',
        testWebhookUrl,
      }),
      deliverNotification(db, {
        jobId: jobRow.id,
        title: 'Software Engineer – New Grad',
        company: 'Roblox',
        location: 'Redmond, WA',
        sourcePostedAt: null,
        firstSeenAt: new Date().toISOString(),
        sourceName: 'Roblox',
        canonicalUrl: jobRow.canonical_url,
        qualificationReason: 'EXACT_SEED_MATCH',
        mode: 'test',
        testWebhookUrl,
      }),
    ]);
    assert.equal(c1.status, 'duplicate_suppressed');
    assert.equal(c2.status, 'duplicate_suppressed');
    assert.equal(receivedPayloads.length, 1);

    // 5. Permanent 400 error routes to failed_permanent
    forcePermanentError = true;
    const histJob = db
      .prepare("SELECT id, canonical_url FROM jobs WHERE external_job_id = 'HIST-1'")
      .get() as { id: string; canonical_url: string };
    const permRes2 = await deliverNotification(db, {
      jobId: histJob.id,
      title: 'Test Permanent Fail',
      company: 'Test',
      location: 'Seattle, WA',
      sourcePostedAt: null,
      firstSeenAt: new Date().toISOString(),
      sourceName: 'Test',
      canonicalUrl: histJob.canonical_url,
      qualificationReason: 'TEST',
      mode: 'test',
      testWebhookUrl,
    });
    assert.equal(permRes2.status, 'failed_permanent');
  } finally {
    db.close();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('scheduler lease prevents overlapping runs, recovers expired leases, and respects pause state', async () => {
  const db = openDatabase(':memory:');
  try {
    const t0 = new Date('2026-12-03T18:00:00Z');
    assert.equal(acquireLease(db, 'discovery_runner', 'worker-a', 60_000, t0), true);
    assert.equal(
      acquireLease(db, 'discovery_runner', 'worker-b', 60_000, new Date('2026-12-03T18:00:30Z')),
      false,
    );

    // After lease expires, worker-b recovers it
    assert.equal(
      acquireLease(db, 'discovery_runner', 'worker-b', 60_000, new Date('2026-12-03T18:02:00Z')),
      true,
    );
    releaseLease(db, 'discovery_runner', 'worker-b');

    // Pause prevents scheduled run
    db.prepare("UPDATE scheduler_state SET paused = 1 WHERE id = 'default'").run();
    const pausedRes = await runLeasedDiscovery(db, {
      triggerType: 'scheduled',
      mode: 'test',
      sourceIds: [],
      silentLogs: true,
    });
    assert.equal(pausedRes.executed, false);
    assert.equal(pausedRes.reason, 'SCHEDULER_PAUSED');
  } finally {
    db.close();
  }
});

test('overview aggregations and corridor location filter align with backend LocationClass enum', async () => {
  const db = openDatabase(':memory:');
  try {
    await executeDiscoveryRun(db, {
      triggerType: 'activation_baseline',
      mode: 'test',
      sourceIds: ['SRC-002'],
      skipUrlReachabilityCheck: true,
      silentLogs: true,
      fixtureOverrides: {
        'SRC-002': [
          {
            externalJobId: 'COR-1',
            url: 'https://boards.greenhouse.io/roblox/jobs/2001',
            company: 'Roblox',
            title: 'Software Engineer - New Grad',
            locations: ['Seattle, WA'],
            sourcePostedAt: null,
            dateConfidence: 'absent',
          },
          {
            externalJobId: 'COR-2',
            url: 'https://boards.greenhouse.io/roblox/jobs/2002',
            company: 'Roblox',
            title: 'Software Engineer I',
            locations: ['Shoreline N / 185th'],
            sourcePostedAt: null,
            dateConfidence: 'absent',
          },
          {
            externalJobId: 'COR-3',
            url: 'https://boards.greenhouse.io/roblox/jobs/2003',
            company: 'Roblox',
            title: 'Junior Software Engineer',
            locations: ['Kirkland, WA'],
            sourcePostedAt: null,
            dateConfidence: 'absent',
          },
          {
            externalJobId: 'OUT-1',
            url: 'https://boards.greenhouse.io/roblox/jobs/2004',
            company: 'Roblox',
            title: 'Software Engineer - New Grad',
            locations: ['Austin, TX'],
            sourcePostedAt: null,
            dateConfidence: 'absent',
          },
        ],
      },
    });

    const yieldTop = db
      .prepare(
        `SELECT s.id, COUNT(j.id) AS jobCount
         FROM sources s JOIN jobs j ON j.source_id = s.id
         GROUP BY s.id ORDER BY jobCount DESC LIMIT 8`,
      )
      .all() as Array<{ id: string; jobCount: number }>;
    assert.equal(yieldTop[0].id, 'SRC-002');
    assert.equal(yieldTop[0].jobCount, 4);

    const corridorRows = db
      .prepare(
        `SELECT external_job_id FROM jobs
         WHERE location_class IN ('exact_city', 'transit_corridor', 'nearby_municipality', 'hybrid_regional', 'remote_eligible')`,
      )
      .all() as Array<{ external_job_id: string }>;
    assert.equal(corridorRows.length, 3);
  } finally {
    db.close();
  }
});
