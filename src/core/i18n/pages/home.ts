// Copy for the home page: the checker plus what may change soon.
import type { Lang } from '../ui';

/** A section only the Chinese page shows: islands where both legs work on a Chinese passport. */
interface IslandsCopy {
  title: string;
  body: string;
  stay: (maxStayZh: string | null | undefined) => string;
  verified: string;
}

const en = {
  title: 'Automatic Visa Revalidation Checker for F-1, J-1 and H-1B',
  description: 'Expired U.S. visa and a short trip to Mexico, Canada or the Caribbean? Answer a few questions and see whether automatic revalidation under 22 CFR 41.112(d) covers you, with an official source on every rule.',
  h1: 'Expired U.S. visa. Can you still make this trip?',
  lede: 'Coming back from a short trip to Canada, Mexico or the Caribbean on an expired visa? Answer the questions below. Every answer points to the official rule it comes from.',
  islands: null as IslandsCopy | null,
  watchTitle: 'Rules that may change soon',
  lapses: (date: string) => `: the U.S. visa entry rule is set to lapse on ${date}. Check with the embassy for travel after that.`,
  dsNote: 'D/S on student I-94s: the 2026 rule that replaced D/S with fixed dates was vacated by a federal court on November 16, 2026. The government may appeal.',
  changeLog: 'Change log',
  situations: 'Common situations',
  allSituations: 'See all situations',
};

const zh: typeof en = {
  title: '美签过期还能去墨西哥、加拿大、加勒比吗？自动重新生效自查',
  description: '美签过期想去墨西哥、加拿大或巴哈马？回答几个问题，看 22 CFR 41.112(d) 自动重新生效是否适用，每条结论都附官方来源和核实日期。',
  h1: '美签过期，这趟还能回来吗？',
  lede: '美签过期，想从加拿大、墨西哥或加勒比短途回美国？回答下面的问题，每条结论都标了官方出处。',
  islands: {
    title: '中国护照美签过期，两头都走得通的岛',
    body: '下面这些加勒比国家和中国互免签证或单方面对中国免签，而且都在 CBP 的邻近岛屿名单上。F、J 学生美签过期时，去程不需要美签，回程可以用自动重新生效。具体停留天数以各国官方页面为准。',
    stay: (maxStayZh) => (maxStayZh ? `停留 ${maxStayZh.replace(/。$/, '')}` : '停留期限见来源'),
    verified: '，核实于 ',
  },
  watchTitle: '近期可能变化的规定',
  lapses: (date: string) => `：持美签入境的安排写明在 ${date} 到期，之后出行先向使馆确认是否续期。`,
  dsNote: '学生 I-94 的 D/S：用固定日期取代 D/S 的 2026 年新规已在 11 月 16 日被联邦法院撤销，政府可能上诉。',
  changeLog: '变更记录',
  situations: '常见情况',
  allSituations: '查看全部情况',
};

export const homeCopy = (lang: Lang) => (lang === 'zh' ? zh : en);
