import type { CountryCopy } from '../../pages/country';

const zh: CountryCopy = {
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
  gloss: '英文意思',
};

export default zh;
