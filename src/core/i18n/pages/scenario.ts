// Copy for a single scenario page.
import type { Lang } from '../ui';
import zh from '../locales/zh/scenario';
import fr from '../locales/fr/scenario';
import es from '../locales/es/scenario';

const en = {
  assumes: 'Assumes everything else is in order: valid I-94, valid passport, status maintained, no new visa application.',
  gettingIn: (name: string) => `Getting in: ${name} with a Chinese passport`,
  details: 'Source and details',
  documents: 'Documents to carry',
  steps: 'What to do',
  faq: 'Common questions',
  myCase: 'Change the answers to match my case',
  footer: 'This is a self-check against the official rules, not legal advice and not a promise of admission.',
};

export type ScenarioCopy = typeof en;
export const scenarioCopy = (lang: Lang): ScenarioCopy => ({ en, zh, fr, es })[lang];
