// Pick the reader's language from data rows, so views never branch on the language themselves.
import { REGION_ZH, authorizationZh, type Country } from '../data/countries';
import { pick, type Lang } from './ui';

export const countryName = (c: Country, lang: Lang) => pick(lang, c.country, c.nameZh);
export const regionName = (region: string, lang: Lang) => pick(lang, region, REGION_ZH[region] ?? region);
export const conditions = (c: Country, lang: Lang) => pick(lang, c.conditions_en, c.conditions_zh);
export const visaTypes = (c: Country, lang: Lang) => pick(lang, c.us_visa_types, c.us_visa_types_zh ?? c.us_visa_types);
export const maxStay = (c: Country, lang: Lang) => pick(lang, c.max_stay, c.max_stay_zh ?? c.max_stay);
/** The stay, or the reason the source gives none. */
export const stayOrNote = (c: Country, lang: Lang) =>
  maxStay(c, lang) ?? (c.max_stay_note ? pick(lang, c.max_stay_note, c.max_stay_note_zh ?? c.max_stay_note) : null);
/** Chinese source name when the dataset has one, else the original. */
export const sourceName = (c: Country, lang: Lang) => pick(lang, c.source_name, c.source_name_zh || c.source_name);
/** Name and fee of the pre-arrival form or visa, in the reader's language. */
export const authorization = (c: Country, lang: Lang) =>
  c.authorization && { name: pick(lang, c.authorization.name, authorizationZh(c.authorization.name)), fee: c.authorization.fee ? pick(lang, c.authorization.fee, authorizationZh(c.authorization.fee)) : null, url: c.authorization.url };
