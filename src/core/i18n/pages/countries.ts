// Copy for the destination table at /countries/.
import type { Lang } from '../ui';
import zh from '../locales/zh/countries';
import fr from '../locales/fr/countries';
import es from '../locales/es/countries';

const en = {
  title: 'Countries a valid U.S. visa unlocks for Chinese passport holders',
  description: (n: number) =>
    `${n} destinations checked for PRC passport holders with a U.S. visa. Every row links to the destination government's own page and shows the date we verified it.`,
  h1: 'Where a U.S. visa gets a Chinese passport in',
  lede: 'Every row comes from the destination government, its embassy, or China’s foreign ministry, with the date we read it. Where official sources conflict or could not be read, the row says “unverified, check embassy” instead of guessing. Many countries only accept an unexpired, multiple-entry U.S. visa.',
  search: 'Search a country',
  region: 'Region',
  allRegions: 'All regions',
  status: 'Status',
  allStatuses: 'All statuses',
  colDestination: 'Destination',
  colVisas: 'Which U.S. visas',
  colExpired: 'Expired visa OK',
  colStay: 'Max stay',
  colSource: 'Source, verified',
  source: 'Source',
  expired: { yes: 'Yes', no: 'No', silent: 'Source silent' },
  na: 'n/a',
  stayNotStated: 'Not stated',
  noResult: 'No destination matches. The table only has places we could find an official source for.',
  clearFilters: 'Clear filters',
  toChecker: 'or go to the checker',
  openRow: 'Open a destination for the full conditions, the quote from the source and notes.',
};

export type CountriesCopy = typeof en;


export const countriesCopy = (lang: Lang): CountriesCopy => ({ en, zh, fr, es })[lang];

/** Row count under the filters. Kept apart so the client script bundles only this. */
export const showingCount: Record<Lang, (n: number) => string> = {
  en: (n) => `Showing ${n}`,
  zh: (n) => `显示 ${n} 个`,
  fr: (n) => `${n} affichées`,
  es: (n) => `Mostrando ${n}`,
};
