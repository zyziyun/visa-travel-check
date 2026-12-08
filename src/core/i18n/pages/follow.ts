// Copy for the follow box shown at the end of country and scenario pages.
import type { Lang } from '../ui';

const en = {
  label: 'Rule change alerts',
  title: 'Hear when a rule changes',
  body: 'Every time an official rule or list changes, it goes into the change log with a new verified date. No sign-up; follow it by RSS.',
  changeLog: 'Change log',
  xiaohongshu: 'Xiaohongshu',
  qrAlt: 'WeChat group QR code',
  qrCaption: 'Scan to join the WeChat group for updates',
};

const zh: typeof en = {
  label: '规则变化提醒',
  title: '规则变了怎么知道',
  body: '每次官方规则或名单变化，我们会记在变更记录里并更新核实日期。不需要注册，用 RSS 订阅就行。',
  changeLog: '变更记录',
  xiaohongshu: '小红书',
  qrAlt: '微信群二维码',
  qrCaption: '扫码进群，规则有变第一时间说',
};

export const followCopy = (lang: Lang) => (lang === 'zh' ? zh : en);
