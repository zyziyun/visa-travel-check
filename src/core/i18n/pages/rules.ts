// Copy for /rules/: every condition of automatic revalidation, and the exclusions.
import type { Lang } from '../ui';
import zh from '../locales/zh/rules';
import fr from '../locales/fr/rules';
import es from '../locales/es/rules';

/** Heading, plain-language body, and the source ids that back it. */
export type Rule = [string, string, string[]];

const en = {
  title: 'Automatic revalidation rules and sources',
  description: 'Every condition of 22 CFR 41.112(d) and 8 CFR 214.1(b) in plain language, the adjacent-islands list, nationality exclusions, and the official source and verified date for each.',
  h1: 'Rules and sources',
  lede: 'Every condition below has to hold. For U.S. rules we only cite federal regulations, the Federal Register and U.S. government sites. For entry into other countries, such as Canada or Mexico, we cite official pages of foreign governments.',
  rules: [
    ['The visa', 'An expired nonimmigrant visa can be treated as extended to the day you apply for readmission. If you changed status inside the U.S., the old visa, expired or not, can be treated as converted to the new classification.', ['cfr22_41_112d']],
    ['Where', 'Canada and Mexico. F and J students and their dependents may also visit the adjacent islands other than Cuba. M students get Canada and Mexico only. The whole absence must be spent in these places.', ['cfr22_41_112d', 'cfr8_214_1b', 'ina_101b5', 'cbp_carrier_guide']],
    ['How long', 'Not more than 30 days. The ICE student FAQ says “less than thirty days”, so exactly 30 is a gray zone.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['I-94 and student forms', 'An I-94 showing an unexpired admission, an extension, or D/S. F and M students and dependents need a current, properly endorsed I-20, and J a current DS-2019. You must return within your authorized stay. A rule that took effect on September 15, 2026 replaced D/S with fixed dates, but a federal court vacated it on November 16, 2026. The ICE notice does not say how CBP is endorsing I-94s now, so check your I-94 online after you return and ask your DSO if it shows a fixed date. Automatic revalidation itself did not change.', ['cfr22_41_112d', 'cfr8_214_1b', 'ice_vacatur']],
    ['Status', 'You maintained your status and intend to resume it. For M students, the SEVP FAQ says a terminated SEVIS record rules it out. For F students it only advises not to travel with an expired visa and a terminated record, so we answer "unverified". For J exchange visitors the sources are less direct, so talk to your program sponsor if your record was terminated.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['Passport', 'A valid passport. The general rule asks for six months of validity beyond your stay, but the automatic revalidation rules themselves only ask for a valid passport, so we answer "unverified" when less than six months are left. The State Department lists countries whose passports count as valid for six months past the printed expiry, so they only need to cover the stay. Mainland China is not on that list; Hong Kong, Macau and Taiwan are.', ['cfr22_41_112d', 'cfr8_214_1a3', 'cfr8_214_1b', 'ice_sevp_travel', 'fam_403_9']],
    ['Pending applications', 'Leaving while a change of status is pending, including F-1 to H-1B in cap-gap, abandons the change of status. For an F or J extension filed with USCIS under the 2026 rule, the vacatur leaves its treatment unsettled, so ask your DSO before you travel. A pending green card application is abandoned by travel without advance parole. H-1B and L-1 workers who return to the same status and employer, and H-4 or L-2 dependents who return to their status, are excepted only if they also hold a valid H or L visa where one is required. An expired visa used under automatic revalidation may not count, so ask your attorney first.', ['uscis_capgap', 'ice_vacatur', 'cfr8_245_2a4']],
    ['Waiver', 'You do not need an INA 212(d)(3) waiver.', ['cfr22_41_112d']],
    ['New visa', 'You did not apply for a new visa on the trip. The M-1 section of the SEVP FAQ adds that a pending or refused application also rules it out. The regulation does not say this, so for other statuses we answer "unverified".', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['Nationality', 'The rule excludes nationals of countries the State Department identifies as supporting terrorism in its annual terrorism report to Congress, now titled Country Reports on Terrorism. It looks at nationality, not the passport you carry, so a second citizenship counts.', ['cfr22_41_112d', 'state_sst']],
  ] as Rule[],
  palestine: 'Palestinian Authority documents',
  exclusionsTitle: 'Nationality exclusions, and where official sources disagree',
  sstIntro: 'The rule ties the exclusion to the State Department’s annual terrorism report to Congress, not to a designation date. As of our last check, the State Department lists these state sponsors of terrorism:',
  removed: 'Sudan (removed in 2020) and Syria (removed August 24, 2026) are off the list, but the ICE student FAQ and the CBP carrier guide still name them as excluded. For these two nationalities we always answer "unverified".',
  proclamations: 'Two 2025 presidential proclamations limit entry for these nationalities. They apply to people outside the U.S. on the effective date without a valid visa: June 9, 2025 for countries first listed in Proclamation 10949, and January 1, 2026 for those added by Proclamation 10998. How they interact with automatic revalidation is not spelled out, so we answer "unverified":',
  fullSuspension: 'Full suspension: ',
  partialSuspension: 'Partial suspension (B, F, M and J visas only): ',
  islandsTitle: 'Adjacent islands (CBP list)',
  allSources: 'All sources',
};

export type RulesCopy = typeof en;


export const rulesCopy = (lang: Lang): RulesCopy => ({ en, zh, fr, es })[lang];
