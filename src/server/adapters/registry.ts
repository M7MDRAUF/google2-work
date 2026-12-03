import {
  AshbyAdapter,
  GreenhouseAdapter,
  JsonLdEmployerAdapter,
  LeverAdapter,
  ManualRegistryAdapter,
  SmartRecruitersAdapter,
  WorkdayCxsAdapter,
} from './atsAdapters';
import type { SourceAdapter } from './types';

const adapters = new Map<string, SourceAdapter>([
  ['greenhouse_api', new GreenhouseAdapter()],
  ['lever_api', new LeverAdapter()],
  ['ashby_api', new AshbyAdapter()],
  ['smartrecruiters_api', new SmartRecruitersAdapter()],
  ['workday_cxs', new WorkdayCxsAdapter()],
  ['jsonld_employer', new JsonLdEmployerAdapter()],
  ['icims_structured', new JsonLdEmployerAdapter()],
  ['manual_registry', new ManualRegistryAdapter()],
]);

export function getSourceAdapter(adapterKey: string): SourceAdapter {
  return adapters.get(adapterKey) ?? new ManualRegistryAdapter();
}
