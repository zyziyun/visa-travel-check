import type { UIStrings } from '../../ui';

const zh: UIStrings = {
  siteName: '美签出行自查',
  tagline: '美签过期了还想去趟墨西哥、加拿大或加勒比？订票前先查一下。',
  nav: { checker: '自动重新生效自查', countries: '有美签能去哪', scenarios: '常见情况', rules: '规则与来源', about: '关于' },
  langSwitch: 'English',
  langLabel: '语言',
  skip: '跳到正文',
  mainNav: '主导航',
  changeLog: '变更记录',
  sponsored: '赞助',
  sponsoredLink: '赞助链接',
  affiliatePitch: '出境前先确认你的医保在国外是否报销。如果不报销，可以考虑买一份旅行医疗险。',
  notFoundTitle: '页面不存在',
  notFoundBody: '链接可能过期了，或者页面换了地址。可以试试这些：',
  disclaimerTitle: '不构成法律意见。',
  disclaimer:
    '本站整理官方规定，帮你弄清楚该问什么。它不是法律意见，能否入境由边境官员最终决定。出行前请和学校 DSO、雇主的移民律师或使馆确认。',
  verified: '核实于',
  notVerified: '未能自动核实',
  source: '来源',
  sources: '来源',
  lastReviewed: '全部规则最近复核',
  verdict: {
    eligible: '大概率可以使用自动重新生效',
    not_eligible: '这趟行程不适用自动重新生效',
    check: '出行前需要先确认',
    not_needed: '你不需要自动重新生效',
    not_applicable: '这种情况用不上自动重新生效',
  },
  verdictShort: {
    eligible: '大概率可以',
    not_eligible: '不可以',
    check: '需确认',
    not_needed: '不需要',
    not_applicable: '不适用',
  },
  effect: { fail: '不符合', check: '需要先确认', ok: '符合', info: '说明' },
  countryStatus: {
    unlocks: '持美签可入境',
    visa_free_anyway: '中国护照本来就免签',
    not_unlocked: '需要办当地签证',
    unverified: '无法核实，请向使馆确认',
  },
  footerNote: '只使用一手来源：美国联邦法规、联邦公报、cbp.gov、ice.gov、travel.state.gov，以及各目的地政府自己的网站。',
  privacy: '隐私',
  openSource: '源代码',
};

export default zh;
