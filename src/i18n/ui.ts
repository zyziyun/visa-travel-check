export type Lang = 'en' | 'zh';
export const LANGS: Lang[] = ['en', 'zh'];

/** Path prefix for a language. English lives at the root. */
export const prefix = (lang: Lang) => (lang === 'zh' ? '/zh' : '');
export const href = (lang: Lang, path: string) => `${prefix(lang)}${path}`;
/** The same page in the other language. */
export const altPath = (lang: Lang, path: string) =>
  lang === 'zh' ? path.replace(/^\/zh(?=\/|$)/, '') || '/' : `/zh${path === '/' ? '/' : path}`;

export const UI = {
  en: {
    siteName: 'Visa Travel Check',
    tagline: 'Short trip abroad on an expired U.S. visa? Check before you book.',
    nav: { checker: 'Revalidation checker', countries: 'Where a U.S. visa gets you in', scenarios: 'Common cases', rules: 'Rules and sources', about: 'About' },
    langSwitch: '中文',
    disclaimerTitle: 'Not legal advice.',
    disclaimer:
      'This site summarizes official rules so you know what to ask. It is not legal advice, and border officers make the final decision. Confirm with your DSO, your employer’s immigration attorney, or the embassy before you travel.',
    verified: 'Verified',
    notVerified: 'Not machine-verified',
    source: 'Source',
    sources: 'Sources',
    lastReviewed: 'All rules last reviewed',
    verdict: {
      eligible: 'Likely eligible for automatic revalidation',
      not_eligible: 'Automatic revalidation does not cover this trip',
      check: 'Confirm before you travel',
      not_needed: 'You do not need automatic revalidation',
      not_applicable: 'Automatic revalidation is not the right tool here',
    },
    verdictShort: {
      eligible: 'Likely yes',
      not_eligible: 'No',
      check: 'Check',
      not_needed: 'Not needed',
      not_applicable: 'Not applicable',
    },
    effect: { fail: 'Blocks it', check: 'Confirm first', ok: 'Passes', info: 'Note' },
    countryStatus: {
      unlocks: 'U.S. visa unlocks entry',
      visa_free_anyway: 'Visa-free for Chinese passports anyway',
      not_unlocked: 'Needs its own visa',
      unverified: 'Unverified, check embassy',
    },
    footerNote: 'Built from primary sources only: the CFR, the Federal Register, cbp.gov, ice.gov, travel.state.gov and each destination’s own government sites.',
    privacy: 'Privacy',
    openSource: 'Source code',
  },
  zh: {
    siteName: '美签出行自查',
    tagline: '美签过期了还想去趟墨西哥、加拿大或加勒比？订票前先查一下。',
    nav: { checker: '自动重新生效自查', countries: '有美签能去哪', scenarios: '常见情况', rules: '规则与来源', about: '关于' },
    langSwitch: 'English',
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
  },
} as const;

export type UIStrings = (typeof UI)['en'];
export const t = (lang: Lang) => UI[lang] as unknown as UIStrings;

/** Choose between the two language variants of a data field. */
export const pick = <T>(lang: Lang, en: T, zh: T): T => (lang === 'zh' ? zh : en);

/** Language tag of a document, back to a Lang. Used by client scripts. */
export const langFromTag = (tag: string): Lang => (tag.startsWith('zh') ? 'zh' : 'en');

/** Locale settings that are not copy: tags for Intl and schema.org, list punctuation. */
const LOCALE = {
  en: {
    schemaLang: 'en',
    intl: 'en',
    collation: 'en',
    listSep: ', ',
    period: '.',
    firstSentence: (text: string) => text.split(/(?<=[a-z0-9]\.)\s+/)[0],
  },
  zh: {
    schemaLang: 'zh-CN',
    intl: 'zh-Hans',
    collation: 'zh-Hans-CN-u-co-pinyin',
    listSep: '、',
    period: '。',
    firstSentence: (text: string) => text.split('。')[0] + '。',
  },
};
export type Locale = (typeof LOCALE)['en'];
export const locale = (lang: Lang): Locale => LOCALE[lang];
