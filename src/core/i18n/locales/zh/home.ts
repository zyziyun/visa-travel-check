import type { HomeCopy, IslandsCopy } from '../../pages/home';

const zh: HomeCopy = {
  title: '美签过期还能去墨西哥、加拿大、加勒比吗？自动重新生效自查',
  description: '美签过期想去墨西哥、加拿大或巴哈马？回答几个问题，看 22 CFR 41.112(d) 自动重新生效，也就是常说的美签自动续签、自动延期，是否适用，每条结论都附官方来源和核实日期。',
  h1: '美签过期，这趟还能回来吗？',
  lede: '美签过期，想从加拿大、墨西哥或加勒比短途回美国？这条规定官方叫自动重新生效，很多人叫它美签自动续签或自动延期。回答下面的问题，每条结论都标了官方出处。',
  islands: {
    title: '中国护照美签过期，两头都走得通的岛',
    body: '下面这些加勒比国家和中国互免签证或单方面对中国免签，而且都在 CBP 的邻近岛屿名单上。F、J 学生美签过期时，去程不需要美签，回程可以用自动重新生效。具体停留天数以各国官方页面为准。',
    stay: (maxStayZh) => (maxStayZh ? `停留 ${maxStayZh.replace(/。$/, '')}` : '停留期限见来源'),
    verified: '，核实于 ',
  },
  watchTitle: '近期可能变化的规定',
  lapses: (date: string) => `：现行入境规定写明在 ${date} 到期，之后出行先向使馆确认是否续期。`,
  dsNote: '学生 I-94 的 D/S：用固定日期取代 D/S 的 2026 年新规已在 11 月 16 日被联邦法院撤销，政府可能上诉。',
  changeLog: '变更记录',
  situations: '常见情况',
  allSituations: '查看全部情况',
};

export default zh;
