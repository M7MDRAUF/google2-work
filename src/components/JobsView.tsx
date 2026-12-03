import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Eye,
  MinusCircle,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { sanitizeExternalHref } from '../core/security';
import type { JobRow } from '../types/api';
import { formatPacificTime } from './formatTime';

interface JobsViewProps {
  jobs: JobRow[];
  loading: boolean;
  filter: string;
  locationClass: string;
  query: string;
  onFilterChange: (nextFilter: string) => void;
  onLocationClassChange: (nextLocClass: string) => void;
  onQueryChange: (nextQuery: string) => void;
}

function parseReasonArray(jsonStr: string | null): string[] {
  if (!jsonStr) return [];
  try {
    const parsed = JSON.parse(jsonStr);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function JobsView({
  jobs,
  loading,
  filter,
  locationClass,
  query,
  onFilterChange,
  onLocationClassChange,
  onQueryChange,
}: JobsViewProps) {
  const [selectedJob, setSelectedJob] = useState<JobRow | null>(null);
  const [auditCounts, setAuditCounts] = useState<{
    observations: number;
    qualifications: number;
    deliveries: number;
  } | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedJob) {
      setAuditCounts(null);
      return;
    }
    closeBtnRef.current?.focus();
    const controller = new AbortController();
    void fetch(`/api/jobs/${encodeURIComponent(selectedJob.id)}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          payload: {
            observations?: unknown[];
            qualifications?: unknown[];
            deliveries?: unknown[];
          } | null,
        ) => {
          if (payload) {
            setAuditCounts({
              observations: payload.observations?.length ?? 0,
              qualifications: payload.qualifications?.length ?? 0,
              deliveries: payload.deliveries?.length ?? 0,
            });
          }
        },
      )
      .catch(() => undefined);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedJob(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      controller.abort();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedJob]);

  const filterTabs = [
    { id: 'all', label: 'All Observed' },
    { id: 'eligible', label: 'Eligible' },
    { id: 'baseline_suppressed', label: 'Baseline Suppressed' },
    { id: 'quarantined', label: 'Quarantined' },
    { id: 'notified', label: 'Notified' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onFilterChange(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                filter === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full xl:w-auto">
          <div className="sm:w-52">
            <label htmlFor="jobs-location-class" className="sr-only">
              Filter by location classification
            </label>
            <select
              id="jobs-location-class"
              value={locationClass}
              onChange={(e) => onLocationClassChange(e.target.value)}
              className="w-full px-3 py-2 text-xs font-medium bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <option value="all">All Location Classes</option>
              <option value="corridor">Seattle Corridor &amp; WA</option>
              <option value="exact_city">Core Corridor Cities</option>
              <option value="transit_corridor">Link 1 / Link 2 Stations</option>
              <option value="nearby_municipality">Nearby Municipalities</option>
              <option value="hybrid_regional">Hybrid Regional Corridor</option>
              <option value="remote_eligible">WA / Regional Remote</option>
              <option value="out_of_region">Out of Region</option>
              <option value="location_unknown">Ambiguous / Unknown</option>
            </select>
          </div>

          <div className="relative flex-1 sm:w-72">
            <label htmlFor="jobs-search" className="sr-only">
              Search jobs by title, company, or location
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="jobs-search"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search title, company, or city..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-300 dark:border-slate-700 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3" aria-busy="true">
            <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-9 bg-slate-100 dark:bg-slate-800/60 rounded" />
            <div className="h-9 bg-slate-100 dark:bg-slate-800/60 rounded" />
            <div className="h-9 bg-slate-100 dark:bg-slate-800/60 rounded" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              No jobs match the current filter.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Clear your search query or location filter to inspect observed job listings.
            </p>
            {(query || filter !== 'all' || locationClass !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  onFilterChange('all');
                  onLocationClassChange('all');
                  onQueryChange('');
                }}
                className="mt-2 inline-flex items-center px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950/40 cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <th className="py-2.5 px-4">Role &amp; Company</th>
                  <th className="py-2.5 px-4">Location &amp; Class</th>
                  <th className="py-2.5 px-4">Posted / First Seen (Pacific)</th>
                  <th className="py-2.5 px-4">Decision</th>
                  <th className="py-2.5 px-4">Source</th>
                  <th className="py-2.5 px-4 text-right">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {jobs.map((job) => {
                  const decisionText = job.baseline_suppressed
                    ? 'Baseline Suppressed'
                    : job.active_status === 'quarantined'
                      ? 'Quarantined'
                      : job.qual_eligible
                        ? job.delivery_status === 'delivered'
                          ? 'Eligible · Delivered'
                          : 'Eligible'
                        : 'Excluded';

                  const decisionColor = job.qual_eligible
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : job.active_status === 'quarantined'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-slate-600 dark:text-slate-400';

                  return (
                    <tr
                      key={job.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <td className="py-2.5 px-4">
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {job.title_raw}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {job.company_raw} · ID{' '}
                          <span className="font-mono-tabular">{job.external_job_id}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="text-slate-800 dark:text-slate-200 max-w-xs truncate">
                          {job.location_raw}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                          {job.location_class}
                        </div>
                      </td>
                      <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        <div>
                          {job.source_posted_at
                            ? formatPacificTime(job.source_posted_at)
                            : 'Date unavailable'}
                        </div>
                        <div className="text-slate-500 dark:text-slate-500">
                          First seen {formatPacificTime(job.first_seen_at)}
                        </div>
                      </td>
                      <td className="py-2.5 px-4 text-xs font-medium whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 ${decisionColor}`}>
                          {job.qual_eligible ? (
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : job.active_status === 'quarantined' ? (
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : job.baseline_suppressed ? (
                            <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <MinusCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          <span>{decisionText}</span>
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600 dark:text-slate-400">
                        {job.source_name}
                      </td>
                      <td className="py-2.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-3">
                          <a
                            href={sanitizeExternalHref(job.canonical_url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${job.title_raw} posting`}
                            className="text-slate-500 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded p-0.5"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setSelectedJob(job)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1 py-0.5"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Inspect</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Job Qualification & Deduplication Audit Modal */}
      {selectedJob && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-audit-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedJob(null);
          }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedJob.company_raw} · {selectedJob.source_name}
                </p>
                <h3
                  id="job-audit-title"
                  className="text-lg font-semibold text-slate-900 dark:text-slate-50 mt-0.5"
                >
                  {selectedJob.title_raw}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSelectedJob(null)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs border-t border-b border-slate-200 dark:border-slate-800 py-4">
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Canonical Application URL</dt>
                <dd className="mt-1 break-all">
                  <a
                    href={sanitizeExternalHref(selectedJob.canonical_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 dark:text-blue-400 hover:underline font-mono-tabular inline-flex items-center gap-1"
                  >
                    <span>{selectedJob.canonical_url}</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">
                  Identity Fingerprint (SHA-256)
                </dt>
                <dd className="mt-1 font-mono-tabular text-slate-700 dark:text-slate-300 break-all">
                  {selectedJob.identity_fingerprint}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">
                  Date Confidence &amp; Baseline Flag
                </dt>
                <dd className="mt-1 font-mono-tabular text-slate-700 dark:text-slate-300">
                  {selectedJob.date_confidence} · baseline_suppressed=
                  {selectedJob.baseline_suppressed ? 'true' : 'false'}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">
                  Location &amp; Classification
                </dt>
                <dd className="mt-1 text-slate-700 dark:text-slate-300">
                  {selectedJob.location_raw} ({selectedJob.location_class})
                </dd>
              </div>
            </dl>

            <div className="space-y-3 text-xs">
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200">Title Reasons</p>
                <p className="mt-0.5 font-mono-tabular text-slate-600 dark:text-slate-400">
                  {parseReasonArray(selectedJob.title_reasons).join(', ') || 'None'}
                </p>
              </div>
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200">Location Reasons</p>
                <p className="mt-0.5 font-mono-tabular text-slate-600 dark:text-slate-400">
                  {parseReasonArray(selectedJob.location_reasons).join(', ') || 'None'}
                </p>
              </div>
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200">
                  Freshness / Date Reasons
                </p>
                <p className="mt-0.5 font-mono-tabular text-slate-600 dark:text-slate-400">
                  {parseReasonArray(selectedJob.date_reasons).join(', ') || 'None'}
                </p>
              </div>
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200">
                  Exclusion / Review Reasons
                </p>
                <p className="mt-0.5 font-mono-tabular text-amber-700 dark:text-amber-400">
                  {[
                    ...parseReasonArray(selectedJob.exclusion_reasons),
                    ...parseReasonArray(selectedJob.review_reasons),
                  ].join(', ') || 'None'}
                </p>
              </div>
              {auditCounts && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-4 font-mono-tabular text-slate-600 dark:text-slate-400">
                  <span>Observations: {auditCounts.observations}</span>
                  <span>Evaluations: {auditCounts.qualifications}</span>
                  <span>Deliveries: {auditCounts.deliveries}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
