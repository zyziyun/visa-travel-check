// Copy for one destination page at /countries/<slug>/.
import type { Lang } from '../ui';

const en = {
  title: (name: string) => `${name} visa-free with a U.S. visa? Chinese passport`,
  description: (name: string, status: string, conditions: string) => `${name}: ${status}. ${conditions.slice(0, 120)}`,
  h1: (name: string) => `${name}: entry with a Chinese passport and a U.S. visa`,
  lapses: (date: string) => `This rule is set to lapse on ${date}.`,
  lapsesAfter: 'For travel after that date, check with the embassy whether it was renewed.',
  stayNotStated: 'Not stated in the source',
  secondSource: 'Second source',
  howChecked: 'How this row was checked, with the raw research notes, is in the public dataset: ',
  keyFacts: 'Key facts',
  withExpired: 'With an expired U.S. visa',
  withValid: 'With a valid U.S. visa',
  visaTypes: 'Which U.S. visas',
  maxStay: 'Max stay',
  preArrival: 'Pre-arrival step',
  fee: 'Fee',
  region: 'Region',
  checkMine: 'Check my own situation',
  avrTitle: 'Coming back to the U.S.: automatic revalidation',
  avrContiguous: (name: string) => `${name} is contiguous territory. Most nonimmigrants can come back on an expired visa after 30 days or less there, if every condition is met.`,
  avrIsland: (name: string) => `${name} is on the CBP list of adjacent islands. Only F and J students and their F-2 or J-2 dependents can use automatic revalidation after 30 days or less there. H-1B, H-4 and M status cannot.`,
  avrOutside: (name: string) => `${name} is outside automatic revalidation. You need a valid U.S. visa to return from here.`,
  related: 'Related situations',
};

const zh: typeof en = {
  title: (name: string) => `有美签去${name}要签证吗？中国护照`,
  description: (name: string, status: string, conditions: string) => `${name}：${status}。${conditions.slice(0, 90)}`,
  h1: (name: string) => `中国护照持美签去${name}`,
  lapses: (date: string) => `这条规定写明在 ${date} 到期。`,
  lapsesAfter: '之后的行程请先向使馆确认是否续期。',
  stayNotStated: '来源未说明',
  secondSource: '第二来源',
  howChecked: '这一行的核实过程和原始笔记在公开数据集里：',
  keyFacts: '要点',
  withExpired: '美签已过期',
  withValid: '持有效美签',
  visaTypes: '认哪些美签',
  maxStay: '最长停留',
  preArrival: '需要提前办理',
  fee: '费用',
  region: '地区',
  checkMine: '用自查工具算一下我的情况',
  avrTitle: '回美国：自动重新生效',
  avrContiguous: (name: string) => `${name}属于与美国接壤的地区。大多数非移民身份在 30 天以内短途往返，可以用过期美签回美国，前提是满足全部条件。`,
  avrIsland: (name: string) => `${name}在 CBP 的邻近岛屿名单上。只有 F、J 学生和 F-2、J-2 家属可以在 30 天以内往返时使用自动重新生效。H-1B、H-4、M 类等身份不行。`,
  avrOutside: (name: string) => `${name}不在自动重新生效的范围内。从这里回美国需要有效美签。`,
  related: '相关情况',
};

export const countryCopy = (lang: Lang) => (lang === 'zh' ? zh : en);
