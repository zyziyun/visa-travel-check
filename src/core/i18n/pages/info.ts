// Copy for the small pages: change log, situations list, about, privacy.
import type { Lang } from '../ui';
import zh from '../locales/zh/info';
import fr from '../locales/fr/info';
import es from '../locales/es/info';

const en = {
  changes: {
    title: 'Rule change log',
    description: 'Official rule changes that affect automatic revalidation and visa-free travel on a U.S. visa, each with its source.',
    h1: 'Rule change log',
    lede: 'Only changes we can see in an official source. Follow by RSS: ',
    seeCountry: 'Source and full conditions: ',
  },
  scenarios: {
    title: 'Common expired-visa trip situations',
    description: 'F-1, J-1, H-1B, H-4 and OPT trips on an expired visa to Mexico, Canada, the Bahamas and more, each answered from the official rules.',
    h1: 'Common situations',
    lede: 'Each page runs the same rule engine as the checker, on a case from our test suite.',
  },
  about: {
    title: 'About and how we verify',
    description: 'Primary sources only, a verified date on every rule and row, and "unverified" wherever official sources conflict.',
    h1: 'About this site',
    intro: 'I am Wendy, a Chinese engineer working in the U.S. I have been through F-1, OPT, H-1B and a visa interview myself. Friends kept asking whether they could visit Mexico or the Caribbean on an expired visa, school pages all say it a little differently, and forum posts go stale. So I built this checker.',
    verifyTitle: 'How we verify',
    verify: [
      'Primary sources only: the eCFR, the Federal Register, cbp.gov, ice.gov, travel.state.gov, and each destination\'s government, embassy, or China\'s foreign ministry. No blogs, media or agencies.',
      'Every rule and every country row shows the date we actually opened and read the source.',
      'Where official sources conflict, a page could not be read, or the text is silent, we say "unverified, check embassy" instead of guessing.',
      'The rule engine has 40+ test cases, each with its legal basis. The situation pages are generated from those same cases.',
    ],
    notTitle: 'What it is not',
    not: 'It is not legal advice and it cannot promise admission. CBP officers decide at the border. Confirm with your DSO, your employer\'s immigration attorney, or the embassy before you travel.',
    /** Text before and after the GitHub link. */
    mistake: ['Found a mistake? Open an issue on ', ' with the official source.'] as [string, string],
    coffee: 'Found it useful? Buy me a coffee',
  },
  privacy: {
    title: 'Privacy',
    description: 'Your answers are computed in your browser and never uploaded.',
    h1: 'Privacy',
    body: [
      'The checker runs entirely in your browser. Your nationality, status and trip details are never sent to a server. There are no accounts and no database.',
      'The share link keeps your answers after the # in the URL. Browsers do not send that part to servers, but anyone you send the link to can read the answers.',
      'The site is hosted on Cloudflare Pages, which keeps basic access logs like any host. If analytics is switched on, it is cookie-free Plausible and records a few anonymous events: which kind of verdict was shown, a result link copied or opened, and a follow or sponsored link click. Your answers are not recorded. If ads are added, this page will say so.',
    ],
  },
};

export type InfoCopy = typeof en;


export const infoCopy = (lang: Lang): InfoCopy => ({ en, zh, fr, es })[lang];
