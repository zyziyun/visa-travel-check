// One SEO page per common situation. Each page runs the engine on a case from the
// tested truth table, so the page and the tests can never disagree.
// Every step or FAQ answer that states a rule cites ids from ./sources.
import { CASES } from './avr-cases';
import { translateDeep } from '../i18n/content';
import type { Lang } from '../i18n/ui';

/** A practical step. `sources` is empty only when the step states no rule. */
export interface Step { text: string; sources: string[] }
export interface Faq { q: string; a: string; sources: string[] }

interface Copy {
  title: string;
  h1: string;
  intro: string;
  /** 4 to 7 numbered steps, 150 to 300 words in English. */
  steps: Step[];
  /** 2 to 4 questions. */
  faq: Faq[];
}

export interface Scenario {
  slug: string;
  caseName: string;
  /** Destination country page to link, if any. */
  country?: string;
  en: Copy;
  zh: Copy;
}

const s = (text: string, ...sources: string[]): Step => ({ text, sources });
const f = (q: string, a: string, ...sources: string[]): Faq => ({ q, a, sources });

const CFR = 'cfr22_41_112d';
const CFR8 = 'cfr8_214_1b';
const ICE = 'ice_sevp_travel';
const CBP = 'cbp_carrier_guide';
const ADMIT = 'cfr8_235_1';
const YUMA = 'mx_consulate_yuma';
const TIJUANA = 'prc_tijuana_mexico';

// Steps shared by several pages. Each page also has its own steps.
const EN = {
  inspect: s('At the U.S. port of entry you must show your documents and satisfy the CBP officer that you can be admitted. The officer is checking the conditions of the rule, so expect questions on where you went, how long you were away and whether you applied for a new visa. If the officer only looks at the expired visa, say you are returning under automatic revalidation.', ADMIT, CFR),
  airline: s('If you fly back, the airline checks your papers before you board. The CBP carrier guide, written for airlines, has a section on automatic revalidation. Print that section and 22 CFR 41.112(d) in case the agent is unsure.', CBP, CFR),
  refused: s('If the officer decides you cannot be admitted, they may let you withdraw your application for admission and leave right away instead of being removed. That is the officer\'s choice, not your right, and you may be held until you depart. The harder outcome is expedited removal, which bars you from coming back for five years. Ask which one it is before you sign anything.', 'cfr8_235_4', 'cfr8_235_3b', 'ina_212a9a'),
  noVisaBoard: s('Without a valid visa, the airline may not let you board for the U.S., and at the port of entry you still have to satisfy the CBP officer that you can be admitted.', CBP, ADMIT),
  canada: s('Canada needs its own visitor visa for a mainland Chinese passport. Canada lets some countries use a U.S. visa to get an eTA instead, but China is not on that list. Get the Canadian visa before you book.', 'ircc_entry_country', 'ircc_eta_x'),
  mexicoExpired: s('Getting into Mexico comes first. The Mexican consulate in Yuma says that with an expired U.S. visa you need a Mexican visa, and an I-20 or DS-2019 does not count. Apply at a Mexican consulate before you book.', YUMA),
  mexicoMulti: s('To enter Mexico without a Mexican visa, a Chinese passport needs a valid U.S. visa that allows multiple entries, or at least two. An expired visa does not count, so apply for a Mexican visa first.', YUMA, TIJUANA),
  f1Docs: s('Get a DSO travel signature on your I-20. Pack your passport, the expired F-1 visa, your I-94 and proof of funds.', ICE),
  only: (place: string) => s(`Keep the whole trip in ${place} and under 30 days, and do not apply for a new U.S. visa while you are there.`, CFR),
};

const ZH = {
  inspect: s('到了美国口岸，你要出示材料，并让 CBP 官员认可你可以入境。官员核对的就是规定里那几条，所以多半会问你去了哪里、出去了几天、这趟有没有申请新签证。如果官员只看到过期的签证，就直接告诉他你是按 automatic revalidation 回来的。', ADMIT, CFR),
  airline: s('坐飞机回来的话，航空公司登机前会先查证件。CBP 写给航空公司的 Carrier Information Guide 里专门有一节讲自动重新生效，把这一节和 22 CFR 41.112(d) 打印出来带上，值机人员拿不准的时候给他看。', CBP, CFR),
  refused: s('如果官员认定你不能入境，可能会让你撤回入境申请，也就是 withdrawal，然后马上离开，不走遣返程序。给不给这个机会由官员决定，不是你的权利，离开前你可能要在口岸等着。更严重的结果是快速遣返，也就是 expedited removal，之后 5 年内不能再入境。签任何文件之前，先问清楚是哪一种。', 'cfr8_235_4', 'cfr8_235_3b', 'ina_212a9a'),
  noVisaBoard: s('没有有效签证，航空公司可能不让你登上回美国的航班；就算到了口岸，也要由 CBP 官员认定你能不能入境。', CBP, ADMIT),
  canada: s('中国大陆护照去加拿大要单独办加拿大访客签证。加拿大允许一部分国家凭美签申请 eTA 代替签证，但中国不在名单上。先把加拿大签证办下来，再订行程。', 'ircc_entry_country', 'ircc_eta_x'),
  mexicoExpired: s('先解决进墨西哥的问题。墨西哥驻尤马领事馆说明，美签过期就要办墨西哥签证，I-20、DS-2019 也不能代替。订行程之前先去墨西哥领事馆把签证办好。', YUMA),
  mexicoMulti: s('中国护照想免签进墨西哥，需要一张仍然有效、可以多次入境或者至少两次入境的美签。过期的美签不算，所以要先办墨西哥签证。', YUMA, TIJUANA),
  f1Docs: s('找 DSO 在 I-20 上做旅行签字。护照、过期的 F-1 签证、I-94 和资金证明都带上。', ICE),
  only: (place: string) => s(`整趟行程只待在${place}，少于 30 天，期间不要申请新的美国签证。`, CFR),
};

export const SCENARIOS: Scenario[] = [
  {
    slug: 'f1-expired-visa-bahamas',
    caseName: 'F-1, expired visa, 7 days in the Bahamas',
    country: 'bahamas',
    en: {
      title: 'F-1 with an expired visa: can I go to the Bahamas and come back?',
      h1: 'F-1 student, expired visa, a week in the Bahamas',
      intro: 'The Bahamas is one of the adjacent islands that F and J students can visit under automatic revalidation. For Chinese passport holders it is also visa-free under a mutual agreement, so both ends of the trip can work on an expired U.S. visa.',
      steps: [
        s('Before you book, check that the trip is in the Bahamas only and under 30 days. The Bahamas is on the CBP list of adjacent islands. A stop in any other country on the way breaks the rule.', CFR, CBP, 'ina_101b5'),
        EN.f1Docs,
        EN.airline,
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Does a cruise to Nassau count?', 'Yes, if every port is in the Bahamas or another adjacent island and you are back within 30 days. A cruise that also stops in Cuba does not qualify.', CFR, CBP),
        f('Can my F-2 spouse come with me?', 'Yes. F-2 dependents can use the islands rule too. Each of you needs your own current I-20 signed for travel.', CFR, ICE),
        f('What if I am on OPT?', 'The rule is the same. SEVP also wants your EAD card in hand and a letter of employment if you have one.', ICE),
      ],
    },
    zh: {
      title: 'F-1 美签过期，能去巴哈马再回美国吗？',
      h1: 'F-1 学生美签过期，去巴哈马玩一周',
      intro: '巴哈马属于 F、J 学生可以用自动重新生效的邻近岛屿。对中国护照来说，巴哈马和中国互免签证，所以美签过期时，去程和回程都有机会走得通。',
      steps: [
        s('订票前先确认：整趟只去巴哈马，少于 30 天回来。巴哈马在 CBP 的邻近岛屿名单上。中途只要去了别的国家，就不符合规定。', CFR, CBP, 'ina_101b5'),
        ZH.f1Docs,
        ZH.airline,
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('坐邮轮去拿骚算不算？', '算，前提是每个停靠港都在巴哈马或其他邻近岛屿，并且 30 天内回来。邮轮如果还停古巴，就不符合。', CFR, CBP),
        f('F-2 家属能一起去吗？', '可以，F-2 家属同样适用岛屿这条。每个人都要带自己有效的 I-20，并且有旅行签字。', CFR, ICE),
        f('OPT 期间也一样吗？', '规定一样。SEVP 另外要求你随身带 EAD 卡，有工作的话带上雇佣信。', ICE),
      ],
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
      steps: [
        EN.mexicoExpired,
        EN.only('Mexico'),
        EN.f1Docs,
        EN.airline,
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Does my I-20 count as a U.S. document for entering Mexico?', 'No. The Mexican consulate in Yuma lists the I-20, DS-2019, I-797A and advance parole as not accepted for entry.', YUMA),
        f('Can I drive back across the land border?', 'Yes. The rule does not depend on how you cross. Bring a printed I-94 either way.', CFR),
        f('What if I am away exactly 30 days?', 'Treat it as a gray zone. The regulation says not more than 30 days, while the ICE student FAQ says less than thirty. Come back a day earlier.', CFR, ICE),
      ],
    },
    zh: {
      title: 'F-1 美签过期去墨西哥：自动重新生效自查',
      h1: 'F-1 学生美签过期，去墨西哥 5 天',
      intro: '美签过期从墨西哥回美国，是自动重新生效最典型的情况。中国护照真正的坑在另一头：能不能进墨西哥。',
      steps: [
        ZH.mexicoExpired,
        ZH.only('墨西哥'),
        ZH.f1Docs,
        ZH.airline,
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('I-20 能当美国证件用来进墨西哥吗？', '不能。墨西哥驻尤马领事馆明确写了 I-20、DS-2019、I-797A 和 advance parole 都不能用于入境墨西哥。', YUMA),
        f('开车走陆路口岸回来可以吗？', '可以，规定不看你怎么过境。不管走哪条路，都把 I-94 打印出来带上。', CFR),
        f('刚好在外面 30 天怎么办？', '算灰色地带。法规写的是不超过 30 天，ICE 学生 FAQ 写的是少于 30 天。提前一天回来最稳。', CFR, ICE),
      ],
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
      steps: [
        EN.canada,
        EN.only('Canada'),
        EN.f1Docs,
        EN.airline,
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Can I use my U.S. visa to get a Canadian eTA instead?', 'Not with a mainland Chinese passport. Canada offers that route to 17 listed countries and China is not one of them.', 'ircc_eta_x'),
        f('Can I take the train or drive back?', 'Yes. The rule does not depend on how you cross. Bring a printed I-94 either way.', CFR),
      ],
    },
    zh: {
      title: 'F-1 美签过期去加拿大，能回美国吗？',
      h1: 'F-1 学生美签过期，去加拿大几天',
      intro: '加拿大属于与美国接壤的地区，所以美签过期也有机会回来。但中国护照去加拿大，需要另外办加拿大的入境文件。',
      steps: [
        ZH.canada,
        ZH.only('加拿大'),
        ZH.f1Docs,
        ZH.airline,
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('能不能凭美签申请加拿大 eTA？', '中国大陆护照不行。加拿大只给名单上的 17 个国家开了这条路，中国不在里面。', 'ircc_eta_x'),
        f('坐火车或开车回来可以吗？', '可以，规定不看你怎么过境。不管走哪条路，都把 I-94 打印出来带上。', CFR),
      ],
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
      steps: [
        s('Look up your I-94 online. The visa stamp can be expired, but the I-94 must be unexpired on the day you come back.', CFR),
        EN.mexicoMulti,
        s('Carry your passport, the expired H-1B visa, your I-94 and your I-797. A recent employer letter and pay stubs help show you are going back to the same job.', CFR),
        s('Do not apply for a new H-1B visa in Mexico on this trip unless you are ready to wait there. Applying turns automatic revalidation off.', CFR),
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Can I add a stop in the Bahamas?', 'No. For H-1B the rule covers only Canada and Mexico, and any other country on the same trip breaks it.', CFR),
        f('My H-1B stamp is in an old passport. Is that fine?', 'Yes. Bring both passports. The old visa can stay in the expired passport, but you travel on the valid one.', CFR, ICE),
      ],
    },
    zh: {
      title: 'H-1B 美签过期去墨西哥：自动重新生效自查',
      h1: 'H-1B 签证过期，去墨西哥 5 天',
      intro: '只要 I-94 仍然有效，H-1B 去加拿大或墨西哥可以使用自动重新生效。加勒比岛屿对 H-1B 不适用这条规定。',
      steps: [
        s('先上网查 I-94。签证可以过期，但你回来那天 I-94 必须还没到期。', CFR),
        ZH.mexicoMulti,
        s('护照、过期的 H-1B 签证、I-94 和 I-797 都要带。再带一封近期的在职证明和几张工资单，能说明你回来还是做同一份工作。', CFR),
        s('这趟不要在墨西哥申请新的 H-1B 签证，除非你做好了在那边等的准备。一申请，自动重新生效就用不了了。', CFR),
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('中途加一站巴哈马可以吗？', '不行。H-1B 只能用加拿大和墨西哥，同一趟行程去了别的国家就不符合。', CFR),
        f('H-1B 签证在旧护照上，有影响吗？', '没影响，两本护照都带上。旧签证可以留在过期护照里，出行用有效的那本。', CFR, ICE),
      ],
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
      steps: [
        s('Find the I-797 approval for your change from F-1 to H-1B. The rule treats your old F-1 visa as converted to H-1B, and the I-797 is how the officer sees that.', CFR),
        s('Check that the I-94 from your change of status is unexpired and covers the day you come back.', CFR),
        EN.canada,
        s('Carry your passport, the old F-1 visa, the I-797, your I-94 and a recent employer letter. Stay in Canada only, under 30 days.', CFR),
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Does it matter that my F-1 visa is still unexpired?', 'No. The rule covers your old visa whether it is expired or not, as long as the change of status was approved.', CFR),
        f('Can I go to Mexico instead?', 'For the U.S. side, yes. To enter Mexico, a Chinese passport needs a valid multiple-entry U.S. visa, and the Yuma consulate says an expired one does not count.', CFR, YUMA, TIJUANA),
      ],
    },
    zh: {
      title: 'F-1 境内转 H-1B，没有 H-1B 签证，能去加拿大吗？',
      h1: '境内转 H-1B，只有旧的 F-1 签证，去加拿大',
      intro: '如果你是在美国境内从 F-1 转成 H-1B，可能从来没有 H-1B 签证。规定允许你的旧 F-1 签证在短途去加拿大或墨西哥时被视为转换成 H-1B。',
      steps: [
        s('把 F-1 转 H-1B 的 I-797 批准通知找出来。规定把你的旧 F-1 签证视为转换成了 H-1B，官员就是靠这张 I-797 确认的。', CFR),
        s('确认转身份时拿到的 I-94 还没到期，并且能覆盖你回来的那一天。', CFR),
        ZH.canada,
        s('护照、旧 F-1 签证、I-797、I-94 和近期的在职证明都带上。整趟只待在加拿大，少于 30 天回来。', CFR),
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('F-1 签证还没过期，有区别吗？', '没有区别。只要转身份已经批了，旧签证过没过期都适用。', CFR),
        f('改去墨西哥行不行？', '回美国这一头可以。进墨西哥那一头，中国护照需要有效的多次入境美签，尤马领事馆说过期的不算。', CFR, YUMA, TIJUANA),
      ],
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
      steps: [
        s('Read the cruise itinerary port by port before you pay. For H-1B and H-4 the rule covers only Canada and Mexico, so one island stop means you need a valid visa to come back.', CFR),
        s('If you want the island trip, get a new H-1B visa first. If you apply in Mexico or Canada, you wait outside the U.S. until it is issued.', CFR),
        s('If you switch to a Mexico-only cruise, your passport still needs a way into Mexico. With an expired U.S. visa, the Yuma consulate says you need a Mexican visa.', CFR, YUMA),
        EN.noVisaBoard,
        EN.refused,
      ],
      faq: [
        f('My spouse is on F-1. Can we go together?', 'Your F-1 spouse can use the islands rule. You cannot, on H-1B or H-4.', CFR),
        f('Does a closed-loop cruise from Florida change anything?', 'Not under this rule. What matters is where the ship stops: Canada and Mexico only for H-1B.', CFR),
      ],
    },
    zh: {
      title: 'H-1B 美签过期去巴哈马或坐加勒比邮轮，能用自动重新生效吗？',
      h1: 'H-1B 美签过期，去巴哈马或加勒比岛屿',
      intro: '很多人会在这里踩坑。邻近岛屿这条只适用于 F、J 学生和家属。H-1B 和 H-4 从巴哈马回美国需要有效签证。邮轮也一样：只要停靠一次巴哈马或别的岛，就不能用自动重新生效。只停墨西哥港口的邮轮，比如科苏梅尔，算去墨西哥，按墨西哥的规则走，也要看墨西哥对你护照的入境要求。',
      steps: [
        s('付钱之前把邮轮行程一个港口一个港口看清楚。H-1B 和 H-4 只能用加拿大和墨西哥，停一个岛就需要有效签证才能回来。', CFR),
        s('真想去海岛，就先办好新的 H-1B 签证。如果在墨西哥或加拿大申请，签证没下来之前只能在境外等。', CFR),
        s('改成只停墨西哥的邮轮的话，还得解决进墨西哥的问题。尤马领事馆说明，美签过期要先办墨西哥签证。', CFR, YUMA),
        ZH.noVisaBoard,
        ZH.refused,
      ],
      faq: [
        f('另一半是 F-1，能一起去吗？', 'F-1 那一位可以用岛屿这条，你是 H-1B 或 H-4 就不行。', CFR),
        f('从佛罗里达出发再回佛罗里达的邮轮，有没有例外？', '在这条规定下没有例外。关键看停靠哪里，H-1B 只能是加拿大和墨西哥。', CFR),
      ],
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
      steps: [
        s('H-4 dependents follow the same limit as H-1B: Canada and Mexico only. A trip to the Dominican Republic needs a valid visa to come back.', CFR),
        s('To make the trip work, get a new H-4 visa before you go. If you apply in Mexico or Canada, you wait outside the U.S. until it is issued.', CFR),
        s('Getting into the Dominican Republic is a separate question. The section above shows what it asks of a Chinese passport and links the source.'),
        EN.noVisaBoard,
        EN.refused,
      ],
      faq: [
        f('What about Canada or Mexico instead?', 'Those work for H-4 on an expired visa, if your I-94 is unexpired and the trip is 30 days or less.', CFR),
        f('My H-1B spouse has a valid visa. Does that help me?', 'No. You need your own valid visa, or to qualify for automatic revalidation yourself.', CFR),
      ],
    },
    zh: {
      title: 'H-4 美签过期去多米尼加',
      h1: 'H-4 美签过期，去多米尼加共和国',
      intro: 'H-4 家属和 H-1B 一样受限，加勒比岛屿不在范围内。',
      steps: [
        s('H-4 家属和 H-1B 一样，只能用加拿大和墨西哥。去多米尼加的话，回美国需要有效签证。', CFR),
        s('想去就先办好新的 H-4 签证。如果在墨西哥或加拿大申请，签证没下来之前只能在境外等。', CFR),
        s('能不能进多米尼加是另一回事。上面那一节写了多米尼加对中国护照的要求，并附了来源。'),
        ZH.noVisaBoard,
        ZH.refused,
      ],
      faq: [
        f('改去加拿大或墨西哥呢？', '可以。只要 I-94 没过期、行程在 30 天以内，H-4 美签过期也能用。', CFR),
        f('H-1B 那一位的签证还有效，对我有帮助吗？', '没有。你要么有自己的有效签证，要么自己符合自动重新生效的条件。', CFR),
      ],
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
      steps: [
        s('Ask your program sponsor to sign your DS-2019 for travel, and check that it stays current past your return date.', CFR8),
        s('Keep the trip in Aruba only and under 30 days. Aruba is on the CBP list of adjacent islands.', CFR, CBP),
        s('Getting into Aruba is a separate question. Read the section above before you book, since an expired U.S. visa may not be enough for a Chinese passport.'),
        EN.airline,
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Can my J-2 spouse use the same rule?', 'Yes. J-2 dependents can use the islands rule too.', CFR, CFR8),
        f('What if my DS-2019 ends during the trip?', 'Then the rule does not help. You need a current DS-2019 when you come back.', CFR, CFR8),
      ],
    },
    zh: {
      title: 'J-1 美签过期去阿鲁巴',
      h1: 'J-1 交流访问者美签过期，去阿鲁巴',
      intro: '阿鲁巴在 CBP 的邻近岛屿名单上，持有效 DS-2019 的 J-1 可以用自动重新生效回美国。',
      steps: [
        s('找项目担保方在 DS-2019 上做旅行签字，并确认它的有效期能覆盖你回来的日子。', CFR8),
        s('整趟只去阿鲁巴，少于 30 天回来。阿鲁巴在 CBP 的邻近岛屿名单上。', CFR, CBP),
        s('能不能进阿鲁巴是另一回事。订票前先看上面那一节，中国护照只有过期美签可能不够。'),
        ZH.airline,
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('J-2 家属也能用吗？', '能，J-2 家属同样适用岛屿这条。', CFR, CFR8),
        f('DS-2019 在旅行期间到期了怎么办？', '那就用不了。回美国时 DS-2019 必须是有效的。', CFR, CFR8),
      ],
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
      steps: [
        s('Have the EAD card in your hand before you leave. SEVP says you need it to re-enter on OPT, along with your I-20 and a letter of employment if you have one.', ICE),
        s('Watch your unemployment days. If you go over the OPT limit while abroad, SEVP says you cannot re-enter in F-1 status.', ICE),
        EN.mexicoExpired,
        EN.only('Mexico'),
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('My OPT is still pending. Can I go?', 'SEVP says to travel with caution while OPT is pending, because USCIS can send a request for evidence or the EAD only to a U.S. address.', ICE),
        f('Does the 2026 fixed I-94 date rule apply to me?', 'A federal court vacated it on November 16, 2026. The ICE notice does not say how CBP is endorsing I-94s now, so check your I-94 after you return and ask your DSO if it shows a fixed date.', 'ice_vacatur'),
      ],
    },
    zh: {
      title: 'OPT 期间 F-1 美签过期，去墨西哥或加拿大',
      h1: 'OPT 期间 F-1 美签过期，短途去墨西哥',
      intro: 'OPT 期间仍然是 F-1 身份，同样适用这条规定。SEVP 还要求你随身带 EAD，有工作的话带雇佣信。',
      steps: [
        s('出发前 EAD 卡必须已经拿到手。SEVP 说明 OPT 期间再入境要出示 EAD，再加上 I-20，有工作的话带雇佣信。', ICE),
        s('留意失业天数。SEVP 说明，如果在境外期间超过 OPT 的失业上限，就不能再以 F-1 身份入境。', ICE),
        ZH.mexicoExpired,
        ZH.only('墨西哥'),
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('OPT 还在审，能出去吗？', 'SEVP 建议谨慎。USCIS 的补件通知和 EAD 只会寄到美国地址，人在境外可能收不到。', ICE),
        f('2026 年那条 I-94 固定日期的新规还适用吗？', '已经在 2026 年 11 月 16 日被联邦法院撤销。ICE 的通知没有说明 CBP 现在怎么签注 I-94，所以回来后上网查一下 I-94，如果上面是固定日期就问 DSO。', 'ice_vacatur'),
      ],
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
      steps: [
        s('Decide before you go whether you will apply. Once you apply for a new U.S. visa on the trip, automatic revalidation is off, even if you were otherwise eligible.', CFR, ICE),
        s('Contact the U.S. embassy or consulate in that country and book the interview before you travel. SEVP points students there for third-country applications.', ICE),
        s('Plan for a wait you cannot control. You cannot return until the visa is issued, and if it is refused you cannot come back as a student.', ICE),
        EN.mexicoExpired,
        s('Pack your passport, your I-20 signed for travel, your I-94 and proof of funds. The consulate and CBP will both want to see that you are still a student.', ICE),
        s('Once the visa is issued, you return on it under the normal rules, with your I-20 signed for travel.', ICE),
      ],
      faq: [
        f('Can I fall back on automatic revalidation if the visa is delayed?', 'No. A visa application that is pending or refused rules it out.', CFR, ICE),
        f('Does this apply to H-1B too?', 'Yes. The regulation bars anyone who applies for a new visa during the trip.', CFR),
        f('My earlier application is stuck in 221(g). Can I still use automatic revalidation?', 'It is unclear, so do not count on it. The SEVP FAQ lists a pending application, such as one in administrative processing, as ruling it out for M students. The regulation itself only bars applying for a new visa while abroad. Ask your DSO before you travel.', ICE, CFR),
      ],
    },
    zh: {
      title: '美签过期去墨西哥或加拿大第三国续签',
      h1: '在墨西哥或加拿大续签美签',
      intro: '只要在这趟行程中申请了新签证，就不能再用自动重新生效。新签证一旦被拖延或拒签，你只能在美国境外等。',
      steps: [
        s('出发前就想好要不要申请。这趟一旦申请了新的美国签证，自动重新生效就用不了了，哪怕你原本符合条件。', CFR, ICE),
        s('出行前联系当地的美国使领馆，把面签约好。SEVP 对第三国续签的建议就是直接联系那边的使领馆。', ICE),
        s('做好等的准备，时间不由你定。签证下来之前回不了美国，如果被拒签，就不能再以学生身份回来。', ICE),
        ZH.mexicoExpired,
        s('护照、有旅行签字的 I-20、I-94 和资金证明都带上。领馆和 CBP 都要确认你还是在读学生。', ICE),
        s('签证下来以后，按正常规则用新签证入境，I-20 记得有旅行签字。', ICE),
      ],
      faq: [
        f('签证被拖住了，还能退回去用自动重新生效吗？', '不能。签证申请在审或者被拒，都会排除自动重新生效。', CFR, ICE),
        f('H-1B 也一样吗？', '一样。法规对所有在行程中申请新签证的人都适用。', CFR),
        f('之前的申请卡在 221(g)，还能用自动重新生效吗？', '不确定，别指望它。SEVP FAQ 把还在行政审查的申请列为 M 类学生的排除情形之一，法规本身只禁止在境外期间申请新签证。出行前先问 DSO。', ICE, CFR),
      ],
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
      steps: [
        s('Count all the days you will be outside the U.S. If it is more than 30, the rule does not apply.', CFR, CFR8),
        s('Pick one: shorten the trip to under 30 days, or get a new F-1 visa before you go.', CFR, ICE),
        s('If you apply for the new visa in Mexico, you wait there until it is issued, and a refusal keeps you out as a student.', ICE),
        EN.mexicoExpired,
        EN.noVisaBoard,
        EN.refused,
      ],
      faq: [
        f('Is exactly 30 days fine?', 'It is a gray zone. The regulation says not more than 30 days, the ICE FAQ says less than thirty. Plan to come back a day earlier.', CFR, ICE),
        f('Is a long trip a problem for my F-1 status?', 'SEVP\'s general guidance for students is to keep trips abroad under five months.', ICE),
      ],
    },
    zh: {
      title: '美签过期，在墨西哥或加拿大待超过 30 天',
      h1: '超过 30 天的行程',
      intro: '这条规定只覆盖 30 天以内的离境。第 31 天就需要有效签证了。',
      steps: [
        s('把在美国境外的天数全部算一遍，超过 30 天，这条规定就不适用。', CFR, CFR8),
        s('二选一：要么把行程缩到少于 30 天，要么出发前先办好新的 F-1 签证。', CFR, ICE),
        s('如果在墨西哥申请新签证，签证下来之前只能在那边等，被拒签就不能再以学生身份回来。', ICE),
        ZH.mexicoExpired,
        ZH.noVisaBoard,
        ZH.refused,
      ],
      faq: [
        f('刚好 30 天行不行？', '灰色地带。法规写不超过 30 天，ICE FAQ 写少于 30 天。建议提前一天回来。', CFR, ICE),
        f('出去太久会影响 F-1 身份吗？', 'SEVP 给学生的一般建议是境外停留不超过五个月。', ICE),
      ],
    },
  },
  {
    slug: 'exactly-30-days',
    caseName: 'F-1, Mexico exactly 30 days',
    en: {
      title: 'Exactly 30 days outside the U.S. on an expired visa',
      h1: 'Exactly 30 days: a gray zone',
      intro: 'The regulation says "not exceeding 30 days". The ICE student FAQ says "less than thirty days". When two official sources disagree, plan for the stricter one.',
      steps: [
        s('Move the return to day 29 if you can. That satisfies both the regulation and the ICE FAQ.', CFR, ICE),
        s('If you cannot move it, carry a printout of 22 CFR 41.112(d) and the CBP carrier guide section on automatic revalidation. Both say 30 days or fewer.', CFR, CBP),
        s('Keep proof of the dates you left and came back, such as boarding passes, so the count is easy to show.'),
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Which source wins?', 'The regulation is the binding text, but the CBP officer decides at the border. Coming back one day earlier removes the question.', CFR, ADMIT),
        f('Does the ICE wording apply to H-1B?', 'The ICE FAQ is written for students. For other statuses the regulation\'s 30 days is the text to follow.', CFR, ICE),
      ],
    },
    zh: {
      title: '美签过期，在境外刚好 30 天',
      h1: '刚好 30 天：灰色地带',
      intro: '法规写的是“不超过 30 天”，ICE 学生 FAQ 写的是“少于 30 天”。两个官方来源不一致时，按更严格的那个安排。',
      steps: [
        s('能改就把回程改到第 29 天，这样法规和 ICE FAQ 两边都满足。', CFR, ICE),
        s('改不了的话，把 22 CFR 41.112(d) 和 CBP 承运人指南里讲自动重新生效的那一节打印出来，两份都写的是不超过 30 天。', CFR, CBP),
        s('把登机牌这类能证明出入境日期的东西留好，算天数时一目了然。'),
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('到底听谁的？', '有约束力的是法规，但在口岸拍板的是 CBP 官员。提前一天回来，这个问题就不存在了。', CFR, ADMIT),
        f('ICE 的说法对 H-1B 也适用吗？', 'ICE FAQ 是写给学生的。其他身份按法规的 30 天来。', CFR, ICE),
      ],
    },
  },
  {
    slug: 'cuba-trip-expired-visa',
    caseName: 'F-1, Cuba',
    en: {
      title: 'Cuba trip on an expired U.S. visa',
      h1: 'Cuba is excluded',
      intro: 'Cuba is the one island the rule names as excluded.',
      steps: [
        s('Cuba is excluded by name. No status can use automatic revalidation after a trip to Cuba.', CFR, CBP),
        s('A cruise that calls at a Cuban port counts as a Cuba trip, and so does any side trip there from Mexico.', CFR),
        s('To go, get a new U.S. visa first so you can return on a valid visa.', CFR),
        EN.noVisaBoard,
        EN.refused,
      ],
      faq: [
        f('What if my visa is still valid?', 'Then you return on that visa under the normal rules. The Cuba exclusion is only about automatic revalidation.', CFR),
        f('I am a Cuban national. Can I use the rule for Mexico?', 'No. The rule excludes nationals of countries the State Department identifies as supporting terrorism, and Cuba is one of them. They cannot use automatic revalidation at all.', CFR, 'state_sst', 'fr_cuba_sst'),
      ],
    },
    zh: {
      title: '美签过期去古巴',
      h1: '古巴被明确排除',
      intro: '古巴是规定里唯一被点名排除的岛。',
      steps: [
        s('古巴被点名排除。不管什么身份，去过古巴都不能用自动重新生效。', CFR, CBP),
        s('邮轮停靠古巴港口也算去了古巴，从墨西哥顺路去一趟古巴也一样。', CFR),
        s('想去的话，先办好新的美国签证，用有效签证回来。', CFR),
        ZH.noVisaBoard,
        ZH.refused,
      ],
      faq: [
        f('签证还有效的话呢？', '那就按正常规则用这张签证回来。古巴的排除只针对自动重新生效。', CFR),
        f('我是古巴国籍，去墨西哥能用吗？', '不能。规定排除国务院认定为支持恐怖主义的国家的公民，古巴就在其中，这些公民完全不能用自动重新生效。', CFR, 'state_sst', 'fr_cuba_sst'),
      ],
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
      steps: [
        s('Central America is not contiguous territory or an adjacent island, so you need a valid U.S. visa to come back.', CFR),
        s('A stop in Mexico on the way does not fix this. Visiting any other country on the same trip breaks the rule.', CFR),
        s('Renew the visa before you go. If you apply abroad, you wait outside the U.S. until it is issued.', CFR, ICE),
        s('Costa Rica\'s own entry rule for a Chinese passport also depends on your U.S. visa. See the section above for what it asks and its source.'),
        EN.noVisaBoard,
        EN.refused,
      ],
      faq: [
        f('Is Panama any different?', 'No. Panama is also outside the rule.', CFR),
        f('Belize and Guatemala border Mexico. Do they count?', 'No. Only Canada and Mexico count as contiguous territory.', CFR),
      ],
    },
    zh: {
      title: '美签过期去哥斯达黎加或巴拿马',
      h1: '哥斯达黎加、巴拿马等中美洲国家',
      intro: '中美洲既不和美国接壤，也不是邻近岛屿。回美国需要有效美签。',
      steps: [
        s('中美洲既不和美国接壤，也不是邻近岛屿，回美国需要有效签证。', CFR),
        s('中途在墨西哥停一下也没用。同一趟行程只要去了别的国家，就不符合规定。', CFR),
        s('出发前先续签。如果在境外申请，签证没下来之前只能在美国境外等。', CFR, ICE),
        s('哥斯达黎加对中国护照的入境要求本身也和美签挂钩，具体条件和来源看上面那一节。'),
        ZH.noVisaBoard,
        ZH.refused,
      ],
      faq: [
        f('巴拿马有区别吗？', '没有，巴拿马同样不在范围内。', CFR),
        f('伯利兹、危地马拉和墨西哥接壤，算不算？', '不算。只有加拿大和墨西哥算与美国接壤。', CFR),
      ],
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
      steps: [
        s('For M students, the regulation covers Canada and Mexico only. The Bahamas does not qualify.', CFR8, CFR),
        s('Mexico or Canada can work instead, with an I-20 signed for travel by your DSO and a trip under 30 days.', ICE, CFR8),
        s('For the Bahamas, get a new M-1 visa before you go.', CFR),
        s('Whichever trip you pick, make sure you can come back before your program end date. SEVP lists that as a condition for M students.', ICE),
        EN.noVisaBoard,
        EN.refused,
      ],
      faq: [
        f('Can my M-2 child go to the Bahamas?', 'No. The islands rule is for F and J students and their dependents, not M.', CFR8),
        f('What else rules it out for M students?', 'SEVP lists a pending or refused new visa application, a terminated SEVIS record, and more than thirty days abroad.', ICE),
      ],
    },
    zh: {
      title: 'M-1 学生美签过期去巴哈马',
      h1: 'M-1 学生美签过期，去巴哈马',
      intro: 'M 类学生只能去加拿大和墨西哥，岛屿只对 F、J 开放。',
      steps: [
        s('对 M 类学生，法规只覆盖加拿大和墨西哥，巴哈马不在里面。', CFR8, CFR),
        s('改去墨西哥或加拿大可以，I-20 要有 DSO 的旅行签字，行程少于 30 天。', ICE, CFR8),
        s('一定要去巴哈马的话，先办好新的 M-1 签证。', CFR),
        s('不管去哪，都要保证能在项目结束日期之前回来。SEVP 把这一条列为 M 类学生的条件。', ICE),
        ZH.noVisaBoard,
        ZH.refused,
      ],
      faq: [
        f('M-2 的孩子能去巴哈马吗？', '不能。岛屿这条只给 F、J 学生和家属，M 类不包括在内。', CFR8),
        f('M 类学生还有哪些情况不能用？', 'SEVP 列了这几种：新签证申请在审或被拒、SEVIS 记录被终止、在境外超过 30 天。', ICE),
      ],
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
      steps: [
        s('Check your case status first. If the H-1B petition and change of status are both still pending, do not leave. USCIS says the change of status is then considered abandoned.', 'uscis_capgap'),
        s('Once it is approved, USCIS says a cap-gap student can generally travel and come back in F-1, if they return before the H-1B start date and meet the other conditions. Ask your DSO before you book.', 'uscis_capgap'),
        EN.mexicoMulti,
        s('At the port of entry you must satisfy the CBP officer that you can be admitted. USCIS notes that CBP makes the final call.', ADMIT, 'uscis_capgap'),
        EN.refused,
      ],
      faq: [
        f('How long does cap-gap last?', 'Until April 1 of the fiscal year the H-1B is for, or the petition start date if that comes first.', 'uscis_capgap'),
        f('What if I already left while it was pending?', 'USCIS treats the change of status as abandoned. Talk to your employer\'s attorney before you try to come back.', 'uscis_capgap'),
      ],
    },
    zh: {
      title: 'cap-gap 或转换身份审理中，能去墨西哥或加拿大吗？',
      h1: '转换身份审理中或处于 cap-gap',
      intro: 'USCIS 说明，H-1B 转换身份还在审理中就出境，转换身份申请会被视为放弃。获批之后，cap-gap 期间出行才有可能。',
      steps: [
        s('先查案件状态。H-1B 申请和转换身份都还在审，就别出境。USCIS 说明这时出境，转换身份申请会被视为放弃。', 'uscis_capgap'),
        s('获批之后，USCIS 说明 cap-gap 学生一般可以出境再以 F-1 回来，前提是在 H-1B 生效日之前回来，并满足其他条件。订票前先问 DSO。', 'uscis_capgap'),
        ZH.mexicoMulti,
        s('到了口岸，要让 CBP 官员认可你可以入境。USCIS 也说了，最终由 CBP 决定。', ADMIT, 'uscis_capgap'),
        ZH.refused,
      ],
      faq: [
        f('cap-gap 到什么时候结束？', '到 H-1B 所属财年的 4 月 1 日，或者到申请批准的生效日，以早的为准。', 'uscis_capgap'),
        f('审理中已经出境了怎么办？', 'USCIS 会把转换身份视为放弃。回来之前先和公司的移民律师商量。', 'uscis_capgap'),
      ],
    },
  },
  // New scenarios, each backed by a case in avr-cases.ts.
  {
    slug: 'h4-expired-visa-canada',
    caseName: 'H-4, expired H-4 visa, Canada 5 days, unexpired I-94',
    country: 'canada',
    en: {
      title: 'H-4 with an expired visa: can I visit Canada and come back?',
      h1: 'H-4 dependent, expired visa, a few days in Canada',
      intro: 'H-4 spouses and children can use automatic revalidation for Canada and Mexico, as long as their own I-94 is still valid. The islands are not open to H-4.',
      steps: [
        s('Check your own I-94 online. It must be unexpired on the day you come back. H-4 dependents are admitted for the same period as the H-1B spouse, so their status matters too.', CFR, 'cfr8_214_2h9iv'),
        EN.canada,
        s('Carry your passport, the expired H-4 visa, your I-94 and your I-797. A copy of your spouse\'s I-797 helps the officer see that the H-1B is current.', CFR, 'cfr8_214_2h9iv'),
        EN.only('Canada'),
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Can I go to the Bahamas instead?', 'Not on an expired visa. For H-4 the rule covers only Canada and Mexico.', CFR),
        f('Does my H-1B spouse have to travel with me?', 'The rule does not ask for that. What matters is that your own I-94 and status are valid when you come back.', CFR),
        f('What if my H-4 extension is still pending?', 'If your I-94 has already expired, automatic revalidation does not work. It must show an unexpired stay that covers your return.', CFR),
      ],
    },
    zh: {
      title: 'H-4 美签过期，能去加拿大再回美国吗？',
      h1: 'H-4 家属美签过期，去加拿大几天',
      intro: 'H-4 配偶和子女去加拿大、墨西哥可以用自动重新生效，前提是自己的 I-94 仍然有效。加勒比岛屿对 H-4 不开放。',
      steps: [
        s('上网查你自己的 I-94，回来那天必须还没到期。H-4 的停留期跟着 H-1B 配偶走，所以对方的身份也要有效。', CFR, 'cfr8_214_2h9iv'),
        ZH.canada,
        s('护照、过期的 H-4 签证、I-94 和 I-797 都带上。再带一份配偶的 I-797 复印件，方便官员确认 H-1B 还有效。', CFR, 'cfr8_214_2h9iv'),
        ZH.only('加拿大'),
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('改去巴哈马行不行？', '美签过期就不行。H-4 只能用加拿大和墨西哥。', CFR),
        f('H-1B 配偶必须和我一起走吗？', '规定没有这个要求。关键是你自己回来时 I-94 和身份都有效。', CFR),
        f('H-4 延期还在审怎么办？', '如果 I-94 已经过期，就用不了自动重新生效。I-94 必须显示一个能覆盖回程日期的有效停留期。', CFR),
      ],
    },
  },
  {
    slug: 'l1-expired-visa-canada',
    caseName: 'L-1, expired L-1 visa, Canada 4 days, unexpired I-94',
    country: 'canada',
    en: {
      title: 'L-1 with an expired visa stamp: Canada trip check',
      h1: 'L-1, expired visa stamp, 4 days in Canada',
      intro: 'L-1 workers can come back from a short Canada or Mexico trip on an expired L-1 visa, as long as the I-94 is still valid and the trip stays within the rule.',
      steps: [
        s('Look up your I-94 online. The visa stamp can be expired, but the I-94 must show an unexpired stay that covers the day you come back.', CFR),
        EN.canada,
        s('Carry your passport, the expired L-1 visa, your I-94, your I-797 approval notice, a recent employer letter and pay stubs. Together they show you are going back to the same job.', CFR),
        EN.only('Canada'),
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Can I renew my L-1 visa in Canada on the same trip?', 'You can apply, but then automatic revalidation no longer applies. If the visa is delayed or refused, you wait outside the U.S.', CFR),
        f('Does my L-2 spouse get the same benefit?', 'Yes. The rule is not limited to the principal. Your spouse needs their own unexpired I-94 and the same short trip.', CFR),
      ],
    },
    zh: {
      title: 'L-1 签证过期，去加拿大能回来吗？',
      h1: 'L-1 签证过期，去加拿大 4 天',
      intro: '只要 I-94 仍然有效、行程符合规定，L-1 用过期的签证也能从加拿大或墨西哥短途回来。',
      steps: [
        s('上网查 I-94。签证可以过期，但 I-94 必须显示一个能覆盖回程日期的有效停留期。', CFR),
        ZH.canada,
        s('护照、过期的 L-1 签证、I-94、I-797 批准通知，再加上近期的在职证明和工资单，一起说明你回来还是做同一份工作。', CFR),
        ZH.only('加拿大'),
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('能顺便在加拿大续签 L-1 吗？', '可以申请，但一申请就不能再用自动重新生效。签证被拖或被拒，就只能在美国境外等。', CFR),
        f('L-2 配偶也能这样走吗？', '可以，规定不限于主申请人。配偶需要有自己的有效 I-94，行程同样要短。', CFR),
      ],
    },
  },
  {
    slug: 'single-entry-visa-used-canada',
    caseName: 'Valid single-entry visa already used, Canada 5 days',
    country: 'canada',
    en: {
      title: 'Single-entry U.S. visa already used: can I visit Canada and come back?',
      h1: 'Single-entry visa, already used, short trip to Canada',
      intro: 'Your visa has not reached its expiry date, but it only allowed one entry and you used it. Automatic revalidation speaks of an expired visa, so this case is not clearly covered.',
      steps: [
        s('Check how many entries your visa allows. If it allows one and you used it to come in, you are in this situation even though the expiry date has not passed.'),
        s('The rule speaks of an expired visa, or any visa after a change of status. Whether a used single-entry visa counts is not spelled out, so ask your DSO or CBP before you book.', CFR),
        s('The safe path is a new visa before the trip. If you apply in Canada or Mexico on the trip instead, automatic revalidation is off and you wait outside the U.S. until it is issued.', CFR, ICE),
        EN.canada,
        s('Mexico is no easier. A Chinese passport needs a U.S. visa with multiple entries, or at least two, to enter Mexico without a Mexican visa.', TIJUANA),
        EN.refused,
      ],
      faq: [
        f('Is a used single-entry visa the same as an expired one?', 'The regulation does not say. It covers an expired visa, or any visa after a change of status. Treat it as unverified.', CFR),
        f('Can I go to Mexico instead?', 'The U.S. side has the same open question. The Mexican side is harder: the Chinese consulate in Tijuana says the U.S. visa must allow multiple entries or at least two.', CFR, TIJUANA),
      ],
    },
    zh: {
      title: '单次入境美签已经用过，能去加拿大再回来吗？',
      h1: '单次入境签证已用过，短途去加拿大',
      intro: '签证还没到期，但只能入境一次，而且你已经用掉了。自动重新生效说的是“过期的签证”，这种情况条文没有写清楚。',
      steps: [
        s('先看签证能入境几次。如果只能一次，并且你入境时已经用掉了，那即使还没到期，你也属于这种情况。'),
        s('规定说的是过期的签证，或者转换身份之后的签证。用过的单次签证算不算，条文没有写明，订票前先问 DSO 或 CBP。', CFR),
        s('最稳的办法是出发前办好新签证。如果改成在加拿大或墨西哥申请，自动重新生效就用不了，签证下来之前只能在境外等。', CFR, ICE),
        ZH.canada,
        s('改去墨西哥也不省事。中国护照免签进墨西哥，要求美签可以多次入境，或者至少两次入境。', TIJUANA),
        ZH.refused,
      ],
      faq: [
        f('用过的单次签证等于过期签证吗？', '法规没有说。条文只写了过期的签证，或者转换身份之后的签证。按无法核实处理。', CFR),
        f('改去墨西哥呢？', '回美国这一头同样说不清。进墨西哥那一头更难：中国驻蒂华纳总领馆说明，美签必须可以多次入境或至少两次入境。', CFR, TIJUANA),
      ],
    },
  },
  {
    slug: 'f1-chinese-passport-japan',
    caseName: 'Chinese F-1, expired visa, two weeks in Japan',
    country: 'japan',
    en: {
      title: 'F-1 with an expired visa and a Chinese passport: can I go to Japan for winter break?',
      h1: 'F-1 student, Chinese passport, expired visa, two weeks in Japan',
      intro: 'Japan is outside the automatic revalidation area, so an expired F-1 visa cannot bring you back. Getting into Japan on a mainland Chinese passport is a separate question with its own visa.',
      steps: [
        s('Japan is not Canada, Mexico or an adjacent island, so automatic revalidation cannot bring you back. With an expired F-1 visa you need a new one before you return.', CFR),
        s('If you apply for the new F-1 visa abroad, you cannot return until it is issued, and a refusal keeps you out as a student. Leave room in the schedule.', ICE),
        s('Getting into Japan is its own question. The section above shows what Japan asks of a mainland Chinese passport and links the Japanese government source.'),
        s('If your F-1 visa is still valid, none of this applies. You return on it under the normal rules, with a travel-signed I-20 and a passport valid six months past your return, unless your country is on the State Department six-month list.', CFR, ICE, 'cfr8_214_1a3', 'fam_403_9'),
        EN.noVisaBoard,
        EN.refused,
      ],
      faq: [
        f('Can I go to Japan with a valid F-1 visa?', 'For the U.S. side, yes. A valid visa is not limited to Canada, Mexico or the islands. You still need a travel-signed I-20.', CFR, ICE),
        f('Can I stop in Japan on the way back from China?', 'Yes, but you still need a valid F-1 visa when you land in the U.S., because the trip is not to Canada, Mexico or an island.', CFR),
        f('What if I am on OPT?', 'The same destination rule applies. SEVP also wants your EAD card in hand and a letter of employment if you have one.', CFR, ICE),
      ],
    },
    zh: {
      title: 'F-1 美签过期、中国护照，寒假能去日本吗？',
      h1: 'F-1 学生，中国护照，美签过期，去日本两周',
      intro: '日本不在自动重新生效的范围内，美签过期就没法靠它回美国。中国大陆护照进日本是另一回事，要单独办日本签证。',
      steps: [
        s('日本不是加拿大、墨西哥，也不是邻近岛屿，所以不能靠自动重新生效回来。F-1 签证过期的话，回美国之前要先办新签证。', CFR),
        s('如果在境外办新的 F-1 签证，签证下来之前回不了美国，被拒签就不能再以学生身份回来。行程里多留点余地。', ICE),
        s('能不能进日本是另一回事。上面那一节写了日本对中国大陆护照的要求，并附了日本政府的来源。'),
        s('如果 F-1 签证还有效，上面这些都不用管。按正常规则用这张签证回来，I-20 要有旅行签字，护照有效期要比回来的日子多出六个月，除非你的国家在国务院“护照额外加六个月”名单上。', CFR, ICE, 'cfr8_214_1a3', 'fam_403_9'),
        ZH.noVisaBoard,
        ZH.refused,
      ],
      faq: [
        f('F-1 签证有效的话，能去日本吗？', '回美国这一头可以，有效签证不限于加拿大、墨西哥和岛屿。I-20 照样要有旅行签字。', CFR, ICE),
        f('回国之后顺路去日本再回美国呢？', '可以，但落地美国时还是要有有效的 F-1 签证，因为这趟不是去加拿大、墨西哥或岛屿。', CFR),
        f('OPT 期间呢？', '目的地规则一样。SEVP 另外要求随身带 EAD 卡，有工作的话带雇佣信。', CFR, ICE),
      ],
    },
  },
  {
    slug: 'f2-expired-visa-jamaica',
    caseName: 'F-2 dependent, expired visa, Jamaica 5 days',
    country: 'jamaica',
    en: {
      title: 'F-2 spouse or child with an expired visa: Jamaica trip',
      h1: 'F-2 dependent, expired visa, 5 days in Jamaica',
      intro: 'The adjacent islands rule covers the spouse and children of F and J students, not only the students. Jamaica is on the list.',
      steps: [
        s('Check that the F-1 student is in active status and that you have your own current I-20. Ask the F-1\'s DSO to sign it for travel.', ICE),
        s('Keep the whole trip in Jamaica and under 30 days. Jamaica is on the CBP list of adjacent islands, which F and J dependents can use.', CFR, CBP, 'ina_101b5'),
        s('Carry your passport, the expired F-2 visa, your I-20, your I-94 and a copy of the F-1\'s I-20. If the F-1 is on OPT, add a copy of their EAD.', ICE),
        EN.airline,
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Can I travel without the F-1 student?', 'Yes. SEVP says dependents may travel without the F-1, as long as the F-1 is in valid status.', ICE),
        f('Could an H-4 spouse do the same trip?', 'No. The islands are open only to F and J students and their dependents.', CFR),
      ],
    },
    zh: {
      title: 'F-2 家属美签过期，去牙买加',
      h1: 'F-2 家属美签过期，去牙买加 5 天',
      intro: '邻近岛屿这条不只给学生本人，F、J 学生的配偶和子女也适用。牙买加在名单上。',
      steps: [
        s('先确认 F-1 那一位身份有效，你自己也有有效的 I-20。找 F-1 的 DSO 在你的 I-20 上做旅行签字。', ICE),
        s('整趟只待在牙买加，少于 30 天回来。牙买加在 CBP 的邻近岛屿名单上，F、J 家属可以用。', CFR, CBP, 'ina_101b5'),
        s('护照、过期的 F-2 签证、你的 I-20、I-94，再加一份 F-1 的 I-20 复印件。F-1 在 OPT 期间的话，再带一份对方的 EAD 复印件。', ICE),
        ZH.airline,
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('F-1 不同行，我自己能去吗？', '可以。SEVP 说明家属可以单独出行，前提是 F-1 身份有效。', ICE),
        f('H-4 配偶能这样走吗？', '不能。岛屿只对 F、J 学生和家属开放。', CFR),
      ],
    },
  },
  {
    slug: 'b1b2-expired-visa-mexico',
    caseName: 'B-1/B-2 visitor, expired visa, Mexico 7 days, unexpired I-94',
    country: 'mexico',
    en: {
      title: 'B-1/B-2 visitor with an expired visa: side trip to Mexico',
      h1: 'B-1/B-2 visitor, expired visa, a week in Mexico',
      intro: 'Visitors can use automatic revalidation too, if the I-94 from their last entry is still valid on the day they come back. For a Chinese passport the hard part is getting into Mexico.',
      steps: [
        s('Look up your I-94 online. The admit-until date must still be in the future on the day you come back.', CFR),
        EN.mexicoExpired,
        EN.only('Mexico'),
        EN.airline,
        EN.inspect,
        EN.refused,
      ],
      faq: [
        f('Can I go to the Bahamas instead?', 'Not on an expired visa. Outside F and J students and their dependents, the rule covers only Canada and Mexico.', CFR),
        f('Can I use an expired B visa to enter Mexico?', 'The Mexican consulate in Yuma says no. With an expired U.S. visa you apply for a Mexican visa at a Mexican consulate.', YUMA),
      ],
    },
    zh: {
      title: 'B-1/B-2 美签过期，顺路去墨西哥',
      h1: 'B-1/B-2 访客美签过期，去墨西哥一周',
      intro: '访客也能用自动重新生效，前提是上次入境的 I-94 在回来那天仍然有效。对中国护照来说，难的是进墨西哥。',
      steps: [
        s('上网查 I-94，回来那天 admit until 的日期必须还没到。', CFR),
        ZH.mexicoExpired,
        ZH.only('墨西哥'),
        ZH.airline,
        ZH.inspect,
        ZH.refused,
      ],
      faq: [
        f('改去巴哈马行不行？', '美签过期就不行。除了 F、J 学生和家属，这条规定只覆盖加拿大和墨西哥。', CFR),
        f('过期的 B 签证能用来进墨西哥吗？', '墨西哥驻尤马领事馆说不行。美签过期要去墨西哥领事馆办墨西哥签证。', YUMA),
      ],
    },
  },
  {
    slug: 'h1b-i94-expired-extension-pending',
    caseName: 'H-1B, I-94 expired with extension pending',
    country: 'mexico',
    en: {
      title: 'H-1B with an expired I-94 and an extension pending: can I go to Mexico?',
      h1: 'H-1B, I-94 expired, extension still pending',
      intro: 'Automatic revalidation needs an unexpired I-94. If your old I-94 date has passed and USCIS has not yet approved the extension, the rule does not cover the return.',
      steps: [
        s('Look up your I-94 online. If its date has passed and the extension is still pending, automatic revalidation will not bring you back.', CFR),
        s('The simplest fix is to wait until USCIS approves the extension and you have the new approval notice in hand.'),
        s('If you must travel, plan on getting a new H-1B visa before you come back. If you apply in Mexico or Canada, you wait outside the U.S. until it is issued.', CFR),
        EN.mexicoMulti,
        EN.noVisaBoard,
        EN.refused,
      ],
      faq: [
        f('My I-94 still has a few weeks left. Does that work?', 'Yes, if you come back before the I-94 date and meet the other conditions.', CFR),
        f('Does the same apply to my H-4 family?', 'Yes. Each person\'s own I-94 has to be unexpired when they come back.', CFR),
      ],
    },
    zh: {
      title: 'H-1B 的 I-94 已过期、延期还在审，能去墨西哥吗？',
      h1: 'H-1B，I-94 已过期，延期还在审',
      intro: '自动重新生效要求 I-94 没过期。如果旧 I-94 已经到期，USCIS 又还没批延期，回程就不在这条规定的范围内。',
      steps: [
        s('上网查 I-94。日期已经过了、延期还在审，就不能靠自动重新生效回来。', CFR),
        s('最省事的办法是等 USCIS 批下延期，新的批准通知拿到手再走。'),
        s('非走不可的话，就按回来之前先拿到新 H-1B 签证来安排。如果在墨西哥或加拿大申请，签证没下来之前只能在境外等。', CFR),
        ZH.mexicoMulti,
        ZH.noVisaBoard,
        ZH.refused,
      ],
      faq: [
        f('I-94 还剩几个星期，行不行？', '行，只要在 I-94 到期前回来，并满足其他条件。', CFR),
        f('H-4 家属也一样吗？', '一样。每个人自己的 I-94 在回来时都必须没过期。', CFR),
      ],
    },
  },
  {
    slug: 'f1-mexico-side-trip-guatemala',
    caseName: 'F-1, Mexico then a side trip to Guatemala',
    country: 'mexico',
    en: {
      title: 'Expired F-1 visa: Mexico trip with a side trip to Guatemala',
      h1: 'F-1, expired visa, Mexico plus a side trip to Guatemala',
      intro: 'The whole absence has to be spent in the qualifying places. A side trip from Mexico into Guatemala, or anywhere else, ends automatic revalidation for that trip.',
      steps: [
        s('The rule needs the whole absence spent in Canada, Mexico or, for students, the adjacent islands. A side trip to Guatemala, even for a day, ends the benefit.', CFR, CBP),
        s('Choose one: drop Guatemala, or get a new F-1 visa before the trip so you do not need automatic revalidation.', CFR),
        s('A connection through a third country without leaving the airport is not covered by any official text we found. Book direct if you can.', CFR),
        EN.mexicoExpired,
        EN.refused,
      ],
      faq: [
        f('What if I fly through Panama to get to Mexico?', 'We found no official text on connections. Treat it as unverified and ask CBP before you book.', CFR),
        f('Belize and Guatemala border Mexico. Do they count?', 'No. Only Canada and Mexico count as contiguous territory.', CFR),
      ],
    },
    zh: {
      title: 'F-1 美签过期去墨西哥，顺路去危地马拉',
      h1: 'F-1 美签过期，墨西哥顺路去危地马拉',
      intro: '整段离境时间都必须在符合条件的地方。从墨西哥顺路去一趟危地马拉或别的国家，这趟就不能用自动重新生效。',
      steps: [
        s('规定要求整段离境时间只在加拿大、墨西哥，学生还可以加上邻近岛屿。顺路去危地马拉，哪怕一天，也就不能用了。', CFR, CBP),
        s('二选一：去掉危地马拉，或者出发前办好新的 F-1 签证，这样就不需要自动重新生效。', CFR),
        s('在第三国转机、不出机场算不算，我们没找到官方说明。能订直飞就订直飞。', CFR),
        ZH.mexicoExpired,
        ZH.refused,
      ],
      faq: [
        f('经巴拿马转机去墨西哥呢？', '我们没找到关于转机的官方说明。按无法核实处理，订票前问 CBP。', CFR),
        f('伯利兹、危地马拉和墨西哥接壤，算不算？', '不算。只有加拿大和墨西哥算与美国接壤。', CFR),
      ],
    },
  },
];

export const scenarioCase = (s: Scenario) => {
  const c = CASES.find((x) => x.name === s.caseName);
  if (!c) throw new Error(`Scenario ${s.slug} points to a missing case: ${s.caseName}`);
  return c;
};

/** A scenario's text in the reader's language. French and Spanish are translated from English. */
export const scenarioText = (sc: Scenario, lang: Lang): Scenario['en'] => (lang === 'zh' ? sc.zh : translateDeep(lang, sc.en));
