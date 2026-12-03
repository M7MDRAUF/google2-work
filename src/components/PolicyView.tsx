import { CheckCircle2, MapPin, Search, XCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { GeographyData, TaxonomyData } from '../types/api';

interface PolicyViewProps {
  taxonomy: TaxonomyData;
  geography: GeographyData;
  onToggleUsRemote: () => Promise<void>;
}

interface SandboxResult {
  titleResult: {
    matched: boolean;
    normalizedTitle: string;
    matchedSeed: string | null;
    titleReasons: string[];
    exclusionReasons: string[];
  };
  geographyResult: {
    matched: boolean;
    locationClass: string;
    matchedMunicipality: string | null;
    matchedStation: string | null;
    locationReasons: string[];
    exclusionReasons: string[];
  };
}

const TEST_PRESETS = [
  {
    label: 'Unicode New Grad + Bellevue',
    title: 'Software Engineer – New Grad',
    location: 'Bellevue Downtown, WA',
  },
  {
    label: 'Req ID SWE I + Shoreline Station',
    title: 'Software Engineer I (Req #2026-II)',
    location: 'Shoreline N / 185th, WA',
  },
  {
    label: 'MTS I + Redmond Technology',
    title: 'Member of Technical Staff I',
    location: 'Redmond Technology',
  },
  {
    label: 'DC False-Positive Guard',
    title: 'Senior Software Engineer',
    location: 'Washington, DC',
  },
];

export function PolicyView({ taxonomy, geography, onToggleUsRemote }: PolicyViewProps) {
  const [testTitle, setTestTitle] = useState('Software Engineer – New Grad');
  const [testLocation, setTestLocation] = useState('Bellevue Downtown, WA');
  const [titleSearch, setTitleSearch] = useState('');
  const [sandbox, setSandbox] = useState<SandboxResult | null>(null);
  const [evaluating, setEvaluating] = useState(false);

  const runEval = async (title: string, location: string) => {
    setEvaluating(true);
    try {
      const res = await fetch('/api/taxonomy/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, location }),
      });
      if (res.ok) {
        setSandbox((await res.json()) as SandboxResult);
      }
    } finally {
      setEvaluating(false);
    }
  };

  const handleEvaluate = async (e: FormEvent) => {
    e.preventDefault();
    await runEval(testTitle, testLocation);
  };

  const link1 = geography.stations.filter((s) => s.line === 'Link 1');
  const link2 = geography.stations.filter((s) => s.line === 'Link 2');

  const filteredTitles = titleSearch.trim()
    ? taxonomy.titles.filter((t) => t.toLowerCase().includes(titleSearch.trim().toLowerCase()))
    : taxonomy.titles;

  return (
    <div className="space-y-6">
      {/* Live Qualification Sandbox */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              Title &amp; Geography Qualification Tester
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Test Unicode dashes, abbreviations, Link 1 / Link 2 stations, and false-positive
              guards directly against the backend engine.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleUsRemote}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            US-Wide Remote: {geography.allowUsRemote ? 'Allowed' : 'Disabled'}
          </button>
        </div>

        {/* One-click Preset Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {TEST_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setTestTitle(preset.title);
                setTestLocation(preset.location);
                void runEval(preset.title, preset.location);
              }}
              className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleEvaluate}
          className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
        >
          <div className="md:col-span-5">
            <label
              htmlFor="sandbox-title"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Job Title
            </label>
            <input
              id="sandbox-title"
              type="text"
              value={testTitle}
              onChange={(e) => setTestTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
          <div className="md:col-span-5">
            <label
              htmlFor="sandbox-location"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Location String
            </label>
            <input
              id="sandbox-location"
              type="text"
              value={testLocation}
              onChange={(e) => setTestLocation(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={evaluating}
              className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
            >
              {evaluating ? 'Testing...' : 'Evaluate'}
            </button>
          </div>
        </form>

        {sandbox && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-1">
              <p className="font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-1.5">
                {sandbox.titleResult.matched ? (
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle className="w-4 h-4 text-red-700 dark:text-red-400" aria-hidden="true" />
                )}
                <span>
                  Title Verdict:{' '}
                  <span
                    className={
                      sandbox.titleResult.matched
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-700 dark:text-red-400'
                    }
                  >
                    {sandbox.titleResult.matched ? 'Matched' : 'Rejected'}
                  </span>
                </span>
              </p>
              <p className="font-mono-tabular text-slate-600 dark:text-slate-400">
                Normalized: {sandbox.titleResult.normalizedTitle}
              </p>
              <p className="font-mono-tabular text-slate-600 dark:text-slate-400">
                Reasons:{' '}
                {[
                  ...sandbox.titleResult.titleReasons,
                  ...sandbox.titleResult.exclusionReasons,
                ].join(', ')}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-1.5">
                {sandbox.geographyResult.matched ? (
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle className="w-4 h-4 text-red-700 dark:text-red-400" aria-hidden="true" />
                )}
                <span>
                  Geography Verdict:{' '}
                  <span
                    className={
                      sandbox.geographyResult.matched
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-red-700 dark:text-red-400'
                    }
                  >
                    {sandbox.geographyResult.matched ? 'Matched' : 'Excluded'} (
                    {sandbox.geographyResult.locationClass})
                  </span>
                </span>
              </p>
              <p className="font-mono-tabular text-slate-600 dark:text-slate-400">
                Municipality: {sandbox.geographyResult.matchedMunicipality ?? 'None'} · Station:{' '}
                {sandbox.geographyResult.matchedStation ?? 'None'}
              </p>
              <p className="font-mono-tabular text-slate-600 dark:text-slate-400">
                Reasons:{' '}
                {[
                  ...sandbox.geographyResult.locationReasons,
                  ...sandbox.geographyResult.exclusionReasons,
                ].join(', ')}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Link 1 & Link 2 Corridor Coverage */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            Sound Transit Link 1 &amp; Link 2 Corridor Anchors ({geography.stations.length}{' '}
            stations)
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
            Core municipalities: {geography.coreCities.join(', ')} · Adjacent King/Snohomish
            municipalities: {geography.adjacentMunicipalities.join(', ')}. Click any station below
            to test it directly in the Qualification Sandbox.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-200 dark:border-slate-800">
              Link 1 Corridor ({link1.length} anchors)
            </h3>
            <ul className="mt-2 divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
              {link1.map((s) => (
                <li key={s.name}>
                  <button
                    type="button"
                    onClick={() => {
                      setTestLocation(s.name);
                      void runEval(testTitle, s.name);
                    }}
                    className="w-full py-1.5 px-1 -mx-1 flex items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded cursor-pointer transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                      <MapPin
                        className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{s.name}</span>
                    </span>
                    <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                      {s.municipality}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-800 dark:text-slate-200 pb-2 border-b border-slate-200 dark:border-slate-800">
              Link 2 Corridor ({link2.length} anchors)
            </h3>
            <ul className="mt-2 divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
              {link2.map((s) => (
                <li key={s.name}>
                  <button
                    type="button"
                    onClick={() => {
                      setTestLocation(s.name);
                      void runEval(testTitle, s.name);
                    }}
                    className="w-full py-1.5 px-1 -mx-1 flex items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded cursor-pointer transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                      <MapPin
                        className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{s.name}</span>
                    </span>
                    <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                      {s.municipality}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Filterable 86 Mandatory Title Variants */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            Mandatory Early-Career Title Taxonomy ({filteredTitles.length} / {taxonomy.count} ·{' '}
            {taxonomy.version})
          </h2>
          <div className="relative sm:w-64">
            <label htmlFor="taxonomy-filter" className="sr-only">
              Filter mandatory titles
            </label>
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="taxonomy-filter"
              type="search"
              value={titleSearch}
              onChange={(e) => setTitleSearch(e.target.value)}
              placeholder="Filter 86 target titles..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>
        </div>
        <ol className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside">
          {filteredTitles.map((title) => (
            <li key={title} className="truncate" title={title}>
              {title}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
