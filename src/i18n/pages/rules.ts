// Copy for /rules/: every condition of automatic revalidation, and the exclusions.
import type { Lang } from '../ui';

/** Heading, plain-language body, and the source ids that back it. */
type Rule = [string, string, string[]];

const en = {
  title: 'Automatic revalidation rules and sources',
  description: 'Every condition of 22 CFR 41.112(d) and 8 CFR 214.1(b) in plain language, the adjacent-islands list, nationality exclusions, and the official source and verified date for each.',
  h1: 'Rules and sources',
  lede: 'Every condition below has to hold. We only cite federal regulations, the Federal Register and U.S. government sites.',
  rules: [
    ['The visa', 'An expired nonimmigrant visa can be treated as extended to the day you apply for readmission. If you changed status inside the U.S., the old visa, expired or not, can be treated as converted to the new classification.', ['cfr22_41_112d']],
    ['Where', 'Canada and Mexico. F and J students and their dependents may also visit the adjacent islands other than Cuba. M students get Canada and Mexico only. The whole absence must be spent in these places.', ['cfr22_41_112d', 'cfr8_214_1b', 'ina_101b5', 'cbp_carrier_guide']],
    ['How long', 'Not more than 30 days. The ICE student FAQ says “fewer than thirty days”, so exactly 30 is a gray zone.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['I-94 and student forms', 'An I-94 showing an unexpired admission, an extension, or D/S. F students need a current I-20 and J a current DS-2019. You must return within your authorized stay. A rule that took effect on September 15, 2026 replaced D/S with fixed dates, but a federal court vacated it on November 16, 2026, so students are admitted for D/S again for now. That could change on appeal. Automatic revalidation itself did not change.', ['cfr22_41_112d', 'cfr8_214_1b', 'ice_vacatur']],
    ['Status', 'You maintained your status and intend to resume it. For F and M students, a terminated SEVIS record rules it out. For J exchange visitors the sources are less direct, so talk to your program sponsor if your record was terminated.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['Passport', 'A valid passport, generally with six months of validity beyond your stay. The State Department lists countries whose passports count as valid for six months past the printed expiry, so they only need to cover the stay. Mainland China is not on that list; Hong Kong, Macau and Taiwan are.', ['cfr22_41_112d', 'cfr8_214_1a3', 'fam_403_9']],
    ['Pending applications', 'Leaving while a change of status is pending, including F-1 to H-1B in cap-gap, abandons it. For an F or J extension filed with USCIS under the 2026 rule, the vacatur leaves its treatment unsettled, so ask your DSO before you travel. A pending green card application is abandoned by travel without advance parole, except for H and L workers who return in status.', ['uscis_capgap', 'ice_vacatur', 'cfr8_245_2a4']],
    ['Waiver', 'You do not need an INA 212(d)(3) waiver.', ['cfr22_41_112d']],
    ['New visa', 'You did not apply for a new visa on the trip. SEVP adds that a pending or refused application also rules it out.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['Nationality', 'Nationals of state sponsors of terrorism are excluded. The rule looks at nationality, not the passport you carry, so a second citizenship counts.', ['cfr22_41_112d']],
  ] as Rule[],
  palestine: 'Palestinian Authority documents',
  exclusionsTitle: 'Nationality exclusions, and where official sources disagree',
  sstIntro: 'The Secretary of State designates state sponsors of terrorism, and the State Department reports on them each year in its Country Reports on Terrorism. As of our last check, the designated countries are:',
  removed: 'Sudan (removed in 2020) and Syria (removed August 24, 2026) are off the list, but the ICE student FAQ and the CBP carrier guide still name them as excluded. For these two nationalities we always answer "unverified".',
  proclamations: 'Two 2025 presidential proclamations limit entry for these nationalities. They apply to people outside the U.S. on the effective date without a valid visa, and how they interact with automatic revalidation is not spelled out, so we answer "unverified":',
  fullSuspension: 'Full suspension: ',
  partialSuspension: 'Partial suspension (B, F, M and J visas only): ',
  islandsTitle: 'Adjacent islands (CBP list)',
  allSources: 'All sources',
};

const zh: typeof en = {
  title: '自动重新生效规则与官方来源',
  description: '22 CFR 41.112(d) 和 8 CFR 214.1(b) 的逐条中文说明、邻近岛屿名单、国籍排除名单，以及每条规则的官方来源和核实日期。',
  h1: '规则与来源',
  lede: '下面每一条都必须满足。我们只引用联邦法规、联邦公报和美国政府网站。',
  rules: [
    ['签证本身', '过期的非移民签证可以被视为自动延长到你申请重新入境那天。如果你在美国境内转换过身份，旧签证无论是否过期，都可以被视为转换成新类别。', ['cfr22_41_112d']],
    ['去哪里', '只能是加拿大、墨西哥。F、J 学生和家属还可以去邻近岛屿，古巴除外。M 类学生只能去加拿大和墨西哥。整段时间只能在这些地方。', ['cfr22_41_112d', 'cfr8_214_1b', 'ina_101b5', 'cbp_carrier_guide']],
    ['多久', '不超过 30 天。ICE 学生 FAQ 写的是“少于 30 天”，所以刚好 30 天属于灰色地带。', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['I-94 和学生文件', 'I-94 显示未过期的停留期、延期或 D/S；F 学生需要有效的 I-20，J 需要有效的 DS-2019；你必须在获准停留期内返回。2026 年 9 月 15 日生效的新规曾用固定日期取代 D/S，但已在 2026 年 11 月 16 日被联邦法院撤销，目前学生仍按 D/S。上诉后可能再变。自动重新生效本身一直没有变。', ['cfr22_41_112d', 'cfr8_214_1b', 'ice_vacatur']],
    ['身份', '一直保持身份，并打算回来后继续这个身份。F 和 M 学生的 SEVIS 记录被 terminated 就不能用。J 交流访问者的情况条文没写那么直接，记录被 terminated 时先联系项目担保方。', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['护照', '持有效护照，并且一般要比停留期多出六个月有效期。国务院列出了护照有效期可以按到期日再加六个月计算的国家，这些国家的护照只需覆盖停留期。中国大陆不在名单上，中国香港、中国澳门、中国台湾在。', ['cfr22_41_112d', 'cfr8_214_1a3', 'fam_403_9']],
    ['审理中的申请', '转换身份（包括 cap-gap 期间 F-1 转 H-1B）审理中出境，会被视为放弃。F、J 按 2026 年新规向 USCIS 递交的延期申请，新规被撤销后怎么处理不明确，出行前问 DSO。绿卡申请审理中出境，除 H、L 身份外，没有回美证会被视为放弃。', ['uscis_capgap', 'ice_vacatur', 'cfr8_245_2a4']],
    ['豁免', '不需要 INA 212(d)(3) 豁免。', ['cfr22_41_112d']],
    ['新签证', '行程中没有申请新签证。SEVP 还说明，申请了还没签发或被拒签都不行。', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['国籍', '被列为支持恐怖主义国家的公民不适用。规定看的是国籍，不是护照，所以双重国籍也算。', ['cfr22_41_112d']],
  ],
  palestine: '巴勒斯坦权力机构证件',
  exclusionsTitle: '国籍排除，以及官方来源不一致的地方',
  sstIntro: '支持恐怖主义国家由国务卿认定，国务院每年在《恐怖主义国别报告》里更新。截至最近一次核实，被列入的是：',
  removed: '苏丹（2020 年移出）和叙利亚（2026 年 8 月 24 日移出）已经不在名单上，但 ICE 学生 FAQ 和 CBP 承运人指南还把它们列为排除对象。这两个国籍我们一律显示“无法核实”。',
  proclamations: '2025 年两份总统公告限制以下国籍入境。公告只适用于生效日在美国境外、且当时没有有效签证的人，它和自动重新生效的关系没有写明，所以我们显示“无法核实”：',
  fullSuspension: '全面暂停：',
  partialSuspension: '部分暂停（只涉及 B、F、M、J 签证）：',
  islandsTitle: '邻近岛屿名单（CBP）',
  allSources: '全部来源',
};

export const rulesCopy = (lang: Lang) => (lang === 'zh' ? zh : en);
