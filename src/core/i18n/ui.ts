import uiZh from './locales/zh/ui';
import uiFr from './locales/fr/ui';
import uiEs from './locales/es/ui';
import { translate } from './content';

export type Lang = 'en' | 'zh' | 'fr' | 'es';
export const LANGS: Lang[] = ['en', 'zh', 'fr', 'es'];

/** Path prefix for a language. English lives at the root; the others under /zh/, /fr/, /es/. */
export const prefix = (lang: Lang) => (lang === 'en' ? '' : `/${lang}`);
export const href = (lang: Lang, path: string) => `${prefix(lang)}${path}`;
/** A path without its language prefix, e.g. /fr/countries/ to /countries/. */
export const stripLang = (path: string) => path.replace(/^\/(zh|fr|es)(?=\/|$)/, '') || '/';
/** Language of a path from its prefix. */
export const langOfPath = (path: string): Lang => (path.match(/^\/(zh|fr|es)(?=\/|$)/)?.[1] as Lang) ?? 'en';
/** Name of each language in itself, for the switcher. */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', zh: '中文', fr: 'Français', es: 'Español' };
/** BCP 47 tags for html lang and hreflang. */
export const LANG_TAGS: Record<Lang, string> = { en: 'en', zh: 'zh-CN', fr: 'fr', es: 'es' };

const en = {
  siteName: 'Visa Travel Check',
  tagline: 'Short trip abroad on an expired U.S. visa? Check before you book.',
  nav: { checker: 'Revalidation checker', countries: 'Where a U.S. visa gets you in', scenarios: 'Common cases', rules: 'Rules and sources', about: 'About' },
  langSwitch: '中文',
  langLabel: 'Language',
  skip: 'Skip to content',
  mainNav: 'Main',
  changeLog: 'Change log',
  sponsored: 'Sponsored',
  sponsoredLink: 'Sponsored link',
  affiliatePitch: 'Check whether your health plan covers you abroad. If it does not, consider travel medical cover.',
  notFoundTitle: 'Page not found',
  notFoundBody: 'The link may be old, or the page may have moved. Try one of these:',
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
};

export type UIStrings = typeof en;
const UI: Record<Lang, UIStrings> = { en, zh: uiZh, fr: uiFr, es: uiEs };

export const t = (lang: Lang): UIStrings => UI[lang];

/**
 * Choose the reader's version of a data field. Data rows carry English and Chinese written
 * from the sources; French and Spanish are translations of the English, keyed by the English text.
 */
export const pick = <T>(lang: Lang, en: T, zh: T): T => (lang === 'zh' ? zh : translate(lang, en));

/** Language tag of a document, back to a Lang. Used by client scripts. */
export const langFromTag = (tag: string): Lang => (['zh', 'fr', 'es'].find((l) => tag.startsWith(l)) as Lang) ?? 'en';

/** Locale settings that are not copy: tags for Intl and schema.org, list punctuation. */
const LOCALE: Record<Lang, { schemaLang: string; intl: string; collation: string; listSep: string; period: string; colon: string; firstSentence: (t: string) => string }> = {
  en: {
    schemaLang: 'en',
    intl: 'en',
    collation: 'en',
    listSep: ', ',
    period: '.',
    colon: ': ',
    firstSentence: (text: string) => text.split(/(?<=[a-z0-9]\.)\s+/)[0],
  },
  zh: {
    schemaLang: 'zh-CN',
    intl: 'zh-Hans',
    collation: 'zh-Hans-CN-u-co-pinyin',
    listSep: '、',
    period: '。',
    colon: '：',
    firstSentence: (text: string) => text.split('。')[0] + '。',
  },
  fr: {
    schemaLang: 'fr',
    intl: 'fr',
    collation: 'fr',
    listSep: ', ',
    period: '.',
    colon: '\u00a0: ',
    firstSentence: (text: string) => text.split(/(?<=[a-zà-ÿ0-9]\.)\s+/)[0],
  },
  es: {
    schemaLang: 'es',
    intl: 'es',
    collation: 'es',
    listSep: ', ',
    period: '.',
    colon: ': ',
    firstSentence: (text: string) => text.split(/(?<=[a-zá-úñü0-9]\.)\s+/)[0],
  },
};
export type Locale = (typeof LOCALE)['en'];
export const locale = (lang: Lang): Locale => LOCALE[lang];
