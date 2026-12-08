// Copy for the one-line "sources last read" note under a page of citations.
import type { Lang } from './ui';

const en = {
  all: (d: string) => `All sources on this page were last read on ${d}.`,
  range: (a: string, b: string) => `Sources on this page were last read between ${a} and ${b}.`,
};
const zh: typeof en = {
  all: (d: string) => `本页引用的来源都在 ${d} 核实过。`,
  range: (a: string, b: string) => `本页引用的来源核实于 ${a} 到 ${b} 之间。`,
};
export const citeCopy = (lang: Lang) => (lang === 'zh' ? zh : en);
