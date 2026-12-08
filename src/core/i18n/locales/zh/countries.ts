import type { CountriesCopy } from '../../pages/countries';

const zh: CountriesCopy = {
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

export default zh;
