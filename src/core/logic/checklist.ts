// Documents to carry for an automatic revalidation trip. Each item is sourced.
import type { AvrInput } from './avr';

export interface ChecklistItem {
  id: string;
  en: string;
  zh: string;
  sources: string[];
}

export function checklist(input: AvrInput): ChecklistItem[] {
  const items: ChecklistItem[] = [
    {
      id: 'passport',
      en: 'A valid passport. The general rule asks for six months of validity past your stay unless your country is on the State Department exception list, and CBP will not admit you past the printed expiry date, so renew first if it has less than six months left. If your old visa is in an expired passport, bring both passports.',
      zh: '有效的护照。一般规定要求护照比停留期多出六个月有效期，除非你的国家在国务院的六个月名单上，中国大陆不在；CBP 给的停留期也不会超过护照上印的到期日，所以剩余有效期不足六个月的话，最好先换护照。如果旧签证在过期护照里，两本护照都带上。',
      sources: ['cfr22_41_112d', 'cfr8_214_1a3', 'fam_403_9'],
    },
    {
      id: 'i94',
      en: 'Your most recent I-94 record. A printout from the CBP I-94 website works.',
      zh: '最新的 I-94 记录，可以从 CBP 的 I-94 网站打印。',
      sources: ['cfr22_41_112d', 'cbp_carrier_guide'],
    },
  ];
  const s = input.status;
  const WORK = ['H-1B', 'H-4', 'L-1', 'L-2', 'O-1', 'E'];
  if (input.visaMatchesStatus === 'no' || WORK.includes(s)) {
    items.push({
      id: 'i797',
      en: input.visaMatchesStatus === 'no'
        ? 'The I-797 approval notice for your change of status. It is how the officer sees that your old visa now counts in your new classification.'
        : 'Your current I-797 approval notice.',
      zh: input.visaMatchesStatus === 'no'
        ? '转换身份的 I-797 批准通知。官员靠它确认你的旧签证现在按新类别算。'
        : '现在身份的 I-797 批准通知。',
      sources: ['cfr22_41_112d'],
    });
    if (['H-1B', 'L-1', 'O-1', 'E'].includes(s)) {
      items.push({
        id: 'employer_letter',
        en: 'A recent letter from your employer confirming your job, and recent pay stubs. No rule requires these, but they help show you are resuming your status.',
        zh: '雇主近期开的在职证明和最近的工资单。规定没有要求这些材料，但它们有助于证明你回来后继续这个身份。',
        sources: ['cfr22_41_112d'],
      });
    }
  }
  if (s === 'F-1' || s === 'F-2' || s === 'M-1' || s === 'M-2') {
    items.push({
      id: 'i20',
      en: 'A current I-20 with a recent DSO travel signature. Dependents carry their own I-20.',
      zh: '有效的 I-20，并且有 DSO 近期的旅行签字。家属需要带各自的 I-20。',
      sources: ['cfr8_214_1b', 'ice_sevp_travel'],
    });
  }
  if (s === 'J-1' || s === 'J-2') {
    items.push({
      id: 'ds2019',
      en: 'A current DS-2019 signed for travel by your program sponsor.',
      zh: '有效的 DS-2019，并有项目担保方的旅行签字。',
      sources: ['cfr8_214_1b'],
    });
  }
  if (s === 'F-1' && input.onOpt === 'yes') {
    items.push({
      id: 'opt',
      en: 'On OPT: your EAD card in hand, the I-20 endorsed for OPT, and a letter of employment if you have one. If you go over the OPT unemployment limit while abroad, SEVP says you cannot re-enter.',
      zh: 'OPT 期间：随身带 EAD 卡、OPT 背书的 I-20，有工作的话带雇佣信。SEVP 说明，如果在境外期间超过 OPT 失业天数上限，就不能再入境。',
      sources: ['ice_sevp_travel'],
    });
  }
  if (s === 'F-2' || s === 'M-2' || s === 'J-2') {
    items.push({
      id: 'principal',
      en: 'Proof that the principal is in status, such as a copy of their I-20 or DS-2019, or their EAD if they are on OPT.',
      zh: '证明主申请人身份有效的材料，例如对方 I-20 或 DS-2019 的复印件，对方在 OPT 期间则带 EAD 复印件。',
      sources: ['ice_sevp_travel'],
    });
  }
  if (input.pendingPetition === 'eos') {
    items.push({
      id: 'i797c',
      en: 'A copy of the I-797C receipt for your pending extension, and the I-20 or DS-2019 that shows the proposed stay.',
      zh: '延期申请的 I-797C 收据复印件，以及显示拟议停留期的 I-20 或 DS-2019。',
      sources: ['ice_vacatur'],
    });
  }
  if (input.visaStamp === 'expired' || input.visaMatchesStatus === 'no') items.push({
    id: 'expired_visa',
    en: 'The expired visa itself. Automatic revalidation extends that visa, so the officer needs to see it.',
    zh: '过期的签证本身。自动重新生效延长的就是这张签证，官员需要看到它。',
    sources: ['cfr22_41_112d'],
  });
  return items;
}
