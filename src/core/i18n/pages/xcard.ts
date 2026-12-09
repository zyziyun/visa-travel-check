// Copy for the X follow card shown after a finished check.
import type { Lang } from '../ui';
import zh from '../locales/zh/xcard';
import fr from '../locales/fr/xcard';
import es from '../locales/es/xcard';

const en = {
  label: 'Follow the maker on X',
  title: 'Found this by chance? Don’t count on luck next time.',
  body: 'I build small free tools like this one for people who live between two countries. Follow along to catch the next one.',
  follow: 'Follow @Wendy_YunZi',
  close: 'Close',
};

export type XCardCopy = typeof en;

export const xcardCopy = (lang: Lang): XCardCopy => ({ en, zh, fr, es })[lang];
