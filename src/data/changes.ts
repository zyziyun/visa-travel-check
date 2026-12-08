// Dated rule changes that affect the checker or the country table.
// Each entry cites a source from the registry, so the feed stays primary-source only.
export interface Change {
  date: string;
  en: string;
  zh: string;
  sources: string[];
}

export const CHANGES: Change[] = [
  {
    date: '2026-12-08',
    en: 'This site now uses the State Department six-month passport list from 9 FAM instead of the older ICE list. Mainland China is still not on it; Hong Kong, Macau and Taiwan are.',
    zh: '本站改用国务院 9 FAM 里的护照“加六个月”名单，不再用 ICE 的旧名单。中国大陆护照仍然不在名单上，中国香港、中国澳门、中国台湾在。',
    sources: ['fam_403_9'],
  },
  {
    date: '2026-09-15',
    en: 'New F and J admissions get a fixed end date instead of D/S. Automatic revalidation itself was kept. People admitted for D/S before this date move to the later of their program end date or EAD expiry, capped at four years.',
    zh: '新入境的 F、J 拿到固定截止日期，不再是 D/S。自动重新生效本身保留。在这之前以 D/S 入境的人，停留期改为项目结束日期和 EAD 到期日中较晚的那个，最长四年。',
    sources: ['fr_fixed_admission', 'cfr8_214_1m'],
  },
  {
    date: '2026-08-24',
    en: 'Syria is no longer a state sponsor of terrorism. The ICE and CBP pages still list Syrian nationals as excluded, so the checker returns "check" for them.',
    zh: '叙利亚被移出支持恐怖主义国家名单。ICE 和 CBP 的页面仍然把叙利亚公民列为排除对象，所以自查结果对他们显示“需要确认”。',
    sources: ['fr_syria_rescission'],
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
