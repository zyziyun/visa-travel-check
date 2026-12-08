// Copy for the follow box shown at the end of country and scenario pages.
import type { Lang } from '../ui';
import zh from '../locales/zh/follow';
import fr from '../locales/fr/follow';
import es from '../locales/es/follow';

const en = {
  label: 'Rule change alerts',
  title: 'Hear when a rule changes',
  body: 'Every time an official rule or list changes, it goes into the change log with a new verified date. No sign-up; follow it by RSS.',
  changeLog: 'Change log',
  xiaohongshu: 'Xiaohongshu',
  qrAlt: 'WeChat group QR code',
  qrCaption: 'Scan to join the WeChat group for updates',
};

export type FollowCopy = typeof en;


export const followCopy = (lang: Lang): FollowCopy => ({ en, zh, fr, es })[lang];
