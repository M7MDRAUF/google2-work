import {
  BellRing,
  Briefcase,
  Compass,
  Database,
  LayoutDashboard,
  Menu,
  Moon,
  Play,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState, type ComponentType } from 'react';
import { DeliveriesView } from './components/DeliveriesView';
import { JobsView } from './components/JobsView';
import { OverviewView } from './components/OverviewView';
import { PolicyView } from './components/PolicyView';
import { SourcesView } from './components/SourcesView';
import type {
  DashboardTab,
  DeliveryRow,
  GeographyData,
  JobRow,
  OverviewData,
  SourceRow,
  TaxonomyData,
} from './types/api';

const TAB_LABELS: Record<DashboardTab, string> = {
  overview: 'Overview',
  jobs: 'Jobs Explorer',
  sources: 'Source Registry',
  policy: 'Title & Corridor Policy',
  deliveries: 'Delivery Ledger',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sjd_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [jobs, setJobs] = useState<JobRow[]>([]);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [jobFilter, setJobFilter] = useState('all');
  const [jobLocationClass, setJobLocationClass] = useState('all');
  const [jobQuery, setJobQuery] = useState('');
  const [sources, setSources] = useState<SourceRow[]>([]);
  const [taxonomy, setTaxonomy] = useState<TaxonomyData | null>(null);
  const [geography, setGeography] = useState<GeographyData | null>(null);
  const [deliveries, setDeliveries] = useState<DeliveryRow[]>([]);
  const [deliveryConfig, setDeliveryConfig] = useState<OverviewData['notificationConfig'] | null>(
    null,
  );
  const [running, setRunning] = useState(false);
  const [bannerError, setBannerError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('sjd_theme', darkMode ? 'dark' : 'light');
    } catch {
      return;
    }
  }, [darkMode]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const loadOverview = useCallback(async () => {
    const res = await fetch('/api/overview');
    if (!res.ok) throw new Error(`Overview fetch failed (${res.status})`);
    const data = (await res.json()) as OverviewData;
    setOverview(data);
  }, []);

  const loadJobs = useCallback(async (filter: string, locationClass: string, q: string) => {
    setJobsLoading(true);
    try {
      const params = new URLSearchParams({ filter, locationClass, q, limit: '150' });
      const res = await fetch(`/api/jobs?${params.toString()}`);
      if (!res.ok) throw new Error(`Jobs fetch failed (${res.status})`);
      const data = (await res.json()) as { jobs: JobRow[] };
      setJobs(data.jobs);
    } finally {
      setJobsLoading(false);
    }
  }, []);

  const loadSources = useCallback(async () => {
    const res = await fetch('/api/sources');
    if (!res.ok) throw new Error(`Sources fetch failed (${res.status})`);
    const data = (await res.json()) as { sources: SourceRow[] };
    setSources(data.sources);
  }, []);

  const loadPolicies = useCallback(async () => {
    const [taxRes, geoRes] = await Promise.all([fetch('/api/taxonomy'), fetch('/api/geography')]);
    if (!taxRes.ok || !geoRes.ok) {
      throw new Error(`Policy fetch failed (${taxRes.status}/${geoRes.status})`);
    }
    setTaxonomy((await taxRes.json()) as TaxonomyData);
    setGeography((await geoRes.json()) as GeographyData);
  }, []);

  const loadDeliveries = useCallback(async () => {
    const res = await fetch('/api/notifications');
    if (!res.ok) throw new Error(`Deliveries fetch failed (${res.status})`);
    const data = (await res.json()) as {
      config: OverviewData['notificationConfig'];
      deliveries: DeliveryRow[];
    };
    setDeliveryConfig(data.config);
    setDeliveries(data.deliveries);
  }, []);

  useEffect(() => {
    void loadOverview().catch((e) => setBannerError(String(e)));
  }, [loadOverview]);

  useEffect(() => {
    if (activeTab === 'jobs') {
      void loadJobs(jobFilter, jobLocationClass, jobQuery).catch((e) => setBannerError(String(e)));
    }
    if (activeTab === 'sources' && sources.length === 0) {
      void loadSources().catch((e) => setBannerError(String(e)));
    }
    if (activeTab === 'policy' && (!taxonomy || !geography)) {
      void loadPolicies().catch((e) => setBannerError(String(e)));
    }
    if (activeTab === 'deliveries') {
      void loadDeliveries().catch((e) => setBannerError(String(e)));
    }
  }, [
    activeTab,
    jobFilter,
    jobLocationClass,
    jobQuery,
    loadJobs,
    loadSources,
    loadPolicies,
    loadDeliveries,
    sources.length,
    taxonomy,
    geography,
  ]);

  const handleExecuteRun = async (
    triggerType: 'activation_baseline' | 'manual',
    mode: 'live' | 'test',
  ) => {
    setRunning(true);
    setBannerError(null);
    try {
      const res = await fetch('/api/runs/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ triggerType, mode }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { reason?: string; error?: string };
        setBannerError(err.reason ?? err.error ?? `Run failed (${res.status})`);
      }
      await loadOverview();
      if (activeTab === 'jobs') await loadJobs(jobFilter, jobLocationClass, jobQuery);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : String(err));
    } finally {
      setRunning(false);
    }
  };

  const handleTogglePause = async () => {
    const res = await fetch('/api/scheduler/toggle-pause', { method: 'POST' });
    if (!res.ok) {
      setBannerError(`Scheduler toggle failed (${res.status})`);
      return;
    }
    await loadOverview();
  };

  const handleToggleSource = async (id: string) => {
    const res = await fetch(`/api/sources/${encodeURIComponent(id)}/toggle`, { method: 'POST' });
    if (res.ok) {
      await loadSources();
      await loadOverview();
    } else {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      setBannerError(err.error ?? `Source toggle failed (${res.status})`);
    }
  };

  const handleSourceHealthCheck = async (id: string) => {
    const res = await fetch(`/api/sources/${encodeURIComponent(id)}/health-check`, {
      method: 'POST',
    });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      const msg = err.error ?? `Health check failed (${res.status})`;
      setBannerError(msg);
      return { healthy: false, status: res.status, message: msg };
    }
    const data = (await res.json()) as { healthy: boolean; status: number; message: string };
    await loadSources();
    return data;
  };

  const handleToggleUsRemote = async () => {
    const res = await fetch('/api/scheduler/toggle-remote', { method: 'POST' });
    if (!res.ok) {
      setBannerError(`Remote policy toggle failed (${res.status})`);
      return;
    }
    await loadPolicies();
    await loadOverview();
  };

  const handleDrillJobs = (opts: { filter?: string; locationClass?: string; query?: string }) => {
    setJobFilter(opts.filter ?? 'all');
    setJobLocationClass(opts.locationClass ?? 'all');
    setJobQuery(opts.query ?? '');
    setActiveTab('jobs');
  };

  const navItems: Array<{
    id: DashboardTab;
    label: string;
    icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
    countText?: string;
  }> = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    {
      id: 'jobs',
      label: 'Jobs',
      icon: Briefcase,
      countText: overview ? overview.counts.totalJobs.toLocaleString() : undefined,
    },
    {
      id: 'sources',
      label: 'Sources',
      icon: Database,
      countText: overview ? `${overview.counts.enabledSources}` : undefined,
    },
    {
      id: 'policy',
      label: 'Policy',
      icon: SlidersHorizontal,
      countText: overview ? `${overview.counts.mandatoryTitles}` : undefined,
    },
    {
      id: 'deliveries',
      label: 'Deliveries',
      icon: BellRing,
      countText: overview ? `${overview.counts.deliveredCount ?? 0}` : undefined,
    },
  ];

  const baselineCompleted = overview?.activation.status === 'completed';

  const selectTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-4">
      <div className="space-y-6">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            selectTab('overview');
          }}
          className="flex items-center gap-2.5 px-2 pr-8 py-1 text-slate-900 dark:text-slate-50 font-display text-base font-semibold tracking-tight whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
        >
          <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden />
          <span>Seattle Job Discovery</span>
        </a>

        <nav aria-label="Primary" className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden />
                  <span>{item.label}</span>
                </span>
                {item.countText !== undefined && (
                  <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                    {item.countText}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
        <div className="px-2 space-y-0.5 text-xs">
          <p className="font-medium text-slate-800 dark:text-slate-200 truncate">
            Mohammad Al Batayneh
          </p>
          <p className="text-slate-500 dark:text-slate-400 font-mono-tabular">
            0 */2 * * * · America/Los_Angeles
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDarkMode((prev) => !prev)}
          className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-700/80 rounded-lg cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <span className="inline-flex items-center gap-2">
            {darkMode ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
            )}
            <span>{darkMode ? 'Light Appearance' : 'Dark Appearance'}</span>
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {/* Desktop Workspace Sidebar (256px) */}
      <aside className="hidden lg:block w-64 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Workspace Navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs lg:hidden"
        >
          <aside className="w-72 max-w-[85vw] h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 relative">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-4 right-4 p-1.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Top Breadcrumb Bar */}
        <header className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 h-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-2 -ml-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2 text-sm min-w-0">
                <span className="text-slate-500 dark:text-slate-400 hidden sm:inline whitespace-nowrap">
                  Console
                </span>
                <span
                  className="text-slate-400 dark:text-slate-600 hidden sm:inline"
                  aria-hidden="true"
                >
                  /
                </span>
                <span className="font-display font-semibold text-slate-900 dark:text-slate-50 truncate">
                  {TAB_LABELS[activeTab]}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={running}
              onClick={() =>
                handleExecuteRun(baselineCompleted ? 'manual' : 'activation_baseline', 'live')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {running
                  ? 'Running...'
                  : baselineCompleted
                    ? 'Run Discovery'
                    : 'Establish Baseline'}
              </span>
            </button>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {bannerError && (
            <div
              role="alert"
              className="mb-6 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-xl px-4 py-3 flex items-center justify-between gap-4 text-xs text-red-800 dark:text-red-300"
            >
              <span>{bannerError}</span>
              <button
                type="button"
                onClick={() => setBannerError(null)}
                className="font-medium underline shrink-0 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {!overview ? (
            <div
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 space-y-4"
              aria-busy="true"
            >
              <div className="h-6 w-72 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-4 w-96 max-w-full bg-slate-100 dark:bg-slate-800/70 rounded" />
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                <div className="h-14 bg-slate-100 dark:bg-slate-800/60 rounded" />
                <div className="h-14 bg-slate-100 dark:bg-slate-800/60 rounded" />
                <div className="h-14 bg-slate-100 dark:bg-slate-800/60 rounded" />
                <div className="h-14 bg-slate-100 dark:bg-slate-800/60 rounded" />
              </div>
            </div>
          ) : activeTab === 'overview' ? (
            <OverviewView
              data={overview}
              running={running}
              onExecuteRun={handleExecuteRun}
              onTogglePause={handleTogglePause}
              onNavigateTab={(t) => setActiveTab(t)}
              onDrillJobs={handleDrillJobs}
            />
          ) : activeTab === 'jobs' ? (
            <JobsView
              jobs={jobs}
              loading={jobsLoading}
              filter={jobFilter}
              locationClass={jobLocationClass}
              query={jobQuery}
              onFilterChange={setJobFilter}
              onLocationClassChange={setJobLocationClass}
              onQueryChange={setJobQuery}
            />
          ) : activeTab === 'sources' ? (
            <SourcesView
              sources={sources}
              onToggleSource={handleToggleSource}
              onHealthCheck={handleSourceHealthCheck}
            />
          ) : activeTab === 'policy' && taxonomy && geography ? (
            <PolicyView
              taxonomy={taxonomy}
              geography={geography}
              onToggleUsRemote={handleToggleUsRemote}
            />
          ) : activeTab === 'deliveries' ? (
            <DeliveriesView
              deliveries={deliveries}
              config={deliveryConfig ?? overview.notificationConfig}
            />
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-sm text-slate-600 dark:text-slate-400">
              Loading section data...
            </div>
          )}
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Seattle &amp; Link 1 / Link 2 Scheduled Job Discovery</span>
            <span>All timestamps stored UTC · Rendered in America/Los_Angeles</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
