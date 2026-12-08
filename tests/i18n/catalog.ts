// Every English data string the site can show, grouped the way the translation files are split.
// Engine text (reasons, checklist, destination sentences, place names) goes to engine.json because
// the checker needs it in the browser; scenarios, countries and the change log go to site.json.
import { readFileSync } from 'node:fs';
import { SCENARIOS } from '../../src/core/data/scenarios';
import { LAPSE_EN, REGION_ZH } from '../../src/core/data/countries';
import { CHANGES } from '../../src/core/data/changes';
import { ADJACENT_ISLANDS, CONTIGUOUS, CUBA, OTHER_DESTINATION, US_TERRITORIES } from '../../src/core/data/avr-data';
import raw from '../../src/core/data/countries.json';
import { SOURCES } from '../../src/core/data/sources';

const literals = (block: string) => [...block.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replace(/\\'/g, "'"));

/** English strings in `en:` fields of a source file, including both arms of a ternary. */
function enFields(file: string): string[] {
  const src = readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8');
  const out: string[] = [];
  for (const m of src.matchAll(/\ben:\s*((?:'(?:[^'\\]|\\.)*'|[^';{}])*?),?\s*zh:/g)) out.push(...literals(m[1]));
  return out.filter((s) => /[A-Za-z]/.test(s));
}

const strings = (v: unknown, out: string[] = []): string[] => {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (k !== 'sources') strings(x, out);
  return out;
};

export function catalog() {
  const places = [...CONTIGUOUS, ...ADJACENT_ISLANDS, CUBA, OTHER_DESTINATION, ...US_TERRITORIES].map((p) => p.en);
  const engine = [...enFields('src/core/logic/avr.ts'), ...enFields('src/core/logic/checklist.ts'), ...enFields('src/core/logic/destination.ts'), ...places];
  const rows = raw as { country: string; conditions_en: string; max_stay: string | null; us_visa_types: string | null; max_stay_note?: string; authorization: { name: string; fee: string | null } | null; source_name: string; source_quote: string | null }[];
  const site = [
    ...SCENARIOS.flatMap((s) => strings(s.en)),
    ...rows.flatMap((c) => [c.country, c.conditions_en, c.max_stay, c.us_visa_types, c.max_stay_note, c.authorization?.name, c.authorization?.fee, c.source_name, c.source_quote?.match(/\(Gloss: ([\s\S]*)\)\s*$/)?.[1]]),
    ...Object.values(SOURCES).map((x) => x.note),
    LAPSE_EN,
    ...Object.keys(REGION_ZH),
    ...CHANGES.map((c) => c.en),
  ];
  const clean = (a: (string | null | undefined)[]) => [...new Set(a.filter((s): s is string => !!s && /[A-Za-z]/.test(s) && !/^([a-z0-9_]+|\{name\})$/.test(s)))];
  const e = clean(engine);
  return { engine: e, site: clean(site).filter((s) => !e.includes(s)) };
}
