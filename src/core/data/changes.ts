// Dated rule changes that affect the checker or the country table.
// Each entry cites a source from the registry, so the feed stays primary-source only.
export interface Change {
  date: string;
  en: string;
  zh: string;
  sources: string[];
  /** Country pages whose row changed; each page carries its own official source. */
  countries?: string[];
}

const ENTRIES: Change[] = [
  {
    date: '2026-12-08',
    en: 'Added 18 destinations, so the country table now covers 69. Each new row cites an official source and its date.',
    zh: '新增 18 个目的地，国家表现在共 69 个。每一行新数据都注明了官方来源和核实日期。',
    sources: [],
  },
  {
    date: '2026-12-01',
    en: 'Brazil announced it will extend visa-free entry for Chinese passports to December 31, 2028. The table keeps the published end date of December 31, 2026 until the extension is in force.',
    zh: '巴西宣布对中国护照的免签政策延长到 2028 年 12 月 31 日。延期正式生效前，国家表仍按已公布的 2026 年 12 月 31 日到期处理。',
    sources: [],
    countries: ['brazil'],
  },
  {
    date: '2026-11-01',
    en: 'Montenegro now requires a visa from Chinese passport holders, but a valid U.S. visa still gets you in for up to 30 days, and no later than the date the U.S. visa expires.',
    zh: '黑山开始要求中国护照办签证，但持有效美签仍可免签入境，最多停留 30 天，并且不能超过美签到期日。',
    sources: [],
    countries: ['montenegro'],
  },
  {
    date: '2026-12-08',
    en: 'This site now uses the State Department six-month passport list from 9 FAM instead of the older ICE list. Mainland China is still not on it; Hong Kong, Macau and Taiwan are.',
    zh: '本站改用国务院 9 FAM 里的护照“加六个月”名单，不再用 ICE 的旧名单。中国大陆护照仍然不在名单上，中国香港、中国澳门、中国台湾在。',
    sources: ['fam_403_9'],
  },
  {
    date: '2026-11-16',
    en: 'A federal court in Massachusetts vacated the September 2026 rule that replaced D/S with fixed I-94 dates. The ICE notice does not say how CBP is endorsing I-94s now, so check yours after you return. Automatic revalidation was not affected either way.',
    zh: '马萨诸塞州联邦法院撤销了 2026 年 9 月用固定日期取代 D/S 的新规。ICE 的通知没有说明 CBP 现在怎么签注 I-94，回来后请查一下自己的 I-94。自动重新生效不受影响。',
    sources: ['ice_vacatur', 'fr_fixed_admission'],
  },
  {
    date: '2026-09-15',
    en: 'Thailand ended its one-sided 60-day visa-free policy. Chinese passports still enter visa-free under the bilateral agreement, for up to 30 days per stay.',
    zh: '泰国取消单方面 60 天免签。中国护照仍可按中泰互免协定免签入境，每次最多停留 30 天。',
    sources: [],
    countries: ['thailand'],
  },
  {
    date: '2026-09-15',
    en: 'New F and J admissions get a fixed end date instead of D/S. Automatic revalidation itself was kept. A court vacated this rule on November 16, 2026.',
    zh: '新入境的 F、J 拿到固定截止日期，不再是 D/S。自动重新生效本身保留。这条新规已在 2026 年 11 月 16 日被法院撤销。',
    sources: ['fr_fixed_admission'],
  },
  {
    date: '2026-08-24',
    en: 'Syria is no longer a state sponsor of terrorism. The ICE and CBP pages still list Syrian nationals as excluded, so the checker returns "check" for them.',
    zh: '叙利亚被移出支持恐怖主义国家名单。ICE 和 CBP 的页面仍然把叙利亚公民列为排除对象，所以自查结果对他们显示“需要确认”。',
    sources: ['fr_syria_rescission'],
  },
  {
    date: '2026-05-11',
    en: 'Brazil started visa-free entry for Chinese passports, up to 30 days in total per migratory year.',
    zh: '巴西开始对中国护照免签，每个移民年度累计最多停留 30 天。',
    sources: [],
    countries: ['brazil'],
  },
  {
    date: '2026-01-01',
    en: 'Proclamation 10998 took effect. It suspends visas for some nationalities in full and for others only for B, F, M and J visas. It applies to people outside the U.S. without a valid visa on that date.',
    zh: '第 10998 号总统公告生效。部分国籍的签证全面暂停，另一部分只暂停 B、F、M、J 签证。只适用于生效当天在美国境外且没有有效签证的人。',
    sources: ['proc_10998'],
  },
  {
    date: '2025-03-26',
    en: 'The State Department revised its list of countries whose passports count as valid for six months past the printed expiry.',
    zh: '国务院更新了护照有效期可按到期日再加六个月计算的国家名单。',
    sources: ['fam_403_9'],
  },
];

/** Newest first; entries on the same day keep their written order. */
export const CHANGES: Change[] = [...ENTRIES].sort((a, b) => b.date.localeCompare(a.date));
