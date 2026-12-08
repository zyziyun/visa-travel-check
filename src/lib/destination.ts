// Can a Chinese passport holder get INTO the destination? This is separate from AVR,
// which only covers the return to the U.S.
import type { Country } from '../data/countries';

export type EntryResult = 'ok' | 'ok_if_conditions' | 'needs_visa' | 'check';

export function destinationEntry(
  c: Pick<Country, 'status' | 'expired_us_visa_ok'>,
  usVisa: 'expired' | 'unexpired' | 'none',
): EntryResult {
  switch (c.status) {
    case 'visa_free_anyway':
      return 'ok';
    case 'not_unlocked':
      return 'needs_visa';
    case 'unverified':
      return 'check';
    case 'unlocks':
      if (usVisa === 'unexpired') return 'ok_if_conditions';
      if (usVisa === 'none') return 'needs_visa';
      // Expired U.S. visa: only fine when the destination's own source says so.
      if (c.expired_us_visa_ok === true) return 'ok_if_conditions';
      if (c.expired_us_visa_ok === false) return 'needs_visa';
      return 'check';
  }
}

export const ENTRY_TEXT: Record<EntryResult, { en: string; zh: string }> = {
  ok: {
    en: 'Chinese passport holders can enter without a visa. Check the stay limit below.',
    zh: '中国护照可以免签入境，注意下面的停留期限。',
  },
  ok_if_conditions: {
    en: 'Your U.S. visa can get you in, if you meet the conditions below.',
    zh: '满足下面的条件时，你的美签可以帮你入境。',
  },
  needs_visa: {
    en: 'With your U.S. visa in this state, you likely need this country’s own visa to get in.',
    zh: '以你美签现在的状态，大概率需要另办该国签证才能入境。',
  },
  check: {
    en: 'Unverified, check embassy. Official sources do not say whether this works.',
    zh: '无法核实，请向使馆确认。官方来源没有说明这种情况是否可行。',
  },
};
