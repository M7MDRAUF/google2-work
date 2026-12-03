import { randomUUID } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { formatPacificTimestamp } from '../../core/freshness';
import {
  boundField,
  escapeHtml,
  redactSensitiveString,
  validateOutboundUrl,
} from '../../core/security';
import type { NotificationPayload, RunMode } from '../../core/types';
import { safeFetch } from '../adapters/httpClient';

export const NOTIFICATION_PAYLOAD_VERSION = '2026.12.03-v1';

export interface NotificationConfigStatus {
  liveConfigured: boolean;
  testConfigured: boolean;
  liveDestinationId: string | null;
  testDestinationId: string | null;
  reason?: string;
}

export function validateNotificationConfig(overrides?: {
  liveWebhookUrl?: string;
  testWebhookUrl?: string;
}): NotificationConfigStatus {
  const liveUrl = (overrides?.liveWebhookUrl ?? process.env.NOTIFICATION_WEBHOOK_URL ?? '').trim();
  const testUrl = (
    overrides?.testWebhookUrl ??
    process.env.NOTIFICATION_TEST_WEBHOOK_URL ??
    ''
  ).trim();

  const liveCheck = liveUrl
    ? validateOutboundUrl(liveUrl)
    : { valid: false, reason: 'UNCONFIGURED' };
  const testCheck = testUrl
    ? validateOutboundUrl(testUrl, { allowLocalTestHttp: true })
    : { valid: false, reason: 'UNCONFIGURED' };

  return {
    liveConfigured: liveCheck.valid,
    testConfigured: testCheck.valid,
    liveDestinationId:
      liveCheck.valid && liveCheck.parsed ? `webhook:${liveCheck.parsed.hostname}` : null,
    testDestinationId:
      testCheck.valid && testCheck.parsed ? `test_webhook:${testCheck.parsed.host}` : null,
    reason: !liveUrl
      ? 'NOTIFICATION_WEBHOOK_URL_NOT_SET'
      : liveCheck.valid
        ? undefined
        : liveCheck.reason,
  };
}

export function buildNotificationBody(payload: NotificationPayload): {
  idempotencyKey: string;
  text: string;
  html: string;
  jsonPayload: Record<string, string>;
} {
  const safeTitle = boundField(payload.title, 200);
  const safeCompany = boundField(payload.company, 120);
  const safeLocation = boundField(payload.location, 180);
  const safeSource = boundField(payload.sourceName, 80);
  const safeReason = boundField(payload.qualificationReason, 220);

  const text = boundField(
    [
      `New Qualifying Role: ${safeTitle}`,
      `Company: ${safeCompany}`,
      `Location: ${safeLocation}`,
      `Posted: ${payload.postingDateDisplay}`,
      `First Seen: ${payload.firstSeenDisplay}`,
      `Source: ${safeSource}`,
      `Reason: ${safeReason}`,
      `Apply: ${payload.canonicalUrl}`,
    ].join('\n'),
    3800,
  );

  const html = boundField(
    [
      `<article>`,
      `<h3>${escapeHtml(safeTitle)}</h3>`,
      `<p><strong>Company:</strong> ${escapeHtml(safeCompany)} | <strong>Location:</strong> ${escapeHtml(safeLocation)}</p>`,
      `<p><strong>Posted:</strong> ${escapeHtml(payload.postingDateDisplay)} | <strong>First Seen:</strong> ${escapeHtml(payload.firstSeenDisplay)}</p>`,
      `<p><strong>Source:</strong> ${escapeHtml(safeSource)} | <strong>Reason:</strong> ${escapeHtml(safeReason)}</p>`,
      `<p><a href="${escapeHtml(payload.canonicalUrl)}">Canonical Application Link</a></p>`,
      `</article>`,
    ].join(''),
    3800,
  );

  return {
    idempotencyKey: payload.idempotencyKey,
    text,
    html,
    jsonPayload: {
      payloadVersion: NOTIFICATION_PAYLOAD_VERSION,
      idempotencyKey: payload.idempotencyKey,
      jobId: payload.jobId,
      title: safeTitle,
      company: safeCompany,
      location: safeLocation,
      postingDateDisplay: payload.postingDateDisplay,
      firstSeenDisplay: payload.firstSeenDisplay,
      sourceName: safeSource,
      canonicalUrl: payload.canonicalUrl,
      qualificationReason: safeReason,
    },
  };
}

export interface DeliveryAttemptResult {
  status:
    'delivered' | 'duplicate_suppressed' | 'unconfigured' | 'failed_retryable' | 'failed_permanent';
  deliveryId?: string;
  providerMessageId?: string | null;
  failureCode?: string;
}

export async function deliverNotification(
  db: DatabaseSync,
  input: {
    jobId: string;
    title: string;
    company: string;
    location: string;
    sourcePostedAt: string | null;
    firstSeenAt: string;
    sourceName: string;
    canonicalUrl: string;
    qualificationReason: string;
    mode: RunMode;
    testWebhookUrl?: string;
    liveWebhookUrl?: string;
    fetchImpl?: typeof fetch;
  },
): Promise<DeliveryAttemptResult> {
  const targetUrl =
    input.mode === 'test'
      ? (input.testWebhookUrl ?? process.env.NOTIFICATION_TEST_WEBHOOK_URL ?? '').trim()
      : (input.liveWebhookUrl ?? process.env.NOTIFICATION_WEBHOOK_URL ?? '').trim();

  const urlCheck = targetUrl
    ? validateOutboundUrl(targetUrl, { allowLocalTestHttp: input.mode === 'test' })
    : { valid: false, reason: 'DESTINATION_UNCONFIGURED' };

  if (!urlCheck.valid || !urlCheck.parsed) {
    return {
      status: 'unconfigured',
      failureCode: urlCheck.reason ?? 'DESTINATION_UNCONFIGURED',
    };
  }

  const destinationId =
    input.mode === 'test'
      ? `test_webhook:${urlCheck.parsed.host}`
      : `webhook:${urlCheck.parsed.hostname}`;
  const channel = input.mode === 'test' ? 'test_https_webhook' : 'https_webhook';
  const idempotencyKey = `${input.jobId}:${destinationId}:${NOTIFICATION_PAYLOAD_VERSION}`;

  const postingDateDisplay = input.sourcePostedAt
    ? formatPacificTimestamp(input.sourcePostedAt)
    : `Date unavailable; first seen ${formatPacificTimestamp(input.firstSeenAt)}`;

  const built = buildNotificationBody({
    jobId: input.jobId,
    title: input.title,
    company: input.company,
    location: input.location,
    postingDateDisplay,
    firstSeenDisplay: formatPacificTimestamp(input.firstSeenAt),
    sourceName: input.sourceName,
    canonicalUrl: input.canonicalUrl,
    qualificationReason: input.qualificationReason,
    idempotencyKey,
  });

  const deliveryId = randomUUID();
  const attemptedAt = new Date().toISOString();

  // Enforce idempotency atomically at database level before outbound network call
  try {
    db.prepare(
      `INSERT INTO notification_deliveries (
        id, job_id, destination_id, channel, payload_version, idempotency_key,
        attempted_at, delivered_at, status, provider_message_id, failure_code, retry_count, redacted_response
      ) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, 'pending', NULL, NULL, 0, NULL)`,
    ).run(
      deliveryId,
      input.jobId,
      destinationId,
      channel,
      NOTIFICATION_PAYLOAD_VERSION,
      idempotencyKey,
      attemptedAt,
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('UNIQUE constraint failed')) {
      return { status: 'duplicate_suppressed' };
    }
    throw err;
  }

  // Send with bounded retries ONLY on retryable provider errors
  const maxRetries = 2;
  let lastStatus: number;
  let lastFailureCode = 'DELIVERY_FAILED';
  let retryCount = 0;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const res = await safeFetch(urlCheck.parsed.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify({
        ...built.jsonPayload,
        text: built.text,
        html: built.html,
      }),
      timeoutMs: 8000,
      maxRetries: 0,
      minDelayMs: 0,
      allowLocalTestHttp: input.mode === 'test',
      fetchImpl: input.fetchImpl,
    });

    lastStatus = res.status;
    if (res.ok) {
      let providerMsgId = `http-${res.status}-${deliveryId.slice(0, 8)}`;
      try {
        const parsedJson = JSON.parse(res.bodyText) as { id?: string; messageId?: string };
        if (parsedJson?.id) providerMsgId = String(parsedJson.id);
        else if (parsedJson?.messageId) providerMsgId = String(parsedJson.messageId);
      } catch (parseErr) {
        // Non-JSON 2xx acknowledgement is still valid
        void parseErr;
      }

      const deliveredAt = new Date().toISOString();
      db.prepare(
        `UPDATE notification_deliveries
         SET status = 'delivered', delivered_at = ?, provider_message_id = ?, retry_count = ?, redacted_response = ?
         WHERE id = ?`,
      ).run(
        deliveredAt,
        providerMsgId,
        retryCount,
        redactSensitiveString(boundField(res.bodyText || `HTTP ${res.status}`, 300)),
        deliveryId,
      );

      return {
        status: 'delivered',
        deliveryId,
        providerMessageId: providerMsgId,
      };
    }

    lastFailureCode = res.failureClass ?? `HTTP_${res.status}`;
    if (!res.retryable || attempt >= maxRetries) {
      const finalStatus = res.retryable ? 'failed_retryable' : 'failed_permanent';
      db.prepare(
        `UPDATE notification_deliveries
         SET status = ?, failure_code = ?, retry_count = ?, redacted_response = ?
         WHERE id = ?`,
      ).run(
        finalStatus,
        lastFailureCode,
        retryCount,
        redactSensitiveString(boundField(res.errorRedacted ?? `HTTP ${lastStatus}`, 300)),
        deliveryId,
      );

      db.prepare(
        `INSERT INTO system_events (id, event_type, severity, occurred_at, run_id, metadata_redacted)
         VALUES (?, 'notification_delivery_failed', ?, ?, NULL, ?)`,
      ).run(
        randomUUID(),
        finalStatus === 'failed_permanent' ? 'error' : 'warn',
        new Date().toISOString(),
        JSON.stringify({
          deliveryId,
          jobId: input.jobId,
          status: finalStatus,
          failureCode: lastFailureCode,
          httpStatus: lastStatus,
        }),
      );

      return {
        status: finalStatus,
        deliveryId,
        failureCode: lastFailureCode,
      };
    }

    retryCount++;
    await new Promise((r) => setTimeout(r, 150 * 2 ** attempt));
  }

  return {
    status: 'failed_retryable',
    deliveryId,
    failureCode: lastFailureCode,
  };
}
