import { describe, expect, it } from 'vitest';
import { SCENARIOS, scenarioCase } from '../../src/core/data/scenarios';
import { SOURCES } from '../../src/core/data/sources';
import { COUNTRIES } from '../../src/core/data/countries';
import { withDefaults } from '../../src/core/data/avr-cases';
import { evaluate } from '../../src/core/logic/avr';

const words = (xs: string[]) => xs.join(' ').split(/\s+/).filter(Boolean).length;
const BANNED = /navigate|seamless|crucial|it's important to note|delve/i;

describe('scenario pages', () => {
  it('have unique slugs', () => {
    expect(new Set(SCENARIOS.map((s) => s.slug)).size).toBe(SCENARIOS.length);
  });

  for (const sc of SCENARIOS) {
    it(`${sc.slug}: case, country, steps and FAQ are well formed`, () => {
      const c = scenarioCase(sc);
      expect(evaluate(withDefaults(c)).verdict).toBe(c.verdict);
      if (sc.country) expect(COUNTRIES.find((x) => x.slug === sc.country), sc.country).toBeDefined();
      for (const lang of ['en', 'zh'] as const) {
        const L = sc[lang];
        expect(L.steps.length, `${lang} steps`).toBeGreaterThanOrEqual(4);
        expect(L.steps.length, `${lang} steps`).toBeLessThanOrEqual(7);
        expect(L.faq.length, `${lang} faq`).toBeGreaterThanOrEqual(2);
        expect(L.faq.length, `${lang} faq`).toBeLessThanOrEqual(4);
        const texts = [...L.steps.map((x) => x.text), ...L.faq.flatMap((x) => [x.q, x.a])];
        for (const t of texts) {
          expect(t).not.toMatch(/[—–]/);
          expect(t).not.toMatch(BANNED);
        }
        for (const id of [...L.steps, ...L.faq].flatMap((x) => x.sources)) expect(SOURCES[id], id).toBeDefined();
        for (const q of L.faq) expect(q.sources.length, q.q).toBeGreaterThan(0);
      }
      expect(sc.en.steps.length).toBe(sc.zh.steps.length);
      expect(sc.en.faq.length).toBe(sc.zh.faq.length);
      const n = words(sc.en.steps.map((x) => x.text));
      expect(n, 'English step words').toBeGreaterThanOrEqual(150);
      expect(n, 'English step words').toBeLessThanOrEqual(300);
    });
  }
});
