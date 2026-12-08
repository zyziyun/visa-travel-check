// Lists used by the automatic visa revalidation (AVR) engine.
// Each list names the source it was copied from.

export interface Place {
  id: string;
  en: string;
  zh: string;
}

/** Contiguous territory: 22 CFR 41.112(d)(2)(ii). */
export const CONTIGUOUS: Place[] = [
  { id: 'canada', en: 'Canada', zh: '加拿大' },
  { id: 'mexico', en: 'Mexico', zh: '墨西哥' },
];

/**
 * Adjacent islands as listed in the CBP Carrier Information Guide, Part I E,
 * which expands INA 101(b)(5). Cuba is listed there but excluded for AVR by
 * 22 CFR 41.112(d)(2)(ii), so it is kept separate below.
 * `countryPage` links an island to a row in the country table when we have one.
 */
export const ADJACENT_ISLANDS: (Place & { countryPage?: string })[] = [
  { id: 'anguilla', en: 'Anguilla', zh: '安圭拉', countryPage: 'anguilla' },
  { id: 'antigua-barbuda', en: 'Antigua and Barbuda', zh: '安提瓜和巴布达', countryPage: 'antigua-and-barbuda' },
  { id: 'aruba', en: 'Aruba', zh: '阿鲁巴', countryPage: 'aruba' },
  { id: 'bahamas', en: 'The Bahamas', zh: '巴哈马', countryPage: 'bahamas' },
  { id: 'barbados', en: 'Barbados', zh: '巴巴多斯', countryPage: 'barbados' },
  { id: 'bermuda', en: 'Bermuda', zh: '百慕大', countryPage: 'bermuda' },
  { id: 'bonaire', en: 'Bonaire', zh: '博奈尔', countryPage: 'caribbean-netherlands' },
  { id: 'bvi', en: 'British Virgin Islands', zh: '英属维尔京群岛', countryPage: 'british-virgin-islands' },
  { id: 'cayman', en: 'Cayman Islands', zh: '开曼群岛', countryPage: 'cayman-islands' },
  { id: 'curacao', en: 'Curaçao', zh: '库拉索', countryPage: 'curacao' },
  { id: 'dominica', en: 'Dominica', zh: '多米尼克', countryPage: 'dominica' },
  { id: 'dominican-republic', en: 'Dominican Republic', zh: '多米尼加共和国', countryPage: 'dominican-republic' },
  { id: 'grenada', en: 'Grenada', zh: '格林纳达', countryPage: 'grenada' },
  { id: 'guadeloupe', en: 'Guadeloupe', zh: '瓜德罗普', countryPage: 'french-antilles' },
  { id: 'haiti', en: 'Haiti', zh: '海地' },
  { id: 'jamaica', en: 'Jamaica', zh: '牙买加', countryPage: 'jamaica' },
  { id: 'marie-galante', en: 'Marie-Galante', zh: '玛丽-加朗特岛', countryPage: 'french-antilles' },
  { id: 'martinique', en: 'Martinique', zh: '马提尼克', countryPage: 'french-antilles' },
  { id: 'montserrat', en: 'Montserrat', zh: '蒙特塞拉特' },
  { id: 'saba', en: 'Saba', zh: '萨巴', countryPage: 'caribbean-netherlands' },
  { id: 'st-barthelemy', en: 'St. Barthélemy', zh: '圣巴泰勒米', countryPage: 'french-antilles' },
  { id: 'st-eustatius', en: 'St. Eustatius', zh: '圣尤斯特歇斯', countryPage: 'caribbean-netherlands' },
  { id: 'st-kitts-nevis', en: 'St. Kitts and Nevis', zh: '圣基茨和尼维斯', countryPage: 'saint-kitts-and-nevis' },
  { id: 'st-lucia', en: 'St. Lucia', zh: '圣卢西亚', countryPage: 'saint-lucia' },
  { id: 'st-maarten', en: 'Sint Maarten (Dutch side)', zh: '荷属圣马丁', countryPage: 'sint-maarten' },
  { id: 'st-martin', en: 'Saint-Martin (French side)', zh: '法属圣马丁', countryPage: 'french-antilles' },
  { id: 'st-pierre-miquelon', en: 'St. Pierre and Miquelon', zh: '圣皮埃尔和密克隆' },
  { id: 'st-vincent', en: 'St. Vincent and the Grenadines', zh: '圣文森特和格林纳丁斯', countryPage: 'saint-vincent-and-the-grenadines' },
  { id: 'trinidad-tobago', en: 'Trinidad and Tobago', zh: '特立尼达和多巴哥', countryPage: 'trinidad-and-tobago' },
  { id: 'turks-caicos', en: 'Turks and Caicos Islands', zh: '特克斯和凯科斯群岛', countryPage: 'turks-and-caicos' },
];

export const CUBA: Place = { id: 'cuba', en: 'Cuba', zh: '古巴' };

/** U.S. territories named in the SEVP travel FAQ. */
export const US_TERRITORIES: Place[] = [
  { id: 'puerto-rico', en: 'Puerto Rico', zh: '波多黎各' },
  { id: 'usvi', en: 'U.S. Virgin Islands', zh: '美属维尔京群岛' },
  { id: 'cnmi', en: 'Northern Mariana Islands', zh: '北马里亚纳群岛' },
  { id: 'guam', en: 'Guam', zh: '关岛' },
  { id: 'american-samoa', en: 'American Samoa', zh: '美属萨摩亚' },
];

export const OTHER_DESTINATION: Place = { id: 'other', en: 'Somewhere else (for example Costa Rica, Japan, Europe)', zh: '其他地方（例如哥斯达黎加、日本、欧洲）' };

/**
 * State Sponsors of Terrorism as of 2026-12-08: Cuba, Iran, North Korea.
 * 22 CFR 41.112(d)(3) excludes their nationals from AVR.
 * Sources: state_sst, then fr_cuba_sst, proc_10949 (Iran), fr_dprk_sst.
 */
export const SST_NATIONALITIES = ['CU', 'IR', 'KP'] as const;

/**
 * Rescinded as sponsors of terrorism, but still listed as excluded on older
 * agency pages (ICE SEVP FAQ 2025 lists Sudan and Syria; CBP 2019 guide lists
 * both). Sources conflict, so the engine answers "check" for these.
 */
export const CONFLICT_NATIONALITIES = ['SD', 'SY'] as const;

/**
 * Nationalities covered by Proclamation 10949 as continued and expanded by
 * Proclamation 10998 (effective 2026-01-01). Full and partial suspensions.
 * `PS` stands for travelers on Palestinian Authority documents.
 */
export const PROCLAMATION_FULL = [
  // Sec. 2, continued full suspension
  'AF', 'MM', 'TD', 'CG', 'GQ', 'ER', 'HT', 'IR', 'LY', 'SO', 'SD', 'YE',
  // Sec. 4, new full suspension
  'BF', 'LA', 'ML', 'NE', 'SL', 'SS', 'SY', 'PS',
] as const;

/**
 * Partial suspensions cover nonimmigrants on B-1, B-2, B-1/B-2, F, M and J visas.
 * Turkmenistan is left out: Proclamation 10998 Sec. 5(n)(ii) lifted its
 * nonimmigrant suspension.
 */
export const PROCLAMATION_PARTIAL = [
  // Sec. 3, continued partial suspension
  'BI', 'CU', 'TG', 'VE',
  // Sec. 5, new partial suspension
  'AO', 'AG', 'BJ', 'CI', 'DM', 'GA', 'GM', 'MW', 'MR', 'NG', 'SN', 'TZ', 'TO', 'ZM', 'ZW',
] as const;

export const PROCLAMATION_NATIONALITIES = [...PROCLAMATION_FULL, ...PROCLAMATION_PARTIAL] as const;

/**
 * Countries whose passports the U.S. treats as valid for six months past the
 * printed expiry, from 9 FAM 403.9-3(B)(2)(f), CT:VISA-2143, 03-26-2025.
 * A passport from one of these only has to be valid for the period of stay.
 * "Antilles" on the FAM list has no ISO code and is left out. Mainland China is not on the list;
 * Hong Kong, Macau and Taiwan are.
 */
export const SIX_MONTH_CLUB = [
  'AL', 'AD', 'AO', 'AG', 'AR', 'AM', 'AW', 'AU', 'AT', 'BS', 'BB', 'BE', 'BZ', 'BM', 'BO', 'BA', 'BR', 'BG', 'MM', 'CA',
  'CL', 'CO', 'CR', 'CI', 'HR', 'CY', 'CZ', 'DK', 'DM', 'DO', 'EG', 'SV', 'EE', 'ET', 'FM', 'FJ', 'FI', 'FR', 'GA', 'GE',
  'DE', 'GR', 'GD', 'GT', 'GN', 'GY', 'HT', 'VA', 'HK', 'HU', 'IS', 'ID', 'IE', 'IN', 'IT', 'JM', 'IL', 'XK', 'LV', 'JP',
  'LY', 'LI', 'LB', 'LU', 'MO', 'LT', 'MG', 'MY', 'MK', 'MT', 'MR', 'MV', 'MX', 'MC', 'MU', 'ME', 'MZ', 'MN', 'NL', 'NZ',
  'NP', 'NG', 'NO', 'NI', 'PW', 'PA', 'PK', 'PY', 'PE', 'PG', 'PL', 'PT', 'PH', 'RO', 'RU', 'QA', 'SA', 'RS', 'SM', 'SG',
  'SK', 'SC', 'ZA', 'KR', 'SI', 'LK', 'KN', 'ES', 'VC', 'SR', 'LC', 'CH', 'TW', 'SE', 'TT', 'TN', 'TH', 'TV', 'UA', 'TR',
  'GB', 'UY', 'AE', 'VE', 'ZW', 'UZ',
] as const;

/** ISO 3166-1 alpha-2 codes offered in the nationality picker. */
export const NATIONALITY_CODES = [
  'CN', 'IN', 'KR', 'TW', 'HK', 'JP', 'VN', 'NG', 'BR', 'MX', 'CA', 'PK', 'BD', 'NP', 'IR', 'TR', 'SA', 'ID', 'PH', 'TH', 'MY', 'GB', 'DE', 'FR', 'CO',
  'AF', 'AL', 'DZ', 'AD', 'AO', 'AG', 'AR', 'AM', 'AU', 'AT', 'AZ', 'BS', 'BH', 'BB', 'BY', 'BE', 'BZ', 'BJ', 'BT', 'BO', 'BA', 'BW', 'BN', 'BG', 'BF', 'BI',
  'KH', 'CM', 'CV', 'CF', 'TD', 'CL', 'CR', 'CI', 'HR', 'CU', 'CY', 'CZ', 'CD', 'CG', 'DK', 'DJ', 'DM', 'DO', 'EC', 'EG', 'SV', 'GQ', 'ER', 'EE', 'SZ', 'ET',
  'FJ', 'FI', 'GA', 'GM', 'GE', 'GH', 'GR', 'GD', 'GT', 'GN', 'GW', 'GY', 'HT', 'HN', 'HU', 'IS', 'IQ', 'IE', 'IL', 'IT', 'JM', 'JO', 'KZ', 'KE', 'KI', 'KP',
  'XK', 'KW', 'KG', 'LA', 'LV', 'LB', 'LS', 'LR', 'LY', 'LI', 'LT', 'LU', 'MO', 'MG', 'MW', 'MV', 'ML', 'MT', 'MH', 'MR', 'MU', 'FM', 'MD', 'MC', 'MN', 'ME',
  'MA', 'MZ', 'MM', 'NA', 'NR', 'NL', 'NZ', 'NI', 'NE', 'MK', 'NO', 'OM', 'PW', 'PS', 'PA', 'PG', 'PY', 'PE', 'PL', 'PT', 'QA', 'RO', 'RU', 'RW', 'KN', 'LC',
  'VC', 'WS', 'SM', 'ST', 'SN', 'RS', 'SC', 'SL', 'SG', 'SK', 'SI', 'SB', 'SO', 'ZA', 'SS', 'ES', 'LK', 'SD', 'SR', 'SE', 'CH', 'SY', 'TJ', 'TZ', 'TL', 'TG',
  'TO', 'TT', 'TN', 'TM', 'TV', 'UG', 'UA', 'AE', 'UY', 'UZ', 'VU', 'VA', 'VE', 'YE', 'ZM', 'ZW',
] as const;
