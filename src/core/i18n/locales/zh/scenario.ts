import type { ScenarioCopy } from '../../pages/scenario';

const zh: ScenarioCopy = {
  assumes: '假设：其他条件都满足（I-94 有效、护照有效、一直保持身份、没有申请新签证）。',
  gettingIn: (name: string) => `去程：中国护照能进${name}吗？`,
  details: '来源和细节',
  documents: '要带的材料',
  steps: '具体怎么做',
  faq: '常见问题',
  myCase: '改成我自己的情况再算一次',
  footer: '这是根据官方规定的自查结果，不是法律意见，也不保证入境。',
};

export default zh;
