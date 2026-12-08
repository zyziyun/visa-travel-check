import raw from './countries.json';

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
  source_quote: string;
  second_source_url: string | null;
  verified_date: string;
  notes: string;
  /** Date the rule itself lapses, if the source gives one. */
  expires?: string;
}

// A rule past its stated end date is shown as unverified on the next build,
// so a stale "unlocks" can never outlive the source that granted it.
const today = new Date().toISOString().slice(0, 10);
const lapse = (c: Country): Country =>
  c.expires && c.expires < today
    ? {
        ...c,
        status: 'unverified',
        conditions_en: `The rule below lapsed on ${c.expires}. Unverified, check embassy for any renewal. ${c.conditions_en}`,
        conditions_zh: `下面这条规定已于 ${c.expires} 到期。无法核实是否续期，请向使馆确认。${c.conditions_zh}`,
      }
    : c;

export const COUNTRIES: Country[] = (raw as Country[]).map(lapse).sort((a, b) => a.country.localeCompare(b.country));

export const REGION_ZH: Record<string, string> = {
  Americas: '美洲',
  Caribbean: '加勒比',
  Europe: '欧洲',
  'Middle East': '中东',
  Asia: '亚洲',
};

export const getCountry = (slug: string) => COUNTRIES.find((c) => c.slug === slug);
