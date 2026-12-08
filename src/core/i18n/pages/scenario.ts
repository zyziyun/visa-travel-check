// Copy for a single scenario page.
import type { Lang } from '../ui';

const en = {
  assumes: 'Assumes everything else is in order: valid I-94, valid passport, status maintained, no new visa application.',
  gettingIn: (name: string) => `Getting in: ${name} with a Chinese passport`,
  details: 'Source and details',
  documents: 'Documents to carry',
  steps: 'What to do',
  faq: 'Common questions',
  myCase: 'Change the answers to match my case',
  footer: 'This is a self-check against the official rules, not legal advice and not a promise of admission.',
};
const zh: typeof en = {
  assumes: '假设：其他条件都满足（I-94 有效、护照有效、一直保持身份、没有申请新签证）。',
  gettingIn: (name: string) => `去程：中国护照能进${name}吗？`,
  details: '来源和细节',
  documents: '要带的材料',
  steps: '具体怎么做',
  faq: '常见问题',
  myCase: '改成我自己的情况再算一次',
  footer: '这是根据官方规定的自查结果，不是法律意见，也不保证入境。',
};
export const scenarioCopy = (lang: Lang) => (lang === 'zh' ? zh : en);
