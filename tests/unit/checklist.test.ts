import { describe, it, expect } from 'vitest';
import { checklist } from '../../src/core/logic/checklist';
import { DEFAULT_INPUT, type AvrInput } from '../../src/core/logic/avr';
import { SOURCES } from '../../src/core/data/sources';

const ids = (over: Partial<AvrInput>) => checklist({ ...DEFAULT_INPUT, ...over }).map((i) => i.id);

describe('documents to carry', () => {
  const table: [string, Partial<AvrInput>, string[], string[]][] = [
    ['F-1 with an expired visa', {}, ['passport', 'i94', 'i20', 'expired_visa'], ['ds2019', 'i797', 'opt']],
    ['F-1 on OPT', { onOpt: 'yes' }, ['i20', 'opt'], ['employer_letter']],
    ['F-2 dependent', { status: 'F-2' }, ['i20', 'principal'], ['opt']],
    ['J-1', { status: 'J-1' }, ['ds2019'], ['i20']],
    ['J-2 dependent', { status: 'J-2' }, ['ds2019', 'principal'], ['i20']],
    ['M-1', { status: 'M-1' }, ['i20'], ['principal']],
    ['H-1B', { status: 'H-1B' }, ['i797', 'employer_letter'], ['i20', 'ds2019']],
    ['H-4', { status: 'H-4' }, ['i797'], ['employer_letter']],
    ['changed status in the U.S.', { status: 'H-1B', visaMatchesStatus: 'no' }, ['i797', 'expired_visa'], []],
    ['unexpired visa in the same class', { visaStamp: 'unexpired' }, ['passport', 'i94'], ['expired_visa']],
    ['pending extension', { pendingPetition: 'eos' }, ['i797c'], []],
  ];
  for (const [name, over, has, hasNot] of table) {
    it(name, () => {
      const got = ids(over);
      for (const h of has) expect(got, `${name} should list ${h}`).toContain(h);
      for (const h of hasNot) expect(got, `${name} should not list ${h}`).not.toContain(h);
    });
  }

  it('every item is bilingual and cites a known source', () => {
    for (const over of table.map((r) => r[1])) {
      for (const item of checklist({ ...DEFAULT_INPUT, ...over })) {
        expect(item.en.length).toBeGreaterThan(10);
        expect(item.zh.length).toBeGreaterThan(5);
        expect(item.sources.length).toBeGreaterThan(0);
        for (const s of item.sources) expect(SOURCES[s], `${item.id} cites ${s}`).toBeDefined();
      }
    }
  });
});
