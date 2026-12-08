import { describe, expect, it } from 'vitest';
import { destinationEntry } from '../../src/core/logic/destination';

// Each row mirrors how a country row's status and expired flag are stored.
describe('destination entry for Chinese passports', () => {
  const cases: [string, Parameters<typeof destinationEntry>[0], 'expired' | 'unexpired' | 'none', string][] = [
    ['Mexico-like: valid U.S. visa required, expired U.S. visa', { status: 'unlocks', expired_us_visa_ok: false }, 'expired', 'needs_visa'],
    ['Mexico-like: valid U.S. visa', { status: 'unlocks', expired_us_visa_ok: false }, 'unexpired', 'ok_if_conditions'],
    ['Source silent on expired visas', { status: 'unlocks', expired_us_visa_ok: null }, 'expired', 'check'],
    ['Source explicitly accepts expired', { status: 'unlocks', expired_us_visa_ok: true }, 'expired', 'ok_if_conditions'],
    ['Bahamas-like mutual exemption, expired U.S. visa', { status: 'visa_free_anyway', expired_us_visa_ok: null }, 'expired', 'ok'],
    ['Canada-like: needs own visa', { status: 'not_unlocked', expired_us_visa_ok: false }, 'unexpired', 'needs_visa'],
    ['Unverified row', { status: 'unverified', expired_us_visa_ok: null }, 'unexpired', 'check'],
    ['No U.S. visa at all, unlock country', { status: 'unlocks', expired_us_visa_ok: false }, 'none', 'needs_visa'],
  ];
  for (const [name, c, v, want] of cases) it(name, () => expect(destinationEntry(c, v)).toBe(want));
});

describe('entries left on an unexpired visa', () => {
  const unlocks = { status: 'unlocks' as const, expired_us_visa_ok: false };
  it('a used single-entry visa is never shown as fine for an unlocks country', () => {
    expect(destinationEntry(unlocks, 'unexpired', 'single_used')).toBe('check');
  });
  it('multiple or unused single entries keep the normal answer', () => {
    expect(destinationEntry(unlocks, 'unexpired', 'multiple')).toBe('ok_if_conditions');
    expect(destinationEntry(unlocks, 'unexpired', 'single_unused')).toBe('ok_if_conditions');
  });
});
