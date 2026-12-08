// French and Spanish versions of the data written in English: engine reasons, checklist items,
// destination answers, scenarios, country conditions and names, and the change log.
// Each file maps the exact English text to its translation. engine.json holds what the
// checker needs in the browser, site.json the rest, so the browser only loads the first. tests/unit/i18n.test.ts fails
// when any English string the site can show has no entry, so nothing falls back silently.
import frEngine from './content/fr/engine.json';
import frSite from './content/fr/site.json';
import esEngine from './content/es/engine.json';
import esSite from './content/es/site.json';
import type { Lang } from './ui';

type Map = Record<string, string>;
const LAPSE_TPL = 'The rule below lapsed on {date}. Unverified, check embassy for any renewal.';
const LAPSED = /^The rule below lapsed on (\d{4}-\d{2}-\d{2})\. Unverified, check embassy for any renewal\. ([\s\S]*)$/;
export const ENGINE_MAPS: Partial<Record<Lang, Map>> = { fr: frEngine as Map, es: esEngine as Map };
const MAPS: Partial<Record<Lang, Map>> = { fr: { ...(frSite as Map), ...(frEngine as Map) }, es: { ...(esSite as Map), ...(esEngine as Map) } };

/** The translation of an English data string, or the input unchanged for en and zh. */
export function translate<T>(lang: Lang, en: T): T {
  const map = MAPS[lang];
  if (!map || typeof en !== 'string') return en;
  if (map[en]) return map[en] as T;
  // A lapsed rule is the lapse note plus the original conditions; translate the two parts.
  const m = en.match(LAPSED);
  if (m && map[LAPSE_TPL]) return `${map[LAPSE_TPL].replace('{date}', m[1])} ${map[m[2]] ?? m[2]}` as T;
  return en;
}

/** Translates every string inside a plain object or array. */
export function translateDeep<T>(lang: Lang, value: T): T {
  if (!MAPS[lang]) return value;
  if (typeof value === 'string') return translate(lang, value);
  if (Array.isArray(value)) return value.map((v) => translateDeep(lang, v)) as T;
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === 'sources' ? v : translateDeep(lang, v)])) as T;
  return value;
}

/** A translator bound to one language, for helpers that take one. */
export const trFor = (lang: Lang) => (en: string) => translate(lang, en);

export const hasTranslation = (lang: Lang, en: string) => !!MAPS[lang]?.[en];
