// Copy for the destination table at /countries/.
import type { Lang } from '../ui';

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

const zh: typeof en = {
  title: '有美签可以免签去哪些国家？中国护照逐国核实表',
  description: (n: number) =>
    `中国护照持有效美签可以免签或简化入境的国家，共 ${n} 个，每一行都附目的地政府官方来源和核实日期，来源冲突的标为无法核实。`,
  h1: '中国护照有美签，能去哪些国家？',
  lede: '每一行都来自目的地政府、它的使领馆或中国外交部的官方页面，并写明核实日期。官方来源互相矛盾或打不开的，我们标成“无法核实，请向使馆确认”，不猜。很多国家只认未过期、多次入境的美签。',
  search: '搜索国家',
  region: '地区',
  allRegions: '全部地区',
  status: '状态',
  allStatuses: '全部状态',
  colDestination: '国家/地区',
  colVisas: '认哪些美签',
  colExpired: '过期美签可用',
  colStay: '最长停留',
  colSource: '来源与核实日期',
  source: '来源',
  expired: { yes: '可以', no: '不可以', silent: '来源未说明' },
  na: '不适用',
  stayNotStated: '来源未说明',
  noResult: '没有符合条件的国家或地区。目前表里只有我们能找到官方来源的地方。',
  clearFilters: '清除筛选',
  toChecker: '或者去自查工具',
  openRow: '点进每个国家可以看完整条件、来源原文和核实备注。',
};

export const countriesCopy = (lang: Lang) => (lang === 'zh' ? zh : en);

/** Row count under the filters. Kept apart so the client script bundles only this. */
export const showingCount: Record<Lang, (n: number) => string> = {
  en: (n) => `Showing ${n}`,
  zh: (n) => `显示 ${n} 个`,
};
