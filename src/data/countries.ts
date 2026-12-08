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

export const COUNTRIES: Country[] = (raw as Country[]).slice().sort((a, b) => a.country.localeCompare(b.country));

export const REGION_ZH: Record<string, string> = {
  Americas: '美洲',
  Caribbean: '加勒比',
  Europe: '欧洲',
  'Middle East': '中东',
  Asia: '亚洲',
};

export const getCountry = (slug: string) => COUNTRIES.find((c) => c.slug === slug);
