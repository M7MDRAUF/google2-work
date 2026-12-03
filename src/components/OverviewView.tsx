import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FlaskConical,
  Pause,
  Play,
  SlidersHorizontal,
} from 'lucide-react';
import type { OverviewData } from '../types/api';
import { formatPacificTime } from './formatTime';

interface OverviewViewProps {
  data: OverviewData;
  running: boolean;
  onExecuteRun: (triggerType: 'activation_baseline' | 'manual', mode: 'live' | 'test') => void;
  onTogglePause: () => void;
  onNavigateTab: (tab: 'jobs' | 'sources' | 'policy' | 'deliveries') => void;
  onDrillJobs: (opts: { filter?: string; locationClass?: string; query?: string }) => void;
}

const LOCATION_CLASS_LABELS: Record<string, string> = {
  out_of_region: 'Out of Corridor / Non-WA',
  exact_city: 'Core Corridor Cities',
  transit_corridor: 'Link 1 / Link 2 Stations',
  nearby_municipality: 'Nearby Municipalities',
  hybrid_regional: 'Hybrid Regional Corridor',
  remote_eligible: 'WA / Regional Remote',
  location_unknown: 'Ambiguous / Unknown',
};

export function OverviewView({
  data,
  running,
  onExecuteRun,
  onTogglePause,
  onNavigateTab,
  onDrillJobs,
}: OverviewViewProps) {
  const {
    activation,
    scheduler,
    notificationConfig,
    counts,
    sourceYieldTop,
    locationBreakdown,
    recentRuns,
    recentEvents,
  } = data;
  const baselineReady = activation.status === 'completed';

  const maxYield = Math.max(...sourceYieldTop.map((s) => s.jobCount), 1);
  const totalLocationJobs = Math.max(
    locationBreakdown.reduce((acc, item) => acc + item.count, 0),
    1,
  );
  const corridorCount = locationBreakdown
    .filter((item) =>
      [
        'exact_city',
        'transit_corridor',
        'nearby_municipality',
        'hybrid_regional',
        'remote_eligible',
      ].includes(item.locationClass),
    )
    .reduce((acc, item) => acc + item.count, 0);

  return (
    <div className="space-y-6">
      {/* Primary Operations & Baseline Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Recipient: Mohammad Ra&apos;uf Naser Al Batayneh · Scope: {activation.scope_version}
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 [text-wrap:balance]">
              Seattle &amp; Link 1 / Link 2 Discovery Console
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {baselineReady && activation.activation_completed_at
                ? `Baseline completed ${formatPacificTime(activation.activation_completed_at)}. Pre-existing listings are remembered and suppressed; only new qualifying roles trigger delivery.`
                : 'Activation baseline has not completed yet. Establish the baseline first so pre-existing listings are remembered and suppressed before scheduled alerts begin.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              disabled={running}
              onClick={() => onExecuteRun('manual', 'test')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
            >
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              <span>Dry Run (Test Mode)</span>
            </button>
          </div>
        </div>

        {/* Hairline-divided 4-column metric strip (single card elevation) */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200 dark:lg:divide-slate-800">
          <div className="lg:pr-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Activation Baseline
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              {baselineReady ? (
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
              ) : activation.status === 'failed' ? (
                <AlertTriangle
                  className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Clock
                  className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span
                className={`text-lg font-semibold font-mono-tabular ${
                  baselineReady
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : activation.status === 'failed'
                      ? 'text-red-700 dark:text-red-400'
                      : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {activation.status === 'completed'
                  ? 'Completed'
                  : activation.status === 'failed'
                    ? 'Failed (Retryable)'
                    : activation.status === 'in_progress'
                      ? 'In Progress'
                      : 'Pending'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 font-mono-tabular">
              {(counts.baselineSuppressed ?? 0).toLocaleString()} baseline suppressed
            </p>
          </div>

          <div className="lg:px-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Observed &amp; Eligible Jobs
            </p>
            <p className="mt-1.5 text-base xl:text-lg font-semibold text-slate-900 dark:text-slate-50 font-mono-tabular whitespace-nowrap">
              {(counts.totalJobs ?? 0).toLocaleString()} ·{' '}
              {(counts.eligibleJobs ?? 0).toLocaleString()} eligible
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('jobs')}
              className="mt-1 inline-flex items-center gap-1 text-left text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              <span>Inspect jobs ({counts.quarantinedJobs ?? 0} quarantined)</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:px-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Active Source Adapters
            </p>
            <p className="mt-1.5 text-base xl:text-lg font-semibold text-slate-900 dark:text-slate-50 font-mono-tabular whitespace-nowrap">
              {counts.enabledSources ?? 0} / {counts.totalSources ?? 0} enabled
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('sources')}
              className="mt-1 inline-flex items-center gap-1 text-left text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              <span>View registry ({counts.disabledComplianceSources ?? 0} disabled)</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:pl-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Notification Channel
            </p>
            <p
              className={`mt-1.5 text-lg font-semibold ${
                notificationConfig.liveConfigured
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
              }`}
            >
              {notificationConfig.liveConfigured ? 'HTTPS Webhook Ready' : 'Live Webhook Unset'}
            </p>
            <button
              type="button"
              onClick={() => onNavigateTab('deliveries')}
              className="mt-1 inline-flex items-center gap-1 text-left text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline font-mono-tabular cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              <span>
                {counts.deliveredCount ?? 0} delivered · {counts.failedCount ?? 0} failed
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Two-Column Ingestion Yield + Geographic Distribution & Schedule Control */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Real Live Source Ingestion Yield Bar Visualization */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                  Live Source Ingestion Yield
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Persisted job counts across active public ATS endpoints. Click any source to
                  filter explorer rows.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('sources')}
                className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                All 102 sources
              </button>
            </div>

            {sourceYieldTop.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-500 dark:text-slate-400">
                No source ingestion counts persisted yet. Run discovery to populate live metrics.
              </div>
            ) : (
              <div className="mt-5 space-y-3" role="list" aria-label="Source ingestion yield">
                {sourceYieldTop.map((src) => {
                  const pct = Math.max(Math.round((src.jobCount / maxYield) * 100), 2);
                  const searchHint = src.tenantSlug?.split('|')[0] || src.domain;
                  return (
                    <button
                      key={src.id}
                      type="button"
                      onClick={() => onDrillJobs({ filter: 'all', query: searchHint })}
                      className="w-full text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md p-1 -mx-1 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors duration-150"
                    >
                      <div className="flex items-center justify-between text-xs mb-1 gap-2">
                        <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                          <span className="font-mono-tabular text-slate-500 dark:text-slate-400 mr-1.5">
                            {src.id}
                          </span>
                          {src.domain}
                          {src.tenantSlug ? ` · ${src.tenantSlug.split('|')[0]}` : ''}
                        </span>
                        <span className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100 shrink-0">
                          {src.jobCount.toLocaleString()}
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 100 4"
                        preserveAspectRatio="none"
                        className="w-full h-2 rounded-sm overflow-hidden bg-slate-100 dark:bg-slate-800"
                        aria-hidden="true"
                      >
                        <rect
                          x="0"
                          y="0"
                          width={pct}
                          height="4"
                          className="fill-blue-600 dark:fill-blue-500 group-hover:fill-blue-700 dark:group-hover:fill-blue-400 transition-colors"
                        />
                      </svg>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Right: Geographic Distribution & Two-Hour Scheduler Control */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                  Corridor Geography Distribution
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-mono-tabular">
                  {corridorCount.toLocaleString()} WA / Corridor roles out of{' '}
                  {(counts.totalJobs ?? 0).toLocaleString()} persisted
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDrillJobs({ filter: 'all', locationClass: 'corridor' })}
                className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                Filter corridor
              </button>
            </div>

            {locationBreakdown.length === 0 ? (
              <p className="py-6 text-xs text-slate-500 dark:text-slate-400">
                No observed locations persisted yet.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {locationBreakdown.map((item) => {
                  const pct = ((item.count / totalLocationJobs) * 100).toFixed(1);
                  return (
                    <li key={item.locationClass} className="py-2 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          onDrillJobs({ filter: 'all', locationClass: item.locationClass })
                        }
                        className="text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:underline text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        {LOCATION_CLASS_LABELS[item.locationClass] ?? item.locationClass}
                      </button>
                      <span className="font-mono-tabular text-slate-900 dark:text-slate-100">
                        {item.count.toLocaleString()}{' '}
                        <span className="text-slate-500 dark:text-slate-400">({pct}%)</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                Two-Hour Schedule &amp; Lease Control
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 font-mono-tabular">
                Cron {scheduler.cronExpression} ({scheduler.timezone}) · Next:{' '}
                {formatPacificTime(scheduler.nextScheduledForUtc)}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                State: {scheduler.paused ? 'Paused' : 'Active'} · Lease:{' '}
                {scheduler.activeLease ? `Held by ${scheduler.activeLease.holderId}` : 'Idle'} · US
                Remote: {scheduler.allowUsRemote ? 'Allowed' : 'Disabled'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onTogglePause}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {scheduler.paused ? (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{scheduler.paused ? 'Resume Scheduler' : 'Pause Scheduler'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('policy')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {counts.mandatoryTitles} Titles &amp; {counts.corridorStations} Stations
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Recent Discovery Runs Table */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            Crawl Run History
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
            Showing latest {recentRuns.length} runs
          </span>
        </div>

        {recentRuns.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-slate-700 dark:text-slate-300">
              No discovery runs recorded yet.
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Click &ldquo;Establish Activation Baseline&rdquo; above to snapshot existing public
              ATS listings.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <th className="py-2.5 px-4">Started (Pacific)</th>
                  <th className="py-2.5 px-4">Trigger</th>
                  <th className="py-2.5 px-4">Mode</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4 text-right">Sources</th>
                  <th className="py-2.5 px-4 text-right">Observed</th>
                  <th className="py-2.5 px-4 text-right">New</th>
                  <th className="py-2.5 px-4 text-right">Notified</th>
                  <th className="py-2.5 px-4 text-right">Errors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {recentRuns.map((run) => (
                  <tr
                    key={run.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      {formatPacificTime(run.started_at)}
                    </td>
                    <td className="py-2.5 px-4 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {run.trigger_type}
                    </td>
                    <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
                      {run.mode}
                    </td>
                    <td className="py-2.5 px-4 text-xs font-medium whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          run.status === 'completed'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : run.status === 'partial'
                              ? 'text-amber-700 dark:text-amber-400'
                              : run.status === 'failed'
                                ? 'text-red-700 dark:text-red-400'
                                : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {run.status === 'completed' ? (
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{run.status}</span>
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-tabular text-slate-700 dark:text-slate-300">
                      {run.source_count}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-tabular text-slate-700 dark:text-slate-300">
                      {run.listing_count.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-tabular text-slate-700 dark:text-slate-300">
                      {run.new_count.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-tabular text-slate-900 dark:text-slate-100 font-medium">
                      {run.notified_count}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-tabular text-slate-700 dark:text-slate-300">
                      {run.error_count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* System Events & Quarantine Notices */}
      {recentEvents.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              Recent System &amp; Audit Events
            </h2>
          </div>
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {recentEvents.slice(0, 6).map((evt) => (
              <li
                key={evt.id}
                className="px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs"
              >
                <div className="space-y-0.5">
                  <span
                    className={`inline-flex items-center gap-1.5 font-medium ${
                      evt.severity === 'error'
                        ? 'text-red-700 dark:text-red-400'
                        : evt.severity === 'warn'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {evt.severity}: {evt.event_type}
                    </span>
                  </span>
                  <p className="font-mono-tabular text-slate-600 dark:text-slate-400 break-all">
                    {evt.metadata_redacted}
                  </p>
                </div>
                <span className="font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0">
                  {formatPacificTime(evt.occurred_at)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
