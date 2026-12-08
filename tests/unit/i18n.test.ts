import { describe, it, expect } from 'vitest';
import { writeFileSync, mkdirSync } from 'node:fs';
import { catalog } from '../i18n/catalog';
import frEngine from '../../src/core/i18n/content/fr/engine.json';
import frSite from '../../src/core/i18n/content/fr/site.json';
import esEngine from '../../src/core/i18n/content/es/engine.json';
import esSite from '../../src/core/i18n/content/es/site.json';

const cat = catalog();

// `WRITE_I18N=1 npx vitest run tests/unit/i18n.test.ts` writes the English source lists for translators.
if (process.env.WRITE_I18N) {
  mkdirSync('research/i18n', { recursive: true });
  writeFileSync('research/i18n/engine.en.json', JSON.stringify(cat.engine, null, 2) + '\n');
  writeFileSync('research/i18n/site.en.json', JSON.stringify(cat.site, null, 2) + '\n');
}

const maps = { fr: { engine: frEngine, site: frSite }, es: { engine: esEngine, site: esSite } } as Record<string, Record<'engine' | 'site', Record<string, string>>>;

describe.each(['fr', 'es'])('%s translations', (lang) => {
  for (const part of ['engine', 'site'] as const) {
    it(`cover every English ${part} string`, () => {
      const missing = cat[part].filter((s) => !maps[lang][part][s]);
      expect(missing.slice(0, 5), `${missing.length} ${part} strings have no ${lang} entry`).toEqual([]);
    });
    it(`keep {name} placeholders and have no em-dash in ${part}`, () => {
      for (const [en, tr] of Object.entries(maps[lang][part])) {
        if (en.includes('{name}')) expect(tr, en).toContain('{name}');
        expect(tr, en).not.toMatch(/—/);
      }
    });
  }
});
