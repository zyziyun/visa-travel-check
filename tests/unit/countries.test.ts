import { describe, expect, it } from 'vitest';
import { COUNTRIES } from '../../src/core/data/countries';

describe('country rows', () => {
  it('every row has a source and a verified date', () => {
    for (const c of COUNTRIES) {
      expect(c.source_url, c.slug).toMatch(/^https:\/\//);
      expect(c.verified_date, c.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
  it('every max stay and visa-type text has a Chinese version', () => {
    for (const c of COUNTRIES) {
      if (c.max_stay) expect(c.max_stay_zh, c.slug).toBeTruthy();
      if (c.us_visa_types) expect(c.us_visa_types_zh, c.slug).toBeTruthy();
    }
  });
});
