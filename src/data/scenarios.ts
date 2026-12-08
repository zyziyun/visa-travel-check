// One SEO page per common situation. Each page runs the engine on a case from the
// tested truth table, so the page and the tests can never disagree.
import { CASES } from './avr-cases';

export interface Scenario {
  slug: string;
  caseName: string;
  /** Destination country page to link, if any. */
  country?: string;
  en: { title: string; h1: string; intro: string };
  zh: { title: string; h1: string; intro: string };
}

export const SCENARIOS: Scenario[] = [
  {
    slug: 'f1-expired-visa-bahamas',
    caseName: 'F-1, expired visa, 7 days in the Bahamas',
    country: 'bahamas',
    en: {
      title: 'F-1 with an expired visa: can I go to the Bahamas and come back?',
      h1: 'F-1 student, expired visa, a week in the Bahamas',
      intro: 'The Bahamas is one of the adjacent islands that F and J students can visit under automatic revalidation. For Chinese passport holders it is also visa-free under a mutual agreement, so both ends of the trip can work on an expired U.S. visa.',
    },
    zh: {
      title: 'F-1 美签过期，能去巴哈马再回美国吗？',
      h1: 'F-1 学生美签过期，去巴哈马玩一周',
      intro: '巴哈马属于 F、J 学生可以用自动重新生效的邻近岛屿。对中国护照来说，巴哈马和中国互免签证，所以美签过期时，去程和回程都有机会走得通。',
    },
  },
  {
    slug: 'f1-expired-visa-mexico',
    caseName: 'F-1, expired F-1 visa, 5 days in Mexico, all documents valid',
    country: 'mexico',
    en: {
      title: 'F-1 expired visa Mexico trip: automatic revalidation check',
      h1: 'F-1 student, expired visa, 5 days in Mexico',
      intro: 'Coming back to the U.S. from Mexico on an expired F-1 visa is the classic automatic revalidation case. The catch for Chinese passport holders is the other direction: getting into Mexico.',
    },
    zh: {
      title: 'F-1 美签过期去墨西哥：自动重新生效自查',
      h1: 'F-1 学生美签过期，去墨西哥 5 天',
      intro: '美签过期从墨西哥回美国，是自动重新生效最典型的情况。中国护照真正的坑在另一头：能不能进墨西哥。',
    },
  },
  {
    slug: 'f1-expired-visa-canada',
    caseName: 'F-1, expired visa, 4 days in Canada',
    country: 'canada',
    en: {
      title: 'F-1 expired visa Canada trip: can I return to the U.S.?',
      h1: 'F-1 student, expired visa, a few days in Canada',
      intro: 'Canada counts as contiguous territory, so the return can work on an expired F-1 visa. Chinese passport holders still need their own Canadian entry document.',
    },
    zh: {
      title: 'F-1 美签过期去加拿大，能回美国吗？',
      h1: 'F-1 学生美签过期，去加拿大几天',
      intro: '加拿大属于与美国接壤的地区，所以美签过期也有机会回来。但中国护照去加拿大，需要另外办加拿大的入境文件。',
    },
  },
  {
    slug: 'h1b-expired-visa-mexico',
    caseName: 'H-1B, expired H-1B visa, 5 days in Mexico, unexpired I-94',
    country: 'mexico',
    en: {
      title: 'H-1B expired visa Mexico trip: automatic revalidation check',
      h1: 'H-1B, expired visa stamp, 5 days in Mexico',
      intro: 'H-1B workers can use automatic revalidation for Canada and Mexico when their I-94 is still valid. The Caribbean islands are not open to H-1B under this rule.',
    },
    zh: {
      title: 'H-1B 美签过期去墨西哥：自动重新生效自查',
      h1: 'H-1B 签证过期，去墨西哥 5 天',
      intro: '只要 I-94 仍然有效，H-1B 去加拿大或墨西哥可以使用自动重新生效。加勒比岛屿对 H-1B 不适用这条规定。',
    },
  },
  {
    slug: 'h1b-change-of-status-f1-visa-canada',
    caseName: 'H-1B after change of status, expired F-1 visa, Canada 3 days',
    country: 'canada',
    en: {
      title: 'Changed from F-1 to H-1B with no H-1B stamp: can I visit Canada?',
      h1: 'H-1B by change of status, only an old F-1 visa, Canada trip',
      intro: 'If you went from F-1 to H-1B inside the U.S., you may never have had an H-1B stamp. The rule lets your old F-1 visa be treated as converted to H-1B for a short Canada or Mexico trip.',
    },
    zh: {
      title: 'F-1 境内转 H-1B，没有 H-1B 签证，能去加拿大吗？',
      h1: '境内转 H-1B，只有旧的 F-1 签证，去加拿大',
      intro: '如果你是在美国境内从 F-1 转成 H-1B，可能从来没有 H-1B 签证。规定允许你的旧 F-1 签证在短途去加拿大或墨西哥时被视为转换成 H-1B。',
    },
  },
  {
    slug: 'h1b-expired-visa-bahamas',
    caseName: 'H-1B, expired visa, Bahamas 5 days',
    country: 'bahamas',
    en: {
      title: 'H-1B expired visa Bahamas or Caribbean cruise: does automatic revalidation work?',
      h1: 'H-1B, expired visa, Bahamas or a Caribbean island',
      intro: 'This one surprises a lot of people. The adjacent islands rule is only for F and J students and their dependents. H-1B and H-4 holders need a valid visa to come back from the Bahamas. The same goes for a cruise: a single stop in the Bahamas or another island takes automatic revalidation away. A cruise that only stops at Mexican ports, such as Cozumel, is a trip to Mexico, so the Mexico rules apply, including Mexico\'s own entry rules for your passport.',
    },
    zh: {
      title: 'H-1B 美签过期去巴哈马或坐加勒比邮轮，能用自动重新生效吗？',
      h1: 'H-1B 美签过期，去巴哈马或加勒比岛屿',
      intro: '很多人会在这里踩坑。邻近岛屿这条只适用于 F、J 学生和家属。H-1B 和 H-4 从巴哈马回美国需要有效签证。邮轮也一样：只要停靠一次巴哈马或别的岛，就不能用自动重新生效。只停墨西哥港口的邮轮，比如科苏梅尔，算去墨西哥，按墨西哥的规则走，也要看墨西哥对你护照的入境要求。',
    },
  },
  {
    slug: 'h4-expired-visa-caribbean',
    caseName: 'H-4, expired visa, Dominican Republic',
    country: 'dominican-republic',
    en: {
      title: 'H-4 expired visa trip to the Dominican Republic',
      h1: 'H-4, expired visa, Dominican Republic',
      intro: 'Dependents in H-4 status follow the same limits as H-1B. The islands do not qualify.',
    },
    zh: {
      title: 'H-4 美签过期去多米尼加',
      h1: 'H-4 美签过期，去多米尼加共和国',
      intro: 'H-4 家属和 H-1B 一样受限，加勒比岛屿不在范围内。',
    },
  },
  {
    slug: 'j1-expired-visa-aruba',
    caseName: 'J-1, expired visa, Aruba 6 days, current DS-2019',
    country: 'aruba',
    en: {
      title: 'J-1 expired visa trip to Aruba',
      h1: 'J-1 exchange visitor, expired visa, Aruba',
      intro: 'Aruba is on the CBP list of adjacent islands, so a J-1 with a current DS-2019 can use automatic revalidation to return.',
    },
    zh: {
      title: 'J-1 美签过期去阿鲁巴',
      h1: 'J-1 交流访问者美签过期，去阿鲁巴',
      intro: '阿鲁巴在 CBP 的邻近岛屿名单上，持有效 DS-2019 的 J-1 可以用自动重新生效回美国。',
    },
  },
  {
    slug: 'f1-opt-expired-visa-mexico',
    caseName: 'F-1 on OPT with EAD, Mexico',
    country: 'mexico',
    en: {
      title: 'On OPT with an expired F-1 visa: Mexico or Canada trip',
      h1: 'F-1 on OPT, expired visa, short trip to Mexico',
      intro: 'OPT students are still F-1, so the same rule applies. SEVP also expects you to carry your EAD and, if you have one, a letter of employment.',
    },
    zh: {
      title: 'OPT 期间 F-1 美签过期，去墨西哥或加拿大',
      h1: 'OPT 期间 F-1 美签过期，短途去墨西哥',
      intro: 'OPT 期间仍然是 F-1 身份，同样适用这条规定。SEVP 还要求你随身带 EAD，有工作的话带雇佣信。',
    },
  },
  {
    slug: 'apply-new-visa-in-mexico',
    caseName: 'F-1, applies for a new visa in Mexico',
    country: 'mexico',
    en: {
      title: 'Applying for a new U.S. visa in Mexico or Canada with an expired visa',
      h1: 'Renewing your visa in Mexico or Canada',
      intro: 'Once you apply for a new visa on the trip, automatic revalidation is off. If the new visa is delayed or refused, you wait outside the U.S.',
    },
    zh: {
      title: '美签过期去墨西哥或加拿大第三国续签',
      h1: '在墨西哥或加拿大续签美签',
      intro: '只要在这趟行程中申请了新签证，就不能再用自动重新生效。新签证一旦被拖延或拒签，你只能在美国境外等。',
    },
  },
  {
    slug: 'f1-mexico-more-than-30-days',
    caseName: 'F-1, Mexico 31 days',
    country: 'mexico',
    en: {
      title: 'More than 30 days in Mexico or Canada on an expired visa',
      h1: 'Trips longer than 30 days',
      intro: 'The rule covers absences of 30 days or less. Day 31 needs a valid visa.',
    },
    zh: {
      title: '美签过期，在墨西哥或加拿大待超过 30 天',
      h1: '超过 30 天的行程',
      intro: '这条规定只覆盖 30 天以内的离境。第 31 天就需要有效签证了。',
    },
  },
  {
    slug: 'exactly-30-days',
    caseName: 'F-1, Mexico exactly 30 days',
    en: {
      title: 'Exactly 30 days outside the U.S. on an expired visa',
      h1: 'Exactly 30 days: a gray zone',
      intro: 'The regulation says "not exceeding 30 days". The ICE student FAQ says "fewer than thirty days". When two official sources disagree, plan for the stricter one.',
    },
    zh: {
      title: '美签过期，在境外刚好 30 天',
      h1: '刚好 30 天：灰色地带',
      intro: '法规写的是“不超过 30 天”，ICE 学生 FAQ 写的是“少于 30 天”。两个官方来源不一致时，按更严格的那个安排。',
    },
  },
  {
    slug: 'cuba-trip-expired-visa',
    caseName: 'F-1, Cuba',
    en: {
      title: 'Cuba trip on an expired U.S. visa',
      h1: 'Cuba is excluded',
      intro: 'Cuba is the one island the rule names as excluded.',
    },
    zh: {
      title: '美签过期去古巴',
      h1: '古巴被明确排除',
      intro: '古巴是规定里唯一被点名排除的岛。',
    },
  },
  {
    slug: 'costa-rica-panama-expired-visa',
    caseName: 'F-1, Costa Rica',
    country: 'costa-rica',
    en: {
      title: 'Costa Rica or Panama on an expired U.S. visa',
      h1: 'Costa Rica, Panama and the rest of Central America',
      intro: 'Central America is neither contiguous territory nor an adjacent island. You need a valid U.S. visa to come back.',
    },
    zh: {
      title: '美签过期去哥斯达黎加或巴拿马',
      h1: '哥斯达黎加、巴拿马等中美洲国家',
      intro: '中美洲既不和美国接壤，也不是邻近岛屿。回美国需要有效美签。',
    },
  },
  {
    slug: 'm1-expired-visa-bahamas',
    caseName: 'M-1, expired visa, Bahamas',
    country: 'bahamas',
    en: {
      title: 'M-1 student expired visa: Bahamas trip',
      h1: 'M-1 student, expired visa, Bahamas',
      intro: 'M students get Canada and Mexico only. The islands are for F and J.',
    },
    zh: {
      title: 'M-1 学生美签过期去巴哈马',
      h1: 'M-1 学生美签过期，去巴哈马',
      intro: 'M 类学生只能去加拿大和墨西哥，岛屿只对 F、J 开放。',
    },
  },
  {
    slug: 'f1-cap-gap-travel',
    caseName: 'F-1 with H-1B change of status pending (cap-gap), expired F-1 visa, Mexico',
    country: 'mexico',
    en: {
      title: 'Cap-gap or pending change of status: can I travel to Mexico or Canada?',
      h1: 'Pending change of status or cap-gap',
      intro: 'USCIS says that if you travel while the H-1B change of status is still pending, the change of status is considered abandoned. Once it is approved, travel during cap-gap can work.',
    },
    zh: {
      title: 'cap-gap 或转换身份审理中，能去墨西哥或加拿大吗？',
      h1: '转换身份审理中或处于 cap-gap',
      intro: 'USCIS 说明，H-1B 转换身份还在审理中就出境，转换身份申请会被视为放弃。获批之后，cap-gap 期间出行才有可能。',
    },
  },
];

export const scenarioCase = (s: Scenario) => {
  const c = CASES.find((x) => x.name === s.caseName);
  if (!c) throw new Error(`Scenario ${s.slug} points to a missing case: ${s.caseName}`);
  return c;
};
