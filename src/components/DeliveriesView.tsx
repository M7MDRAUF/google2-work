import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import type { DeliveryRow } from '../types/api';
import { formatPacificTime } from './formatTime';

interface DeliveriesViewProps {
  deliveries: DeliveryRow[];
  config: {
    liveConfigured: boolean;
    testConfigured: boolean;
    liveDestinationId: string | null;
    testDestinationId: string | null;
    reason?: string;
  };
}

export function DeliveriesView({ deliveries, config }: DeliveriesViewProps) {
  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          Notification Channel Configuration
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Deliveries enforce database-level{' '}
          <span className="font-mono-tabular">idempotency_key</span> uniqueness and never mark a
          record delivered prior to provider HTTP 2xx acknowledgment.
        </p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs border-t border-slate-200 dark:border-slate-800 pt-4">
          <div>
            <p className="text-slate-500 dark:text-slate-400">
              Live Destination (NOTIFICATION_WEBHOOK_URL)
            </p>
            <p
              className={`mt-1.5 inline-flex items-center gap-1.5 font-medium ${
                config.liveConfigured
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
              }`}
            >
              {config.liveConfigured ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {config.liveConfigured
                  ? `Configured (${config.liveDestinationId})`
                  : `Unconfigured (${config.reason ?? 'Set HTTPS URL in server environment secrets'})`}
              </span>
            </p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">
              Isolated Test Destination (NOTIFICATION_TEST_WEBHOOK_URL)
            </p>
            <p
              className={`mt-1.5 inline-flex items-center gap-1.5 font-medium ${
                config.testConfigured
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {config.testConfigured
                  ? `Configured (${config.testDestinationId})`
                  : 'Available via test-mode webhook parameter or env secret'}
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            Notification Delivery Ledger
          </h2>
          <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
            {deliveries.length} records
          </span>
        </div>

        {deliveries.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              No notifications have been dispatched yet.
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Baseline-suppressed jobs never emit notifications. Only post-baseline qualifying jobs
              appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <th className="py-2.5 px-4">Attempted (Pacific)</th>
                  <th className="py-2.5 px-4">Job</th>
                  <th className="py-2.5 px-4">Channel &amp; Destination</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4">Provider Message ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {deliveries.map((d) => (
                  <tr
                    key={d.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {formatPacificTime(d.attempted_at)}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {d.title_raw}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {d.company_raw}
                      </div>
                    </td>
                    <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
                      {d.channel} · {d.destination_id}
                    </td>
                    <td
                      className={`py-2.5 px-4 text-xs font-medium whitespace-nowrap ${
                        d.status === 'delivered'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : d.status.startsWith('failed')
                            ? 'text-red-700 dark:text-red-400'
                            : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {d.status}
                      {d.failure_code ? ` (${d.failure_code})` : ''}
                    </td>
                    <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
                      {d.provider_message_id ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
