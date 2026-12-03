import { formatPacificTimestamp } from '../../core/freshness';
import { redactSensitiveString } from '../../core/security';

export interface StructuredLogEntry {
  timestampUtc: string;
  timestampLA: string;
  level: 'info' | 'warn' | 'error';
  runId?: string;
  sourceId?: string;
  adapterVersion?: string;
  stage: string;
  durationMs?: number;
  resultClass: string;
  errorRedacted?: string;
  meta?: Record<string, string | number | boolean | null>;
}

export function emitStructuredLog(
  entry: Omit<StructuredLogEntry, 'timestampUtc' | 'timestampLA'>,
  silent = false,
): StructuredLogEntry {
  const now = new Date().toISOString();
  const safe: StructuredLogEntry = {
    timestampUtc: now,
    timestampLA: formatPacificTimestamp(now),
    ...entry,
    errorRedacted: entry.errorRedacted ? redactSensitiveString(entry.errorRedacted) : undefined,
  };
  if (!silent) {
    console.log(JSON.stringify(safe));
  }
  return safe;
}
