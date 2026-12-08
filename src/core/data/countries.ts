import raw from './countries.json';
import zhTerms from './countries_zh.json';
import { ADJACENT_ISLANDS } from './avr-data';
import type { DestEntry } from '../logic/destination';
import { pick, type Lang } from '../i18n/ui';

export type CountryStatus = 'unlocks' | 'visa_free_anyway' | 'not_unlocked' | 'unverified';

export interface Country {
  country: string;
  nameZh: string;
  slug: string;
  region: string;
  status: CountryStatus;
  us_visa_types: string | null;
  conditions_en: string;
  conditions_zh: string;
  max_stay: string | null;
  authorization: { name: string; url: string; fee: string | null } | null;
  expired_us_visa_ok: boolean | null;
  source_url: string;
  source_name: string;
  source_quote: string | null;
  second_source_url: string | null;
  verified_date: string;
  notes: string;
  /** Date the rule itself lapses, if the source gives one. */
  expires?: string;
  /** Passport these entry rules are for. Every row today is for PRC ordinary passports. */
  passport: 'CN';
  source_name_zh?: string;
  max_stay_note?: string | null;
  /** Official page to apply for the destination's visa, and its processing times, when the row has them. */
  apply_url?: string;
  times_url?: string;
  max_stay_zh?: string | null;
  max_stay_note_zh?: string | null;
  us_visa_types_zh?: string | null;
}

// A rule past its stated end date is shown as unverified on the next build,
// so a stale "unlocks" can never outlive the source that granted it.
const today = new Date().toISOString().slice(0, 10);
/** English lapse note; translations key on this template with {date}. */
export const LAPSE_EN = 'The rule below lapsed on {date}. Unverified, check embassy for any renewal.';

export const lapse = (c: Country, now: string = today): Country =>
  c.expires && c.expires < now
    ? {
        ...c,
        status: 'unverified',
        conditions_en: `${LAPSE_EN.replace('{date}', c.expires)} ${c.conditions_en}`,
        conditions_zh: `下面这条规定已于 ${c.expires} 到期。无法核实是否续期，请向使馆确认。${c.conditions_zh}`,
      }
    : c;

const ZH = zhTerms as { max_stay: Record<string, string>; us_visa_types: Record<string, string>; max_stay_note?: Record<string, string>; authorization: Record<string, string> };
/** Chinese for an authorization name or fee, keyed on the English. */
export const authorizationZh = (en: string) => ZH.authorization[en] ?? en;
const withZh = (c: Country): Country => ({
  ...c,
  max_stay_zh: c.max_stay ? ZH.max_stay[c.max_stay] ?? null : null,
  max_stay_note_zh: c.max_stay_note ? ZH.max_stay_note?.[c.max_stay_note] ?? null : null,
  us_visa_types_zh: c.us_visa_types ? ZH.us_visa_types[c.us_visa_types] ?? null : null,
});

export const COUNTRIES: Country[] = (raw as Omit<Country, 'passport'>[]).map((c) => ({ ...c, passport: 'CN' as const })).map(withZh).map((c) => lapse(c)).sort((a, b) => a.country.localeCompare(b.country));

export const REGION_ZH: Record<string, string> = {
  Americas: '美洲',
  Caribbean: '加勒比',
  Europe: '欧洲',
  'Middle East': '中东',
  Africa: '非洲',
  Asia: '亚洲',
};

export const getCountry = (slug: string, passport: Country['passport'] = 'CN') => COUNTRIES.find((c) => c.slug === slug && c.passport === passport);

/** Checker destination id to country row, for every place the checker offers that has a row. */
export const DEST_PAGE: Record<string, string> = {
  canada: 'canada',
  mexico: 'mexico',
  ...Object.fromEntries(ADJACENT_ISLANDS.filter((i) => i.countryPage).map((i) => [i.id, i.countryPage!])),
};

/** The compact entry data the checker needs in the browser, in one language. */
export function destEntryFor(lang: Lang): Record<string, DestEntry> {
  const out: Record<string, DestEntry> = {};
  for (const [dest, slug] of Object.entries(DEST_PAGE)) {
    const c = getCountry(slug);
    if (!c) continue;
    out[dest] = {
      slug,
      name: pick(lang, c.country, c.nameZh),
      status: c.status,
      expiredOk: c.expired_us_visa_ok,
      expires: c.expires,
      text: pick(lang, c.conditions_en, c.conditions_zh),
      verified: c.verified_date,
      sourceUrl: c.source_url,
      applyUrl: c.apply_url,
      timesUrl: c.times_url,
      sourceName: lang === 'zh' && c.source_name_zh ? c.source_name_zh : c.source_name,
    };
  }
  return out;
}
