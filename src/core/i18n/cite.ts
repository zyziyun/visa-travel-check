// Copy for the one-line "sources last read" note under a page of citations.
import type { Lang } from './ui';
import zh from './locales/zh/cite';
import fr from './locales/fr/cite';
import es from './locales/es/cite';

const en = {
  all: (d: string) => `All sources on this page were last read on ${d}.`,
  range: (a: string, b: string) => `Sources on this page were last read between ${a} and ${b}.`,
};

export type CiteCopy = typeof en;
export const citeCopy = (lang: Lang): CiteCopy => ({ en, zh, fr, es })[lang];
