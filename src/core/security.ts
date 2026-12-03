const PRIVATE_IPV4_PATTERNS = [
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^0\./,
  /^172\.(?:1[6-9]|2\d|3[0-1])\./,
];

const BLOCKED_HOSTNAMES = new Set([
  'localhost',
  'localhost.localdomain',
  'metadata.google.internal',
  '169.254.169.254',
  '::1',
  '[::1]',
]);

export interface UrlValidationOptions {
  allowLocalTestHttp?: boolean;
}

/**
 * Validates outbound URLs against SSRF targets and unsafe schemes.
 * Restricts to HTTPS unless allowLocalTestHttp is explicitly enabled for
 * isolated local test webhook destinations (`127.0.0.1` / `localhost`).
 */
export function validateOutboundUrl(
  rawUrl: string,
  options: UrlValidationOptions = {},
): { valid: boolean; reason?: string; parsed?: URL } {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { valid: false, reason: 'INVALID_URL_SYNTAX' };
  }

  const host = parsed.hostname.toLowerCase();

  if (
    options.allowLocalTestHttp &&
    (host === '127.0.0.1' || host === 'localhost') &&
    parsed.protocol === 'http:'
  ) {
    return { valid: true, parsed };
  }

  if (parsed.protocol !== 'https:') {
    return { valid: false, reason: 'UNSAFE_URL_SCHEME_HTTPS_REQUIRED' };
  }

  if (BLOCKED_HOSTNAMES.has(host)) {
    return { valid: false, reason: 'SSRF_BLOCKED_HOST' };
  }

  if (PRIVATE_IPV4_PATTERNS.some((re) => re.test(host))) {
    return { valid: false, reason: 'SSRF_PRIVATE_IP_BLOCKED' };
  }

  if (host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80')) {
    return { valid: false, reason: 'SSRF_PRIVATE_IPV6_BLOCKED' };
  }

  return { valid: true, parsed };
}

export function redactSensitiveString(input: string): string {
  return input
    .replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, 'Bearer [REDACTED]')
    .replace(
      /(https?:\/\/[^/\s]+)\/[^\s?#]*(?:token|secret|hook|webhook|key)[^\s]*/gi,
      '$1/[REDACTED_PATH]',
    )
    .replace(
      /([?&](?:token|key|api_key|apikey|secret|password|sig|signature)=)[^&\s]+/gi,
      '$1[REDACTED]',
    )
    .replace(/(Authorization|Cookie|Set-Cookie|X-Api-Key)\s*:\s*[^\r\n]+/gi, '$1: [REDACTED]');
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeMarkdown(input: string): string {
  return input.replace(/([\\`*_{}[\]()#+\-.!|>])/g, '\\$1');
}

export function boundField(value: string, maxLength: number): string {
  if (value.length <= maxLength) return value;
  return value.slice(0, Math.max(0, maxLength - 3)) + '...';
}

export function sanitizeExternalHref(rawUrl: string | null | undefined): string | undefined {
  if (!rawUrl) return undefined;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}
