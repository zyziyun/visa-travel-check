import { describe, it, expect } from 'vitest';
import { lapse, COUNTRIES, type Country } from '../../src/core/data/countries';
import { liveStatus } from '../../src/core/logic/destination';

const row = { ...COUNTRIES.find((c) => c.status === 'unlocks')!, expires: '2026-12-31' } as Country;

describe('rules with an end date', () => {
  it('stay as they are up to and on the end date', () => {
    expect(lapse(row, '2026-12-30').status).toBe('unlocks');
    expect(lapse(row, '2026-12-31').status).toBe('unlocks');
  });
  it('turn unverified the day after, with a note in both languages', () => {
    const out = lapse(row, '2027-01-01');
    expect(out.status).toBe('unverified');
    expect(out.conditions_en).toMatch(/lapsed on 2026-12-31/);
    expect(out.conditions_zh).toMatch(/2026-12-31 到期/);
  });
  it('rows without an end date never lapse', () => {
    const { expires: _, ...plain } = row;
    expect(lapse(plain as Country, '2099-01-01').status).toBe('unlocks');
  });
  it('the browser check agrees with the build check', () => {
    expect(liveStatus({ status: 'unlocks', expires: '2026-12-31' }, '2026-12-31')).toBe('unlocks');
    expect(liveStatus({ status: 'unlocks', expires: '2026-12-31' }, '2027-01-01')).toBe('unverified');
    expect(liveStatus({ status: 'visa_free_anyway' }, '2099-01-01')).toBe('visa_free_anyway');
  });
});
