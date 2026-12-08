// Can a Chinese passport holder get INTO the destination? This is separate from AVR,
// which only covers the return to the U.S.
import type { Country } from '../data/countries';

export type EntryResult = 'ok' | 'ok_if_conditions' | 'needs_visa' | 'check';

export function destinationEntry(
  c: Pick<Country, 'status' | 'expired_us_visa_ok'>,
  usVisa: 'expired' | 'unexpired' | 'none',
  entries?: 'multiple' | 'single_unused' | 'single_used',
): EntryResult {
  switch (c.status) {
    case 'visa_free_anyway':
      return 'ok';
    case 'not_unlocked':
      return 'needs_visa';
    case 'unverified':
      return 'check';
    case 'unlocks':
      // A used single-entry visa is still unexpired, but sources such as Mexico's ask for one that
      // allows further entries, and most are silent. Never call it fine.
      if (usVisa === 'unexpired') return entries === 'single_used' ? 'check' : 'ok_if_conditions';
      if (usVisa === 'none') return 'needs_visa';
      // Expired U.S. visa: only fine when the destination's own source says so.
      if (c.expired_us_visa_ok === true) return 'ok_if_conditions';
      if (c.expired_us_visa_ok === false) return 'needs_visa';
      return 'check';
  }
}

export const ENTRY_TEXT: Record<EntryResult, { en: string; zh: string }> = {
  ok: {
    en: 'Chinese passport holders can enter without a visa. Check the stay limit.',
    zh: '中国护照可以免签入境，注意停留期限。',
  },
  ok_if_conditions: {
    en: 'Your U.S. visa can get you in, if you meet the conditions listed here.',
    zh: '满足这里列出的条件，你的美签可以帮你入境。',
  },
  needs_visa: {
    en: 'With your U.S. visa in this state, you need a visa or entry permit for {name} to get in.',
    zh: '以你美签现在的状态，得先办好{name}的签证或入境许可才能入境。',
  },
  check: {
    en: 'Unverified, check embassy. Official sources do not say whether this works.',
    zh: '无法核实，请向使馆确认。官方来源没有说明这种情况是否可行。',
  },
};

type Name = { en: string; zh: string };
/** A sentence in English and Chinese with the name filled in. `tpl` keeps the English template,
 * which is the key French and Spanish are translated from. */
export type Filled = { en: string; zh: string; tpl: string; nameEn: string };
const fill = (p: { en: string; zh: string }, name: Name): Filled => ({
  en: p.en.replace('{name}', name.en),
  zh: p.zh.replace('{name}', name.zh),
  tpl: p.en,
  nameEn: name.en,
});

/** The sentence in one language. `tr` maps English text to the reader's language for fr and es. */
export const inLang = (lang: string, f: Filled, tr: (en: string) => string) =>
  lang === 'zh' ? f.zh : lang === 'en' ? f.en : tr(f.tpl).replace('{name}', tr(f.nameEn));

/** Entry sentence with the destination's name filled in. */
export const entryText = (e: EntryResult, name: Name) => fill(ENTRY_TEXT[e], name);

/** Short badge for the entry result, named after the destination. */
export const entryTag = (e: EntryResult, name: Name) =>
  fill(
    {
      ok: { en: 'Entry allowed', zh: '可以入境' },
      ok_if_conditions: { en: 'Entry if conditions met', zh: '满足条件可入境' },
      needs_visa: { en: 'Needs a visa or permit for {name}', zh: '需要先办{name}的签证或入境许可' },
      check: { en: 'Unverified', zh: '无法核实' },
    }[e],
    name,
  );

/**
 * How a verdict is shown once the trip out is known. A return that works is never shown
 * green when the traveler cannot get into the destination. Checker and scenario pages share this.
 */
export function presentVerdict(
  verdict: string,
  entry: EntryResult | undefined,
  name: Name,
): { cls: string; text?: Filled } {
  if (verdict === 'eligible' && entry === 'needs_visa') {
    return {
      cls: 'check',
      text: fill({ en: 'Coming back likely works, but you need a visa or entry permit for {name} first', zh: '回美国大概率没问题，但去{name}要先办签证或入境许可' }, name),
    };
  }
  return { cls: verdict };
}

/** The compact entry data the checker needs, in one language. */
export interface DestEntry {
  slug: string;
  name: string;
  status: 'unlocks' | 'visa_free_anyway' | 'not_unlocked' | 'unverified';
  expiredOk: boolean | null;
  expires?: string;
  text: string;
  verified: string;
  sourceUrl: string;
  sourceName: string;
  applyUrl?: string;
  timesUrl?: string;
}

const today = () => new Date().toISOString().slice(0, 10);

/** A rule past its own end date is treated as unverified in the browser too, even before the next build. */
export const liveStatus = (d: Pick<DestEntry, 'status' | 'expires'>, now = today()) =>
  d.expires && d.expires < now ? 'unverified' : d.status;

