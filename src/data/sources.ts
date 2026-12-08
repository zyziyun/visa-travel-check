// Every rule on the site points to one or more of these sources.
// `verified` is the date the text was fetched and read. `null` means we link it
// but could not fetch it for verification (for example a bot check blocked us).

export interface Source {
  id: string;
  title: string;
  /** Short label used inline in results; the full title shows on hover and on /rules/. */
  short?: string;
  publisher: string;
  url: string;
  verified: string | null;
  note?: string;
}

export const SOURCES: Record<string, Source> = {
  cfr22_41_112d: {
    id: 'cfr22_41_112d',
    short: '22 CFR 41.112(d)',
    title: '22 CFR 41.112(d), Automatic extension of validity at ports of entry',
    publisher: 'eCFR, Office of the Federal Register',
    url: 'https://www.ecfr.gov/current/title-22/section-41.112#p-41.112(d)',
    verified: '2026-12-08',
    note: 'Current text, last amended 86 FR 55693, Oct. 7, 2021.',
  },
  cfr8_214_1b: {
    id: 'cfr8_214_1b',
    short: '8 CFR 214.1(b)',
    title: '8 CFR 214.1(b), readmission of F, J and M nonimmigrants with automatically extended visas',
    publisher: 'eCFR, Office of the Federal Register',
    url: 'https://www.ecfr.gov/current/title-8/section-214.1#p-214.1(b)',
    verified: '2026-12-08',
    note: 'eCFR shows a 2026 amendment that says CBP may admit, not shall admit. Parts of the 2026 student rule were vacated by a court on November 16, 2026, so the older wording may apply again.',
  },
  ina_101b5: {
    id: 'ina_101b5',
    short: 'INA 101(b)(5)',
    title: 'INA 101(b)(5), 8 U.S.C. 1101(b)(5), definition of "adjacent islands"',
    publisher: 'U.S. Government Publishing Office (govinfo)',
    url: 'https://www.govinfo.gov/content/pkg/USCODE-2023-title8/html/USCODE-2023-title8-chap12-subchapI-sec1101.htm',
    verified: '2026-12-08',
  },
  cbp_carrier_guide: {
    id: 'cbp_carrier_guide',
    short: 'CBP Carrier Information Guide',
    title: 'CBP Carrier Information Guide, Part I E (Listing of Adjacent Islands) and G (Automatic Revalidation)',
    publisher: 'U.S. Customs and Border Protection',
    url: 'https://www.cbp.gov/sites/default/files/assets/documents/2023-Nov/Carrier%20Information%20Guide%20ENGLISH.pdf',
    verified: '2026-12-08',
    note: 'November 2023 edition. Part I E lists adjacent islands, with Cuba excluded where a rule says so. Part I G says students must be away 30 days or fewer. Its excluded nationalities, Iran, Sudan and Syria, are out of date.',
  },
  ice_sevp_travel: {
    id: 'ice_sevp_travel',
    short: 'ICE SEVP travel FAQ',
    title: 'SEVP Travel FAQ for F, M and J students',
    publisher: 'U.S. Immigration and Customs Enforcement, SEVP',
    url: 'https://www.ice.gov/sevis/travel',
    verified: '2026-12-08',
    note: 'Page says Updated: 07/08/2025.',
  },
  fam_403_9: {
    id: 'fam_403_9',
    short: '9 FAM 403.9-3(B)(2)',
    title: '9 FAM 403.9-3(B)(2), countries that extend passport validity for six months',
    publisher: 'U.S. Department of State, Foreign Affairs Manual',
    url: 'https://fam.state.gov/fam/09FAM/09FAM040309.html',
    verified: '2026-12-08',
    note: 'Section dated CT:VISA-2143, 03-26-2025. Mainland China is not listed; Hong Kong, Macau and Taiwan are.',
  },
  state_avr: {
    id: 'state_avr',
    short: 'State Dept. AVR page',
    title: 'Automatic Revalidation',
    publisher: 'U.S. Department of State, travel.state.gov',
    url: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/visa-expiration-date/auto-revalidate.html',
    verified: null,
    note: 'Official page. A bot check blocked automated reading on 2026-12-08, so we link it without quoting it.',
  },
  fr_syria_rescission: {
    id: 'fr_syria_rescission',
    short: 'Syria SST rescission, Federal Register',
    title: 'Rescission of the State Sponsor of Terrorism Determination Regarding Syria, Public Notice 13114',
    publisher: 'Federal Register, 91 FR 55965, Aug. 31, 2026',
    url: 'https://www.federalregister.gov/documents/2026/08/31/2026-17653/rescission-of-the-state-sponsor-of-terrorism-determination-regarding-syria',
    verified: '2026-12-08',
    note: 'Effective August 24, 2026.',
  },
  fr_sudan_rescission: {
    id: 'fr_sudan_rescission',
    short: 'Sudan SST rescission, Federal Register',
    title: "Implementation in the Export Administration Regulations of the United States' Rescission of Sudan's Designation as a State Sponsor of Terrorism",
    publisher: 'Federal Register, Jan. 19, 2021',
    url: 'https://www.federalregister.gov/documents/2021/01/19/2020-29037/implementation-in-the-export-administration-regulations-of-the-united-states-rescission-of-sudans',
    verified: '2026-12-08',
  },
  fr_cuba_sst: {
    id: 'fr_cuba_sst',
    short: 'Cuba SST designation, Federal Register',
    title: 'Imposition of Conditions of Entry for Vessels Arriving to the United States From the Republic of Cuba',
    publisher: 'Federal Register, U.S. Coast Guard, Mar. 19, 2025',
    url: 'https://www.federalregister.gov/documents/2025/03/19/2025-04597/imposition-of-conditions-of-entry-for-vessels-arriving-to-the-united-states-from-the-republic-of-cuba',
    verified: '2026-12-08',
    note: "Refers to the Department of State's designation of Cuba as a State Sponsor of Terrorism.",
  },
  fr_dprk_sst: {
    id: 'fr_dprk_sst',
    short: 'North Korea SST designation, Federal Register',
    title: "Imposition of Conditions of Entry for Vessels Arriving to the United States From the Democratic People's Republic of Korea",
    publisher: 'Federal Register, U.S. Coast Guard, Aug. 19, 2025',
    url: 'https://www.federalregister.gov/documents/2025/08/19/2025-15754/imposition-of-conditions-of-entry-for-vessels-arriving-to-the-united-states-from-the-democratic-peoples-republic-of-kor',
    verified: '2026-12-08',
    note: "Refers to the Department of State's designation of North Korea as a State Sponsor of Terrorism.",
  },
  proc_10949: {
    id: 'proc_10949',
    short: 'Proclamation 10949',
    title: 'Proclamation 10949 of June 4, 2025, Restricting the Entry of Foreign Nationals',
    publisher: 'Federal Register, 90 FR 24497',
    url: 'https://www.federalregister.gov/documents/2025/06/10/2025-10669/restricting-the-entry-of-foreign-nationals-to-protect-the-united-states-from-foreign-terrorists-and-other-national-security',
    verified: '2026-12-08',
    note: 'States that Iran and Cuba are state sponsors of terrorism.',
  },
  proc_10998: {
    id: 'proc_10998',
    short: 'Proclamation 10998',
    title: 'Proclamation 10998 of December 16, 2025, Restricting and Limiting the Entry of Foreign Nationals',
    publisher: 'Federal Register, 90 FR 59717',
    url: 'https://www.federalregister.gov/documents/2025/12/19/2025-23570/restricting-and-limiting-the-entry-of-foreign-nationals-to-protect-the-security-of-the-united-states',
    verified: '2026-12-08',
    note: 'Effective January 1, 2026. The latest entry proclamation we found in the Federal Register as of 2026-12-08.',
  },
  cbp_evus: {
    id: 'cbp_evus',
    short: 'CBP guide, EVUS',
    title: 'CBP Carrier Information Guide, Part I F, EVUS',
    publisher: 'U.S. Customs and Border Protection',
    url: 'https://www.cbp.gov/sites/default/files/assets/documents/2023-Nov/Carrier%20Information%20Guide%20ENGLISH.pdf',
    verified: '2026-12-08',
  },
  ice_vacatur: {
    id: 'ice_vacatur',
    short: 'ICE notice on the D/S rule vacatur',
    title: 'SEVP Travel page notice: court order vacating the fixed-admission final rule',
    publisher: 'U.S. Immigration and Customs Enforcement, SEVP',
    url: 'https://www.ice.gov/sevis/travel',
    verified: '2026-12-08',
    note: 'The notice at the top of the page says that on November 16, 2026 the U.S. District Court for the District of Massachusetts vacated 91 FR 44976, and that SEVP broadcast messages 2608-01 and 2608-02 are enjoined and should not be relied on.',
  },
  fr_fixed_admission: {
    id: 'fr_fixed_admission',
    short: '91 FR 44976, vacated',
    title: 'Establishing a Fixed Time Period of Admission and an Extension of Stay Procedure for Nonimmigrant Academic Students, Exchange Visitors, and Representatives of Foreign Information Media',
    publisher: 'Federal Register, DHS final rule, 91 FR 44976, July 17, 2026',
    url: 'https://www.federalregister.gov/documents/2026/07/17/2026-14439/establishing-a-fixed-time-period-of-admission-and-an-extension-of-stay-procedure-for-nonimmigrant',
    verified: '2026-12-08',
    note: 'Took effect September 15, 2026, then vacated by a federal court on November 16, 2026, per the ICE SEVP travel page. Kept here for history; do not rely on it.',
  },
  cfr8_214_1m: {
    id: 'cfr8_214_1m',
    short: '8 CFR 214.1(m)',
    title: '8 CFR 214.1(m), transition from duration of status to a fixed admission date',
    publisher: 'eCFR, Office of the Federal Register',
    url: 'https://www.ecfr.gov/current/title-8/section-214.1#p-214.1(m)',
    verified: '2026-12-08',
    note: 'Added by the 2026 fixed-admission rule, which a federal court vacated on November 16, 2026. eCFR may still show the text.',
  },
  cfr8_214_1c8: {
    id: 'cfr8_214_1c8',
    short: '8 CFR 214.1(c)(8)',
    title: '8 CFR 214.1(c)(8), travel while an F, I or J extension of stay is pending',
    publisher: 'eCFR, Office of the Federal Register',
    url: 'https://www.ecfr.gov/current/title-8/section-214.1#p-214.1(c)(8)',
    verified: '2026-12-08',
    note: 'Added by the 2026 fixed-admission rule, which a federal court vacated on November 16, 2026. eCFR may still show the text.',
  },
  cfr8_214_1a3: {
    id: 'cfr8_214_1a3',
    short: '8 CFR 214.1(a)(3)',
    title: '8 CFR 214.1(a)(3)(i), passport valid six months beyond the period of stay',
    publisher: 'eCFR, Office of the Federal Register',
    url: 'https://www.ecfr.gov/current/title-8/section-214.1#p-214.1(a)(3)(i)',
    verified: '2026-12-08',
  },
  cfr8_245_2a4: {
    id: 'cfr8_245_2a4',
    short: '8 CFR 245.2(a)(4)',
    title: '8 CFR 245.2(a)(4), effect of departure on a pending adjustment of status',
    publisher: 'eCFR, Office of the Federal Register',
    url: 'https://www.ecfr.gov/current/title-8/section-245.2#p-245.2(a)(4)',
    verified: '2026-12-08',
  },
  cfr22_41_122: {
    id: 'cfr22_41_122',
    short: '22 CFR 41.122',
    title: '22 CFR 41.122(c), a revoked visa is no longer valid for travel',
    publisher: 'eCFR, Office of the Federal Register',
    url: 'https://www.ecfr.gov/current/title-22/section-41.122#p-41.122(c)',
    verified: '2026-12-08',
  },
  uscis_capgap: {
    id: 'uscis_capgap',
    short: 'USCIS cap-gap page',
    title: 'Extension of Post-Completion OPT and F-1 Status for Eligible Students under the H-1B Cap-Gap Regulations',
    publisher: 'U.S. Citizenship and Immigration Services',
    url: 'https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/extension-of-post-completion-optional-practical-training-opt-and-f-1-status-for-eligible-students',
    verified: '2026-12-08',
    note: 'Page says Last Reviewed/Updated: 01/17/2025.',
  },
};

export function getSource(id: string): Source {
  const s = SOURCES[id];
  if (!s) throw new Error(`Unknown source id: ${id}`);
  return s;
}
