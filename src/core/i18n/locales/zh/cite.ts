import type { CiteCopy } from '../../cite';

const zh: CiteCopy = {
  all: (d: string) => `本页引用的来源都在 ${d} 核实过。`,
  range: (a: string, b: string) => `本页引用的来源核实于 ${a} 到 ${b} 之间。`,
};

export default zh;
