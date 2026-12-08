// Pick the reader's language from data rows, so views never branch on the language themselves.
import { REGION_ZH, authorizationZh, type Country } from '../data/countries';
import { pick, type Lang } from './ui';
import type { Source } from '../data/sources';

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
/** A source's note in the reader's language. */
export const sourceNote = (x: Source, lang: Lang) => (x.note ? pick(lang, x.note, x.note_zh ?? x.note) : undefined);
const GLOSS = /^([\s\S]*?)\s*\(Gloss: ([\s\S]*)\)\s*$/;
/** The source quote. A quote in Chinese carries an English gloss: Chinese pages drop it, French
 * and Spanish pages translate it. Returns the original and the gloss separately. */
export function quote(c: Country, lang: Lang): { text: string; gloss: string | null } {
  const m = c.source_quote?.match(GLOSS);
  if (!m) return { text: c.source_quote ?? '', gloss: null };
  return { text: m[1], gloss: lang === 'zh' ? null : pick(lang, m[2], m[2]) };
}
