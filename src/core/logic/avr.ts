// Automatic visa revalidation (AVR) decision engine.
// Pure function, no DOM. Every reason carries the source ids that support it.
// Legal basis: 22 CFR 41.112(d), 8 CFR 214.1. See src/core/data/sources.ts.

import {
  ADJACENT_ISLANDS,
  CONFLICT_NATIONALITIES,
  CONTIGUOUS,
  PROCLAMATION_FULL,
  PROCLAMATION_PARTIAL,
  SIX_MONTH_CLUB,
  SST_NATIONALITIES,
  US_TERRITORIES,
} from '../data/avr-data';

export const STATUSES = [
  'F-1', 'F-2', 'J-1', 'J-2', 'M-1', 'M-2',
  'H-1B', 'H-4', 'L-1', 'L-2', 'O-1', 'E', 'B-1/B-2', 'other',
] as const;
export type Status = (typeof STATUSES)[number];

export type YesNo = 'yes' | 'no';

export interface AvrInput {
  /** ISO alpha-2 code of the passport you will travel on. */
  nationality: string;
  /** Any other citizenship you hold, or '' for none. */
  secondNationality: string;
  /** The status shown on your current I-94 or I-20 / DS-2019. */
  status: Status;
  /** F-1 only: on post-completion OPT or STEM OPT. */
  onOpt: YesNo;
  /** OPT only: EAD card in hand and valid on the return date; `no` means OPT is approved but the card is not in hand; `pending` means the OPT application is still pending. */
  optEad: YesNo | 'pending';
  /** The newest U.S. visa stamp you hold, in any passport. */
  visaStamp: 'expired' | 'unexpired' | 'none';
  /** Unexpired visas only: entries left on it. */
  visaEntries: 'multiple' | 'single_unused' | 'single_used';
  /** Is that visa stamp in the same classification as your current status? */
  visaMatchesStatus: YesNo;
  /** Has a consulate or CBP revoked or cancelled that visa? */
  visaRevoked: YesNo | 'unsure';
  /** Destination id: canada, mexico, an adjacent island id, cuba, a US territory id, or other. */
  destination: string;
  /** Will the trip include any country outside the places that qualify? */
  otherCountries: 'no' | 'transit' | 'yes';
  /** Total days outside the United States. */
  tripDays: number;
  /** Does your I-94 show an unexpired admission (or D/S still in force) that covers your return date? */
  i94Valid: YesNo;
  /** F and M: current I-20. J: current DS-2019. Ignored for other statuses. */
  formValid: YesNo;
  /** F, M, J: is your SEVIS record active? Ignored for other statuses. */
  sevisActive: YesNo | 'unsure';
  /** Will you apply for a new U.S. visa during the trip? */
  applyingNewVisa: YesNo;
  /** Since your last entry, did you apply for a U.S. visa that is still pending (e.g. 221(g)) or was refused? */
  priorApplication: YesNo;
  /** Pending with USCIS: a change of status (incl. cap-gap), an extension of stay, nothing, or unsure. */
  pendingPetition: 'no' | 'cos' | 'eos' | 'unsure';
  /** Pending Form I-485 green card application. */
  greenCardPending: YesNo;
  /** Passport validity on the return date. */
  passportValid: 'six_months' | 'short' | 'no';
  /** Have you kept your status and do you plan to resume it? */
  maintainedStatus: YesNo;
  /** Do you need a waiver of inadmissibility under INA 212(d)(3)? */
  needsWaiver: YesNo | 'unsure';
}

export type Verdict = 'eligible' | 'not_eligible' | 'check' | 'not_needed' | 'not_applicable';

export interface Reason {
  id: string;
  /** How this reason affects the verdict. `ok` reasons explain a passed test. */
  effect: 'fail' | 'check' | 'ok' | 'info';
  en: string;
  zh: string;
  sources: string[];
}

export interface AvrResult {
  verdict: Verdict;
  reasons: Reason[];
}

const STUDENT_F: Status[] = ['F-1', 'F-2'];
const STUDENT_J: Status[] = ['J-1', 'J-2'];
const STUDENT_FJ: Status[] = [...STUDENT_F, ...STUDENT_J];
const STUDENT_M: Status[] = ['M-1', 'M-2'];
/** Every student or exchange status. The checker shows the I-20 / DS-2019 and SEVIS questions for these. */
export const STUDENT_ANY: Status[] = [...STUDENT_FJ, ...STUDENT_M];
/** Visa classes covered by the partial suspensions in Proclamations 10949 and 10998. */
const PARTIAL_BAN_CLASSES: Status[] = ['B-1/B-2', ...STUDENT_ANY];

const has = (list: readonly string[], v: string) => !!v && list.includes(v);

export function destinationKind(id: string): 'contiguous' | 'island' | 'cuba' | 'us_territory' | 'other' {
  if (CONTIGUOUS.some((p) => p.id === id)) return 'contiguous';
  if (ADJACENT_ISLANDS.some((p) => p.id === id)) return 'island';
  if (id === 'cuba') return 'cuba';
  if (US_TERRITORIES.some((p) => p.id === id)) return 'us_territory';
  return 'other';
}

const CFR = 'cfr22_41_112d';
const CFR8 = 'cfr8_214_1b';
const ICE = 'ice_sevp_travel';
const CBP = 'cbp_carrier_guide';
const VACATUR = 'ice_vacatur';
const FAM = 'fam_403_9';

function finish(reasons: Reason[]): Verdict {
  if (reasons.some((r) => r.effect === 'fail')) return 'not_eligible';
  if (reasons.some((r) => r.effect === 'check')) return 'check';
  return 'eligible';
}

/**
 * Checks that matter whether or not the traveler relies on AVR:
 * passport, student documents, OPT, travel-ban proclamations, pending
 * applications that a trip abroad can abandon, and status.
 */
function generalChecks(input: AvrInput, add: (r: Reason) => void) {
  const s = input.status;

  // Passport: 22 CFR 41.112(d); six months: 8 CFR 214.1(a)(3)(i) and the 9 FAM 403.9-3(B)(2)(f) list.
  if (input.passportValid === 'no') {
    add({
      id: 'passport_invalid',
      effect: 'fail',
      en: 'You need a valid passport when you apply for readmission. An old visa can stay in your expired passport, but you travel on a valid one.',
      zh: '申请重新入境时需要有效护照。旧签证可以留在过期护照里，但出行必须用有效护照。',
      sources: [CFR, ICE],
    });
  } else if (input.passportValid === 'short') {
    if (has(SIX_MONTH_CLUB, input.nationality)) {
      add({
        id: 'passport_short_club',
        effect: 'ok',
        en: 'Your passport has less than six months left. Your country has an agreement with the U.S. that adds six months to the printed expiry, so the passport only has to stay valid for your period of stay. CBP still will not admit you past the printed expiry date.',
        zh: '你的护照有效期不足六个月。你的国家和美国有协议，护照有效期按印的到期日再加六个月算，所以护照只需要覆盖你的停留期。但 CBP 给的停留期不会超过护照上印的到期日。',
        sources: ['cfr8_214_1a3', FAM],
      });
    } else {
      add({
        id: 'passport_short',
        effect: 'check',
        en: 'Your passport has less than six months left, and your country is not on the State Department list of countries that get six extra months. Mainland China is not on it either. The general rule, 8 CFR 214.1(a)(3)(i), asks for a passport valid six months beyond your stay, and the SEVP FAQ asks for six months after the date you re-enter. The automatic revalidation rules themselves only ask for a valid passport. CBP will not admit you past the printed expiry date. Renewing before the trip is the safe choice.',
        zh: '你的护照有效期不足六个月，而你的国家不在国务院“护照额外加六个月”的名单上，中国大陆护照也不在。一般规定 8 CFR 214.1(a)(3)(i) 要求护照比停留期多出六个月有效期，SEVP FAQ 要求护照在你重新入境之后还有六个月有效期。自动重新生效的条文本身只要求护照有效。CBP 给的停留期不会超过护照上印的到期日。出行前换好护照最稳妥。',
        sources: ['cfr8_214_1a3', CFR, CFR8, ICE, FAM],
      });
    }
  }

  if (has(STUDENT_ANY, s)) {
    if (input.formValid === 'no') {
      const isJ = has(STUDENT_J, s);
      add({
        id: isJ ? 'ds2019_invalid' : 'i20_invalid',
        effect: 'fail',
        en: isJ
          ? 'J exchange visitors and dependents need a current DS-2019 endorsed by the program sponsor.'
          : 'F and M students and dependents need a current, properly endorsed I-20.',
        zh: isJ ? 'J 类交流访问者及家属需要项目担保方签署的有效 DS-2019。' : 'F、M 类学生及家属需要有效并且正确签署的 I-20。',
        sources: [CFR, CFR8],
      });
    }
    if (input.sevisActive === 'no') {
      if (has(STUDENT_J, s)) {
        add({
          id: 'sevis_terminated_j',
          effect: 'check',
          en: 'A terminated SEVIS record usually means the program sponsor has ended your DS-2019, and automatic revalidation needs a current DS-2019. Ask your sponsor before you travel.',
          zh: 'SEVIS 记录被 terminated，通常意味着项目担保方已经终止了你的 DS-2019，而自动重新生效需要有效的 DS-2019。出行前先问项目担保方。',
          sources: [CFR, CFR8],
        });
      } else if (has(STUDENT_M, s)) {
        add({
          id: 'sevis_terminated_m',
          effect: 'fail',
          en: 'The M-1 section of the SEVP FAQ says a terminated SEVIS record rules out automatic revalidation. Do not travel until the record is active again.',
          zh: 'SEVP FAQ 的 M-1 部分说明，SEVIS 记录被 terminated 时不能使用自动重新生效。在记录恢复 active 之前不要出境。',
          sources: [ICE],
        });
      } else {
        add({
          id: 'sevis_terminated',
          effect: 'check',
          en: 'Your SEVIS record is terminated. SEVP advises F students who have an expired visa and a terminated record not to travel. Ask your DSO about the record before you travel.',
          zh: '你的 SEVIS 记录被 terminated。SEVP 建议签证已过期、SEVIS 记录又被 terminated 的 F 学生不要出境。出行前先找 DSO 问清楚记录的情况。',
          sources: [ICE],
        });
      }
    } else if (input.sevisActive === 'unsure') {
      add({
        id: 'sevis_unsure',
        effect: 'check',
        en: 'Ask your DSO or program sponsor to confirm your SEVIS record is active before you travel.',
        zh: '出行前请让学校 DSO 或项目担保方确认你的 SEVIS 记录是 active。',
        sources: [ICE],
      });
    }
  }

  if (s === 'F-1' && input.onOpt === 'yes' && input.optEad === 'no') {
    add({
      id: 'opt_no_ead',
      effect: 'fail',
      en: 'SEVP says that if USCIS has approved your OPT, you will be expected to have your EAD in hand to re-enter. Wait until the card arrives and is valid for your return date.',
      zh: 'SEVP 说明，如果 USCIS 已经批准你的 OPT，回美国时需要随身带 EAD 卡。等卡寄到、并且在回程那天有效之后再出行。',
      sources: [ICE],
    });
  } else if (s === 'F-1' && input.onOpt === 'yes' && input.optEad === 'pending') {
    add({
      id: 'opt_pending',
      effect: 'check',
      en: 'SEVP warns that travel while your OPT application is pending is risky. If it is approved while you are away, you will need the EAD to return, and USCIS only mails it to your U.S. address.',
      zh: 'SEVP 提醒，OPT 申请还在审理时出境有风险。如果在你出境期间获批，回美国就需要 EAD 卡，而 USCIS 只会把卡寄到你在美国的地址。',
      sources: [ICE],
    });
  }

  // Travel-ban proclamations. Dual nationals on a non-designated passport are exempt.
  const fullBan = has(PROCLAMATION_FULL, input.nationality);
  const partialBan = has(PROCLAMATION_PARTIAL, input.nationality) && has(PARTIAL_BAN_CLASSES, s);
  if (fullBan || partialBan) {
    add({
      id: 'nationality_proclamation',
      effect: 'check',
      en: 'Your passport country is covered by a 2025 presidential proclamation that suspends or limits entry. It applies to people who were outside the U.S. on the effective date and did not hold a valid visa then. The effective date is June 9, 2025 for countries first listed in Proclamation 10949 and January 1, 2026 for those added by Proclamation 10998. It does not spell out how it treats a short trip on an expired visa. Unverified, talk to an immigration attorney before you leave the U.S.',
      zh: '你的护照国籍属于 2025 年总统公告暂停或限制入境的范围。公告适用于生效日当天在美国境外、且当时没有有效签证的人。第 10949 号公告首批列入的国家，生效日是 2025 年 6 月 9 日；第 10998 号公告新增的国家，生效日是 2026 年 1 月 1 日。公告没有写明它如何对待持过期签证的短途往返。无法核实，离开美国前请先咨询移民律师。',
      sources: ['proc_10998', 'proc_10949'],
    });
  }

  // Pending applications a departure can abandon.
  if (input.pendingPetition === 'cos') {
    add({
      id: 'pending_cos',
      effect: 'check',
      en: 'You have a change of status pending, for example F-1 to H-1B during cap-gap. USCIS treats the change of status as abandoned if you travel while it is pending. You may still be able to re-enter in your current status, but you would then need a visa from abroad to take up the new status, such as H-1B. Travel only after approval unless you accept that.',
      zh: '你有转换身份申请在审理中，例如 cap-gap 期间 F-1 转 H-1B。USCIS 规定，审理期间出境，转换身份申请会被视为放弃。你也许仍能以现在的身份回美国，但之后要换成新身份，比如 H-1B，就得在境外办签证。除非你能接受这一点，否则等批准之后再出行。',
      sources: ['uscis_capgap'],
    });
  } else if (input.pendingPetition === 'eos') {
    if (has(STUDENT_FJ, s)) {
      add({
        id: 'pending_eos_fj',
        effect: 'check',
        en: 'The 2026 rule that made F and J students file extensions of stay with USCIS was vacated by a federal court on November 16, 2026. How a pending extension filed under it is treated is unsettled. Unverified, check with your DSO before you travel, and carry your I-797C receipt.',
        zh: '2026 年那条要求 F、J 学生向 USCIS 申请延期的新规，已在 2026 年 11 月 16 日被联邦法院撤销。按新规递交、还在审理中的延期申请怎么处理，目前不明确。无法核实，出行前请和 DSO 确认，并随身带 I-797C 收据。',
        sources: [VACATUR, 'cfr8_214_1c8'],
      });
    } else {
      add({
        id: 'pending_eos_other',
        effect: 'check',
        en: 'You have an extension of stay pending. Make sure your current I-94 still covers your return date, and ask your attorney how the trip affects the pending case.',
        zh: '你有延期申请在审理中。请确认现在的 I-94 仍然覆盖回程日期，并问律师这趟行程会不会影响审理。',
        sources: [CFR],
      });
    }
  } else if (input.pendingPetition === 'unsure') {
    add({
      id: 'pending_unsure',
      effect: 'check',
      en: 'If anything is pending with USCIS for you, a trip abroad can affect it. Confirm with your DSO or attorney first.',
      zh: '如果你有任何申请在 USCIS 审理中，出境可能会影响它。请先和 DSO 或律师确认。',
      sources: ['uscis_capgap'],
    });
  }

  if (input.greenCardPending === 'yes') {
    const hl = s === 'H-1B' || s === 'H-4' || s === 'L-1' || s === 'L-2';
    const dep = s === 'H-4' || s === 'L-2';
    add({
      id: hl ? 'i485_hl' : 'i485_other',
      effect: 'check',
      en: dep
        ? 'A pending green card application is not abandoned by travel only if the principal is maintaining H-1B or L-1 status, you remain eligible for and return to your H-4 or L-2 status, and you hold a valid H-4 or L-2 visa if one is required. An expired visa used under automatic revalidation may not meet that last condition, so do not count on it. Talk to your attorney, or travel on advance parole.'
        : hl
        ? 'A pending green card application is not abandoned by travel only if you stay employed by the same H or L employer, return to resume that status, and hold a valid H or L visa if one is required. An expired visa used under automatic revalidation may not meet that last condition, so do not count on it. Talk to your attorney, or travel on advance parole.'
        : 'Leaving the U.S. while your green card application is pending abandons it unless you have advance parole. Do not travel without talking to your attorney.',
      zh: dep
        ? '只有同时满足这几条，出境才不会让绿卡申请被视为放弃：主申请人仍保持 H-1B 或 L-1 身份，你仍符合并回来继续 H-4 或 L-2 身份，并且在需要签证时持有有效的 H-4 或 L-2 签证。用过期签证走自动重新生效不一定满足最后一条，不要指望它。请和律师确认，或者用回美证出行。'
        : hl
        ? '只有同时满足这几条，出境才不会让绿卡申请被视为放弃：仍然受雇于同一个 H 或 L 雇主，回来继续这个身份，并且在需要签证时持有有效的 H 或 L 签证。用过期签证走自动重新生效不一定满足最后一条，不要指望它。请和律师确认，或者用回美证出行。'
        : '绿卡申请审理期间出境，如果没有回美证，申请会被视为放弃。和律师谈过之前不要出行。',
      sources: ['cfr8_245_2a4'],
    });
  }

  if (input.maintainedStatus === 'no') {
    add({
      id: 'status_not_maintained',
      effect: 'fail',
      en: 'You must have maintained your status and intend to resume it.',
      zh: '你必须一直保持身份，并且打算回来后继续这个身份。',
      sources: [CFR],
    });
  }
}

export function evaluate(input: AvrInput): AvrResult {
  const reasons: Reason[] = [];
  const add = (r: Reason) => reasons.push(r);
  const kind = destinationKind(input.destination);
  const s = input.status;

  // Guam and American Samoa: U.S. territory, but not named in the SEVP FAQ.
  if (input.destination === 'guam' || input.destination === 'american-samoa') {
    add({
      id: 'us_territory_unnamed',
      effect: 'check',
      en: 'This is U.S. territory, so automatic revalidation is not the question. But the SEVP FAQ does not name it, and American Samoa runs its own entry controls. Unverified, check with CBP or your advisor before you go, and check whether your route passes through another country.',
      zh: '这里属于美国领土，所以问题不在自动重新生效。但 SEVP FAQ 没有点名这里，而美属萨摩亚有自己的入境管理。无法核实，出发前请向 CBP 或顾问确认，也要看清航线是否经过其他国家。',
      sources: [ICE],
    });
    return { verdict: 'check', reasons };
  }

  // Puerto Rico, USVI, CNMI: the SEVP FAQ covers F students.
  if (kind === 'us_territory') {
    if (has(STUDENT_F, s)) {
      add({
        id: 'us_territory_student',
        effect: 'info',
        en: 'Puerto Rico, the U.S. Virgin Islands and the Northern Mariana Islands are U.S. territory. SEVP says F students do not need a valid visa for these trips, as long as the route does not pass through another country. You still need a valid I-20 and an unexpired I-94, and your SEVIS record must not be terminated.',
        zh: '波多黎各、美属维尔京群岛和北马里亚纳群岛是美国领土。SEVP 说明 F 学生去这些地方不需要有效签证，前提是途中不经过其他国家。你仍然需要有效的 I-20、未过期的 I-94，并且 SEVIS 记录不能是 terminated。',
        sources: [ICE],
      });
      return { verdict: 'not_applicable', reasons };
    }
    add({
      id: 'us_territory_other',
      effect: 'check',
      en: 'These places are U.S. territory, so automatic revalidation is not the question. The official guidance we found only covers F students. Check with CBP or an immigration attorney about your status.',
      zh: '这些地方属于美国领土，所以问题不在自动重新生效。我们找到的官方说明只针对 F 学生。其他身份请向 CBP 或移民律师确认。',
      sources: [ICE],
    });
    return { verdict: 'check', reasons };
  }

  if (input.visaStamp === 'none') {
    add({
      id: 'no_visa',
      effect: 'fail',
      en: 'Automatic revalidation extends a visa you already have. With no U.S. visa stamp at all, you need to apply for a visa before you travel, unless you do not need a U.S. visa at all, as with Canadian citizens.',
      zh: '自动重新生效只能延长你已经有的签证。如果你从来没有美国签证，出境前需要先申请签证，除非你本来就不需要美国签证，比如加拿大公民。',
      sources: [CFR],
    });
    return { verdict: 'not_applicable', reasons };
  }

  // A valid visa in the same class: AVR is not needed, but the trip still has to work.
  const validSameClass = input.visaStamp === 'unexpired' && input.visaMatchesStatus === 'yes' && input.visaRevoked !== 'yes';
  if (validSameClass && input.visaEntries !== 'single_used') {
    if (input.visaRevoked === 'unsure') {
      add({
        id: 'visa_revoked_unsure',
        effect: 'check',
        en: 'You are not sure whether your visa was revoked. A revoked visa cannot be used for travel even if its dates are still good. Confirm this with your advisor or an attorney before you travel.',
        zh: '你不确定签证是否被撤销过。被撤销的签证即使还在有效期内也不能用来入境。出行前请先和顾问或律师确认。',
        sources: ['cfr22_41_122'],
      });
    }
    add({
      id: 'valid_visa',
      effect: 'info',
      en: 'Your visa is still valid and matches your status, so you do not need automatic revalidation. You re-enter on that visa under the normal rules, and you are not limited to Canada, Mexico or the islands.',
      zh: '你的签证仍然有效，并且和你现在的身份一致，所以不需要自动重新生效。你用这张签证按正常规则入境，目的地也不限于加拿大、墨西哥或邻近岛屿。',
      sources: [CFR],
    });
    if (s === 'B-1/B-2' && input.nationality === 'CN') {
      add({
        id: 'evus',
        effect: 'info',
        en: 'Chinese nationals holding a 10-year B1/B2, B1 or B2 visa also need an approved EVUS enrollment before boarding.',
        zh: '持 10 年 B1/B2、B1 或 B2 签证的中国公民，登机前还需要完成并通过 EVUS 登记。',
        sources: ['cbp_evus'],
      });
    }
    generalChecks(input, add);
    const problems = reasons.some((r) => r.effect === 'fail' || r.effect === 'check');
    return { verdict: problems ? 'check' : 'not_needed', reasons };
  }

  // From here on the traveler relies on 22 CFR 41.112(d).
  if (validSameClass && input.visaRevoked === 'no' && input.visaEntries === 'single_used') {
    add({
      id: 'single_entry_used',
      effect: 'check',
      en: 'Your single-entry visa is still within its dates but already used. The rule speaks of an expired visa, or any visa after a change of status. Whether a used single-entry visa counts is not spelled out. Unverified, check with CBP or your advisor.',
      zh: '你的单次入境签证还在有效期内，但已经用过了。规定说的是“过期的签证”，或者转换身份后的签证。用过的单次签证算不算，条文没有写明。无法核实，请向 CBP 或顾问确认。',
      sources: [CFR],
    });
  } else if (input.visaStamp === 'expired' && input.visaMatchesStatus === 'yes') {
    add({
      id: 'basis_expired',
      effect: 'ok',
      en: 'Your expired visa can be treated as automatically extended to the date you return, if every condition below is met.',
      zh: '如果下面的条件全部满足，你过期的签证可以被视为自动延长到你返回美国的那一天。',
      sources: [CFR],
    });
  } else if (input.visaMatchesStatus === 'no') {
    add({
      id: 'basis_converted',
      effect: 'ok',
      en: 'DHS approved your change of status inside the U.S., so your old visa, expired or not, can be treated as extended and converted to your new classification, if every condition below is met. A common case is an F-1 visa holder whose H-1B change of status was approved.',
      zh: 'DHS 已经批准你在美国境内转换身份，所以旧签证无论是否过期，都可以被视为延长并转换成你现在的类别，前提是下面的条件全部满足。常见情况是持 F-1 签证、H-1B 转换身份已经获批的人。',
      sources: [CFR],
    });
  }

  if (input.visaRevoked === 'yes') {
    add({
      id: 'visa_revoked',
      effect: 'fail',
      en: 'Your visa was revoked or cancelled, for example because of an earlier overstay. Once a visa is revoked it is no longer valid for travel to the U.S. Automatic revalidation only extends a visa that is still otherwise usable. It cannot bring back a revoked one. Do not rely on it.',
      zh: '你的签证已经被撤销或注销，例如因为以前逾期滞留。签证被撤销后就不能再用于赴美。自动重新生效只能延长本身仍然可用的签证，不能让被撤销的签证恢复效力。不要依赖它。',
      sources: ['cfr22_41_122', CFR],
    });
  } else if (input.visaRevoked === 'unsure') {
    add({
      id: 'visa_revoked_unsure',
      effect: 'check',
      en: 'You are not sure whether your visa was revoked. Confirm this with your school or employer advisor or an attorney before you travel.',
      zh: '你不确定签证是否被撤销过。出行前请先和学校或雇主的顾问、或者律师确认。',
      sources: ['cfr22_41_122'],
    });
  }

  // Nationality exclusions: 22 CFR 41.112(d)(3) bars nationals, so any citizenship counts.
  const nats = [input.nationality, input.secondNationality].filter(Boolean);
  const sst = nats.find((n) => has(SST_NATIONALITIES, n));
  const conflict = nats.find((n) => has(CONFLICT_NATIONALITIES, n));
  if (sst) {
    const src = sst === 'CU' ? 'fr_cuba_sst' : sst === 'KP' ? 'fr_dprk_sst' : 'proc_10949';
    add({
      id: 'nationality_sst',
      effect: 'fail',
      en: 'The rule excludes nationals of countries the State Department identifies as supporting terrorism in its annual terrorism report to Congress, now titled Country Reports on Terrorism. This applies even when you travel on another country’s passport. As of the last check, the State Department lists Cuba, Iran and North Korea as state sponsors of terrorism.',
      zh: '规定排除的是国务院在每年提交国会的恐怖主义报告里认定为支持恐怖主义的国家的公民，这份报告现在叫《恐怖主义国别报告》。即使用另一国护照出行也一样。截至最近一次核实，国务院列出的支持恐怖主义国家是古巴、伊朗和朝鲜。',
      sources: [CFR, 'state_sst', src],
    });
  } else if (conflict) {
    add({
      id: 'nationality_conflict',
      effect: 'check',
      en: 'Official sources conflict for your nationality. The rule excludes nationals of countries the State Department identifies as supporting terrorism in its annual terrorism report to Congress. The state sponsor designation for Sudan was rescinded in 2020 and for Syria in 2026. But the ICE student FAQ and the CBP carrier guide still list them as excluded. Unverified, check with CBP or an attorney before you travel.',
      zh: '针对你的国籍，官方来源互相矛盾。规定排除的是国务院在每年提交国会的恐怖主义报告里认定为支持恐怖主义的国家的公民。苏丹的支持恐怖主义国家认定已在 2020 年撤销，叙利亚的在 2026 年撤销，但 ICE 学生 FAQ 和 CBP 承运人指南仍然把它们列为排除对象。无法核实，出行前请向 CBP 或律师确认。',
      sources: [CFR, conflict === 'SD' ? 'fr_sudan_rescission' : 'fr_syria_rescission', ICE, CBP],
    });
  }

  // Destination: 22 CFR 41.112(d)(2)(ii), 8 CFR 214.1(b).
  if (kind === 'cuba') {
    add({
      id: 'dest_cuba',
      effect: 'fail',
      en: 'Cuba is excluded. Automatic revalidation never covers a trip to Cuba.',
      zh: '古巴被明确排除。去古巴的行程不适用自动重新生效。',
      sources: [CFR, CBP],
    });
  } else if (kind === 'other') {
    add({
      id: 'dest_other',
      effect: 'fail',
      en: 'Automatic revalidation only covers trips to Canada, Mexico and, for F and J students and their dependents, the adjacent islands other than Cuba. Those are the Caribbean islands, Bermuda, and St. Pierre and Miquelon. Any other destination needs a valid visa to return.',
      zh: '自动重新生效只覆盖加拿大、墨西哥，以及 F、J 学生和家属可以去的邻近岛屿，古巴除外。邻近岛屿指加勒比海岛屿、百慕大，以及圣皮埃尔和密克隆。去其他地方，回美国需要有效签证。',
      sources: [CFR],
    });
  } else if (kind === 'island') {
    if (has(STUDENT_FJ, s)) {
      add({
        id: 'dest_island_fj',
        effect: 'ok',
        en: 'F and J students and their F-2 or J-2 dependents may use automatic revalidation after a trip to the adjacent islands.',
        zh: 'F、J 学生以及 F-2、J-2 家属，去邻近岛屿后可以使用自动重新生效。',
        sources: [CFR, CFR8, 'ina_101b5', CBP],
      });
    } else if (has(STUDENT_M, s)) {
      add({
        id: 'dest_island_m',
        effect: 'fail',
        en: 'For M students the regulation, 8 CFR 214.1(b)(3)(ii), covers Canada and Mexico only. A trip to the islands does not qualify. The SEVP FAQ is inconsistent on this, but the regulation is clear.',
        zh: '对 M 类学生，法规 8 CFR 214.1(b)(3)(ii) 只覆盖加拿大和墨西哥。去邻近岛屿不符合条件。SEVP FAQ 在这一点上前后说法不一致，但法规写得很清楚。',
        sources: [CFR8, CFR, ICE],
      });
    } else {
      add({
        id: 'dest_island_other',
        effect: 'fail',
        en: 'For your status the rule only covers Canada and Mexico. The adjacent islands are open only to F and J students and their dependents.',
        zh: '以你的身份，规定只覆盖加拿大和墨西哥。邻近岛屿只对 F、J 学生和家属开放。',
        sources: [CFR],
      });
    }
  } else {
    add({
      id: 'dest_contiguous',
      effect: 'ok',
      en: 'Canada and Mexico count as contiguous territory.',
      zh: '加拿大和墨西哥属于与美国接壤的地区。',
      sources: [CFR],
    });
  }

  if (input.otherCountries === 'yes') {
    add({
      id: 'other_countries',
      effect: 'fail',
      en: 'Your absence must be spent solely in the qualifying places. Visiting any other country on the same trip breaks the rule.',
      zh: '整段离境时间必须只在符合条件的地方度过。同一趟行程去了其他国家，就不符合规定。',
      sources: [CFR, CBP],
    });
  } else if (input.otherCountries === 'transit') {
    add({
      id: 'other_countries_transit',
      effect: 'check',
      en: 'The rule says the absence must be solely in the qualifying places. We found no official text on a connection through another country. Unverified, check with CBP before you book.',
      zh: '规定要求离境期间只能在符合条件的地方。经第三国转机算不算，我们没找到官方说明。无法核实，订票前请向 CBP 确认。',
      sources: [CFR],
    });
  }

  // Length: "not exceeding 30 days" (CFR) vs "less than thirty days" (ICE FAQ, F-1 section).
  if (!(input.tripDays > 0)) {
    add({ id: 'trip_days_missing', effect: 'check', en: 'Enter how many days you will be outside the U.S.', zh: '请填写你在美国境外的天数。', sources: [CFR] });
  } else if (input.tripDays > 30) {
    add({
      id: 'trip_too_long',
      effect: 'fail',
      en: 'Your trip is longer than 30 days. The rule only covers absences of 30 days or less.',
      zh: '你的行程超过 30 天。规定只覆盖 30 天以内的离境。',
      sources: [CFR, CFR8],
    });
  } else if (input.tripDays === 30) {
    add({
      id: 'trip_exactly_30',
      effect: 'check',
      en: 'Exactly 30 days is a gray zone. The regulation and the CBP carrier guide say 30 days or fewer, but the ICE student FAQ says "less than thirty days". Plan to come back a day earlier.',
      zh: '刚好 30 天属于灰色地带。法规和 CBP 承运人指南写的是“不超过 30 天”，但 ICE 学生 FAQ 写的是“少于 30 天”。建议提前一天回来。',
      sources: [CFR, ICE, CBP],
    });
  } else {
    add({ id: 'trip_ok', effect: 'ok', en: 'Your trip is within 30 days.', zh: '你的行程在 30 天以内。', sources: [CFR] });
  }

  // I-94: 22 CFR 41.112(d)(2)(i) and (iv). The 2026 fixed-admission rule was vacated on 2026-11-16.
  if (input.i94Valid === 'no') {
    add({
      id: 'i94_expired',
      effect: 'fail',
      en: 'Your I-94 must show an unexpired admission period, an extension of stay, or D/S, and you must return within it. For students, D/S lasts while you keep your status on a current I-20 or DS-2019. A federal court vacated the 2026 rule that replaced D/S with fixed dates on November 16, 2026. If your I-94 shows a fixed date from that rule, ask your DSO how it is being treated now.',
      zh: '你的 I-94 必须显示未过期的停留期、延期或 D/S，并且你必须在这段期间内返回。学生的 D/S 在你保持身份、I-20 或 DS-2019 有效期间一直有效。2026 年那条用固定日期取代 D/S 的新规，已在 2026 年 11 月 16 日被联邦法院撤销。如果你的 I-94 上是按新规给的固定日期，请问 DSO 现在怎么认定。',
      sources: [CFR, VACATUR],
    });
  }

  if (input.applyingNewVisa === 'yes') {
    add({
      id: 'new_visa_application',
      effect: 'fail',
      en: 'Applying for a new U.S. visa during the trip cancels the benefit. If the new visa is delayed or refused, you cannot use automatic revalidation to come back.',
      zh: '行程中申请新的美国签证会让你失去这项待遇。如果新签证被拖延或拒签，就不能再靠自动重新生效回美国。',
      sources: [CFR, ICE],
    });
  }
  if (input.priorApplication === 'yes') {
    const m = has(STUDENT_M, s);
    add({
      id: m ? 'prior_application_m' : 'prior_application',
      effect: m ? 'fail' : 'check',
      en: m
        ? 'The M-1 section of the SEVP FAQ lists two cases that rule out automatic revalidation: you applied for a new visa and it has not been issued yet, for example it is stuck in 221(g) administrative processing, or you applied and were refused.'
        : 'The SEVP FAQ lists a pending or refused visa application, for example one stuck in 221(g) administrative processing, as ruling out automatic revalidation for M students. The regulation itself only bars applying for a new visa while abroad. Unverified for your status, check with your DSO, CBP or an attorney before you travel.',
      zh: m
        ? 'SEVP FAQ 的 M-1 部分列出了两种不能使用自动重新生效的情况：申请了新签证但还没签发，例如卡在 221(g) 行政审查；或者申请后被拒签。'
        : 'SEVP FAQ 把签证申请还在审理中或被拒签，例如卡在 221(g) 行政审查，列为 M 类学生不能使用自动重新生效的情况。法规本身只禁止在境外期间申请新签证。对你的身份无法核实，出行前请向 DSO、CBP 或律师确认。',
      sources: [ICE, CFR],
    });
  }

  if (input.needsWaiver === 'yes') {
    add({
      id: 'needs_waiver',
      effect: 'fail',
      en: 'Travelers who need an INA 212(d)(3) waiver of inadmissibility cannot use automatic revalidation.',
      zh: '需要 INA 212(d)(3) 不可入境豁免的人，不能使用自动重新生效。',
      sources: [CFR],
    });
  } else if (input.needsWaiver === 'unsure') {
    add({
      id: 'needs_waiver_unsure',
      effect: 'check',
      en: 'If you were ever told you needed a waiver to get a visa, for example after an arrest or a past overstay, check with an attorney before you travel.',
      zh: '如果你曾被告知需要豁免才能拿到签证，比如因为被捕或以前逾期滞留，出行前请咨询律师。',
      sources: [CFR],
    });
  }

  generalChecks(input, add);

  if (s === 'other') {
    add({
      id: 'status_other',
      effect: 'check',
      en: 'We only model the common statuses. The rule applies to most nonimmigrant visas, but check your category with an advisor.',
      zh: '我们只覆盖常见身份。这条规定适用于大多数非移民签证，但你的类别请向顾问确认。',
      sources: [CFR],
    });
  }

  const verdict = finish(reasons);
  if (verdict !== 'not_eligible' && has(STUDENT_FJ, s)) {
    add({
      id: 'ds_rule_vacated',
      effect: 'info',
      en: 'A federal court vacated the 2026 rule that replaced D/S with fixed I-94 dates on November 16, 2026. The ICE notice does not say how CBP is endorsing I-94s now. Check your I-94 online after you return and ask your DSO if it shows a fixed date.',
      zh: '2026 年那条用固定日期取代 D/S 的新规，已在 2026 年 11 月 16 日被联邦法院撤销。ICE 的通知没有说明 CBP 现在怎么签注 I-94。回美国后上网查一下 I-94，如果上面是固定日期就问 DSO。',
      sources: [VACATUR],
    });
  }
  return { verdict, reasons };
}

/** Default answers used to pre-fill the form and as the base of test cases. */
export const DEFAULT_INPUT: AvrInput = {
  nationality: 'CN',
  secondNationality: '',
  status: 'F-1',
  onOpt: 'no',
  optEad: 'yes',
  visaStamp: 'expired',
  visaEntries: 'multiple',
  visaMatchesStatus: 'yes',
  visaRevoked: 'no',
  destination: 'mexico',
  otherCountries: 'no',
  tripDays: 5,
  i94Valid: 'yes',
  formValid: 'yes',
  sevisActive: 'yes',
  applyingNewVisa: 'no',
  priorApplication: 'no',
  pendingPetition: 'no',
  greenCardPending: 'no',
  passportValid: 'six_months',
  maintainedStatus: 'yes',
  needsWaiver: 'no',
};

/** Form field names, in the order they appear in a shared link. */
export const FIELDS = Object.keys(DEFAULT_INPUT) as (keyof AvrInput)[];
