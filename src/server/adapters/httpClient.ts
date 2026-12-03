import { redactSensitiveString, validateOutboundUrl } from '../../core/security';

export const USER_AGENT =
  'SeattleCorridorJobDiscovery/1.0 (+https://ais-pre-436anu3kesru5zn4ffg5bv-173323185831.us-east1.run.app; compliance-respecting-ats-reader)';

export type FetchFailureClass =
  | 'timeout'
  | 'rate_limited'
  | 'blocked_403'
  | 'not_found_404'
  | 'http_5xx'
  | 'ssrf_blocked'
  | 'network_error';

export interface SafeFetchResult {
  ok: boolean;
  status: number;
  notModified: boolean;
  bodyText: string;
  etag: string | null;
  lastModified: string | null;
  finalUrl: string;
  failureClass?: FetchFailureClass;
  retryable: boolean;
  errorRedacted?: string;
}

export interface SafeFetchOptions {
  method?: 'GET' | 'POST' | 'HEAD';
  headers?: Record<string, string>;
  body?: string;
  etag?: string | null;
  lastModified?: string | null;
  timeoutMs?: number;
  maxRetries?: number;
  minDelayMs?: number;
  allowLocalTestHttp?: boolean;
  fetchImpl?: typeof fetch;
}

class DomainThrottle {
  private lastRequestAt = new Map<string, number>();

  async waitTurn(host: string, minDelayMs: number): Promise<void> {
    if (minDelayMs <= 0) return;
    const now = Date.now();
    const prev = this.lastRequestAt.get(host) ?? 0;
    const elapsed = now - prev;
    if (elapsed < minDelayMs) {
      await new Promise((r) => setTimeout(r, minDelayMs - elapsed));
    }
    this.lastRequestAt.set(host, Date.now());
  }
}

const globalThrottle = new DomainThrottle();

function parseRetryAfterMs(headerVal: string | null): number | null {
  if (!headerVal) return null;
  const seconds = Number(headerVal);
  if (Number.isFinite(seconds) && seconds >= 0) {
    return Math.min(seconds * 1000, 30_000);
  }
  const dateMs = Date.parse(headerVal);
  if (!Number.isNaN(dateMs)) {
    return Math.min(Math.max(0, dateMs - Date.now()), 30_000);
  }
  return null;
}

export async function safeFetch(
  rawUrl: string,
  options: SafeFetchOptions = {},
): Promise<SafeFetchResult> {
  const urlCheck = validateOutboundUrl(rawUrl, {
    allowLocalTestHttp: options.allowLocalTestHttp,
  });
  if (!urlCheck.valid || !urlCheck.parsed) {
    return {
      ok: false,
      status: 0,
      notModified: false,
      bodyText: '',
      etag: null,
      lastModified: null,
      finalUrl: rawUrl,
      failureClass: 'ssrf_blocked',
      retryable: false,
      errorRedacted: urlCheck.reason ?? 'URL_BLOCKED',
    };
  }

  const doFetch = options.fetchImpl ?? fetch;
  const maxRetries = options.maxRetries ?? 2;
  const timeoutMs = options.timeoutMs ?? 12_000;
  const minDelayMs = options.minDelayMs ?? 150;
  const host = urlCheck.parsed.hostname;

  const headers: Record<string, string> = {
    'User-Agent': USER_AGENT,
    Accept: 'application/json, text/html;q=0.9, */*;q=0.5',
    ...(options.headers ?? {}),
  };
  if (options.etag) {
    headers['If-None-Match'] = options.etag;
  }
  if (options.lastModified) {
    headers['If-Modified-Since'] = options.lastModified;
  }

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    await globalThrottle.waitTurn(host, minDelayMs);

    try {
      const res = await doFetch(urlCheck.parsed.toString(), {
        method: options.method ?? 'GET',
        headers,
        body: options.body,
        redirect: 'manual',
        signal: AbortSignal.timeout(timeoutMs),
      });

      // Handle explicit redirects safely with SSRF validation on Location target
      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get('location');
        if (!location) {
          return {
            ok: false,
            status: res.status,
            notModified: false,
            bodyText: '',
            etag: null,
            lastModified: null,
            finalUrl: urlCheck.parsed.toString(),
            failureClass: 'network_error',
            retryable: false,
            errorRedacted: 'REDIRECT_WITHOUT_LOCATION',
          };
        }
        const resolvedRedirect = new URL(location, urlCheck.parsed).toString();
        const redirectValidation = validateOutboundUrl(resolvedRedirect, {
          allowLocalTestHttp: options.allowLocalTestHttp,
        });
        if (!redirectValidation.valid) {
          return {
            ok: false,
            status: res.status,
            notModified: false,
            bodyText: '',
            etag: null,
            lastModified: null,
            finalUrl: resolvedRedirect,
            failureClass: 'ssrf_blocked',
            retryable: false,
            errorRedacted: `UNSAFE_REDIRECT_BLOCKED:${redirectValidation.reason}`,
          };
        }
        // Follow up to one validated redirect hop safely
        const hopRes = await doFetch(resolvedRedirect, {
          method: options.method ?? 'GET',
          headers,
          body: options.body,
          redirect: 'error',
          signal: AbortSignal.timeout(timeoutMs),
        });
        const hopBody = await hopRes.text();
        return {
          ok: hopRes.ok,
          status: hopRes.status,
          notModified: hopRes.status === 304,
          bodyText: hopBody,
          etag: hopRes.headers.get('etag'),
          lastModified: hopRes.headers.get('last-modified'),
          finalUrl: resolvedRedirect,
          failureClass: hopRes.ok
            ? undefined
            : hopRes.status === 403
              ? 'blocked_403'
              : hopRes.status === 404
                ? 'not_found_404'
                : 'http_5xx',
          retryable: hopRes.status === 429 || hopRes.status >= 500,
        };
      }

      if (res.status === 304) {
        return {
          ok: true,
          status: 304,
          notModified: true,
          bodyText: '',
          etag: res.headers.get('etag') ?? options.etag ?? null,
          lastModified: res.headers.get('last-modified') ?? options.lastModified ?? null,
          finalUrl: urlCheck.parsed.toString(),
          retryable: false,
        };
      }

      if (res.status === 429 || res.status >= 500) {
        const retryAfterMs = parseRetryAfterMs(res.headers.get('retry-after'));
        if (attempt < maxRetries) {
          const jitter = Math.floor(Math.random() * 150);
          const backoffMs = retryAfterMs ?? Math.min(400 * 2 ** attempt + jitter, 8000);
          await new Promise((r) => setTimeout(r, backoffMs));
          continue;
        }
        const errText = await res.text().catch(() => '');
        return {
          ok: false,
          status: res.status,
          notModified: false,
          bodyText: errText.slice(0, 500),
          etag: null,
          lastModified: null,
          finalUrl: urlCheck.parsed.toString(),
          failureClass: res.status === 429 ? 'rate_limited' : 'http_5xx',
          retryable: true,
          errorRedacted: redactSensitiveString(`HTTP ${res.status}`),
        };
      }

      if (res.status === 403 || res.status === 401) {
        return {
          ok: false,
          status: res.status,
          notModified: false,
          bodyText: '',
          etag: null,
          lastModified: null,
          finalUrl: urlCheck.parsed.toString(),
          failureClass: 'blocked_403',
          retryable: false,
          errorRedacted: `HTTP_${res.status}_ACCESS_BLOCKED`,
        };
      }

      if (res.status === 404 || res.status === 410) {
        return {
          ok: false,
          status: res.status,
          notModified: false,
          bodyText: '',
          etag: null,
          lastModified: null,
          finalUrl: urlCheck.parsed.toString(),
          failureClass: 'not_found_404',
          retryable: false,
          errorRedacted: `HTTP_${res.status}_NOT_FOUND`,
        };
      }

      const bodyText = options.method === 'HEAD' ? '' : await res.text();
      return {
        ok: res.ok,
        status: res.status,
        notModified: false,
        bodyText,
        etag: res.headers.get('etag'),
        lastModified: res.headers.get('last-modified'),
        finalUrl: urlCheck.parsed.toString(),
        retryable: false,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const isTimeout = /timeout|aborted/i.test(msg);
      if (attempt < maxRetries) {
        const backoffMs = 250 * 2 ** attempt + Math.floor(Math.random() * 100);
        await new Promise((r) => setTimeout(r, backoffMs));
        continue;
      }
      return {
        ok: false,
        status: 0,
        notModified: false,
        bodyText: '',
        etag: null,
        lastModified: null,
        finalUrl: urlCheck.parsed.toString(),
        failureClass: isTimeout ? 'timeout' : 'network_error',
        retryable: true,
        errorRedacted: redactSensitiveString(msg),
      };
    }
  }

  return {
    ok: false,
    status: 0,
    notModified: false,
    bodyText: '',
    etag: null,
    lastModified: null,
    finalUrl: urlCheck.parsed.toString(),
    failureClass: 'network_error',
    retryable: true,
    errorRedacted: 'RETRY_EXHAUSTED',
  };
}

export async function verifyUrlReachable(
  rawUrl: string,
  options: { fetchImpl?: typeof fetch; allowLocalTestHttp?: boolean } = {},
): Promise<{ reachable: boolean; status: number; reason?: string }> {
  const headRes = await safeFetch(rawUrl, {
    method: 'HEAD',
    timeoutMs: 8000,
    maxRetries: 1,
    minDelayMs: 0,
    allowLocalTestHttp: options.allowLocalTestHttp,
    fetchImpl: options.fetchImpl,
  });

  if (headRes.ok) {
    return { reachable: true, status: headRes.status };
  }

  // Some ATS boards reject HEAD with 405; retry once with GET
  if (headRes.status === 405 || headRes.status === 403 || headRes.status === 0) {
    const getRes = await safeFetch(rawUrl, {
      method: 'GET',
      timeoutMs: 8000,
      maxRetries: 1,
      minDelayMs: 0,
      allowLocalTestHttp: options.allowLocalTestHttp,
      fetchImpl: options.fetchImpl,
    });
    return {
      reachable: getRes.ok,
      status: getRes.status,
      reason: getRes.ok ? undefined : (getRes.errorRedacted ?? getRes.failureClass),
    };
  }

  return {
    reachable: false,
    status: headRes.status,
    reason: headRes.errorRedacted ?? headRes.failureClass,
  };
}
