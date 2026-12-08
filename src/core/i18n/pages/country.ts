// Copy for one destination page at /countries/<slug>/.
import type { Lang } from '../ui';
import zh from '../locales/zh/country';
import fr from '../locales/fr/country';
import es from '../locales/es/country';

const en = {
  title: (name: string) => `${name} visa-free with a U.S. visa? Chinese passport`,
  description: (name: string, status: string, conditions: string) => `${name}: ${status}. ${conditions.slice(0, 120)}`,
  h1: (name: string) => `${name}: entry with a Chinese passport and a U.S. visa`,
  lapses: (date: string) => `This rule is set to lapse on ${date}.`,
  lapsesAfter: 'For travel after that date, check with the embassy whether it was renewed.',
  stayNotStated: 'Not stated in the source',
  secondSource: 'Second source',
  howChecked: 'How this row was checked, with the raw research notes, is in the public dataset: ',
  keyFacts: 'Key facts',
  withExpired: 'With an expired U.S. visa',
  withValid: 'With a valid U.S. visa',
  visaTypes: 'Which U.S. visas',
  maxStay: 'Max stay',
  preArrival: 'Pre-arrival step',
  fee: 'Fee',
  region: 'Region',
  checkMine: 'Check my own situation',
  avrTitle: 'Coming back to the U.S.: automatic revalidation',
  avrContiguous: (name: string) => `${name} is contiguous territory. Most nonimmigrants can come back on an expired visa after 30 days or less there, if every condition is met.`,
  avrIsland: (name: string) => `${name} is on the CBP list of adjacent islands. Only F and J students and their F-2 or J-2 dependents can use automatic revalidation after 30 days or less there. H-1B, H-4 and M status cannot.`,
  avrOutside: (name: string) => `${name} is outside automatic revalidation. You need a valid U.S. visa to return from here.`,
  related: 'Related situations',
  gloss: 'In English',
};

export type CountryCopy = typeof en;


export const countryCopy = (lang: Lang): CountryCopy => ({ en, zh, fr, es })[lang];
