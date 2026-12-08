import { describe, expect, it } from 'vitest';
import { evaluate } from '../../src/core/logic/avr';
import { SOURCES } from '../../src/core/data/sources';
import { CASES, withDefaults } from '../../src/core/data/avr-cases';

describe('AVR truth table', () => {
  it('has at least 25 sourced cases', () => {
    expect(CASES.length).toBeGreaterThanOrEqual(25);
    for (const c of CASES) expect(c.basis.length).toBeGreaterThan(5);
  });

  for (const c of CASES) {
    it(`${c.verdict}: ${c.name}`, () => {
      const r = evaluate(withDefaults(c));
      expect(r.verdict).toBe(c.verdict);
      const ids = r.reasons.map((x) => x.id);
      for (const id of c.reasons) expect(ids).toContain(id);
    });
  }
});

describe('every reason is sourced and bilingual', () => {
  it('cites known sources and has both languages', () => {
    for (const c of CASES) {
      for (const r of evaluate(withDefaults(c)).reasons) {
        expect(r.sources.length, r.id).toBeGreaterThan(0);
        for (const s of r.sources) expect(SOURCES[s], `${r.id} -> ${s}`).toBeDefined();
        expect(r.en.length).toBeGreaterThan(10);
        expect(r.zh.length).toBeGreaterThan(5);
      }
    }
  });

  it('copy has no em dashes', () => {
    for (const c of CASES) {
      for (const r of evaluate(withDefaults(c)).reasons) {
        expect(r.en).not.toMatch(/[—–]/);
        expect(r.zh).not.toMatch(/[—–]/);
      }
    }
  });
});
