import { Activity, ExternalLink, Lock, Search } from 'lucide-react';
import { useState } from 'react';
import { sanitizeExternalHref } from '../core/security';
import type { SourceRow } from '../types/api';
import { formatPacificTime } from './formatTime';

interface SourcesViewProps {
  sources: SourceRow[];
  onToggleSource: (id: string) => Promise<void>;
  onHealthCheck: (id: string) => Promise<{ healthy: boolean; status: number; message: string }>;
}

export function SourcesView({ sources, onToggleSource, onHealthCheck }: SourcesViewProps) {
  const [filter, setFilter] = useState<'all' | 'enabled' | 'manual' | 'disabled'>('all');
  const [query, setQuery] = useState('');
  const [checkResult, setCheckResult] = useState<
    Record<string, { healthy: boolean; text: string }>
  >({});
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = sources.filter((s) => {
    if (filter === 'enabled' && !s.enabled) return false;
    if (filter === 'manual' && s.access_method !== 'manual_registry_only') return false;
    if (filter === 'disabled' && s.access_method !== 'disabled_compliance') return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        s.domain.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.robots_posture.toLowerCase().includes(q) ||
        (s.tenant_slug ?? '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCheck = async (id: string) => {
    setBusyId(id);
    try {
      const res = await onHealthCheck(id);
      setCheckResult((prev) => ({
        ...prev,
        [id]: {
          healthy: res.healthy,
          text: `${res.healthy ? 'Healthy' : 'Unavailable'} (HTTP ${res.status}): ${res.message}`,
        },
      }));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg">
          {[
            { id: 'all', label: `All (${sources.length})` },
            { id: 'enabled', label: `Enabled (${sources.filter((s) => s.enabled).length})` },
            {
              id: 'manual',
              label: `Manual Registry (${sources.filter((s) => s.access_method === 'manual_registry_only').length})`,
            },
            {
              id: 'disabled',
              label: `Compliance Disabled (${sources.filter((s) => s.access_method === 'disabled_compliance').length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as typeof filter)}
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

        <div className="relative w-full lg:w-72">
          <label htmlFor="source-search" className="sr-only">
            Search source domains
          </label>
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="source-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter domain, tenant, or SRC-ID..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-300 dark:border-slate-700 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-medium text-slate-600 dark:text-slate-400">
                <th className="py-2.5 px-4">ID &amp; Domain</th>
                <th className="py-2.5 px-4">Access Method</th>
                <th className="py-2.5 px-4">Compliance &amp; Posture</th>
                <th className="py-2.5 px-4 text-right">Jobs</th>
                <th className="py-2.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filtered.map((s) => {
                const healthNote = checkResult[s.id];
                return (
                  <tr
                    key={s.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-2.5 px-4">
                      <div className="font-medium text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                          {s.id}
                        </span>
                        <span>{s.domain}</span>
                        <a
                          href={sanitizeExternalHref(s.evidence_url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${s.domain} endpoint reference`}
                          className="text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                        {s.adapter_key}
                        {s.tenant_slug ? ` · tenant:${s.tenant_slug}` : ''}
                        {s.last_validated_at
                          ? ` · Checked ${formatPacificTime(s.last_validated_at)}`
                          : ''}
                      </div>
                    </td>
                    <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {s.access_method}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600 dark:text-slate-400 max-w-md">
                      <div>{s.robots_posture}</div>
                      {healthNote && (
                        <div
                          className={`mt-1 font-mono-tabular ${
                            healthNote.healthy
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {healthNote.text}
                        </div>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono-tabular text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {s.job_count.toLocaleString()} ({s.failure_count} err)
                    </td>
                    <td className="py-2.5 px-4 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        disabled={busyId === s.id}
                        onClick={() => handleCheck(s.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{busyId === s.id ? 'Checking...' : 'Check'}</span>
                      </button>
                      <button
                        type="button"
                        disabled={s.access_method === 'disabled_compliance'}
                        onClick={() => onToggleSource(s.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          s.enabled
                            ? 'text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                            : 'text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'
                        }`}
                      >
                        {s.access_method === 'disabled_compliance' && (
                          <Lock className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>{s.enabled ? 'Enabled' : 'Disabled'}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
