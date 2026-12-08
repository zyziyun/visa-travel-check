import type { CiteCopy } from '../../cite';

const fr: CiteCopy = {
  all: (d: string) => `Toutes les sources de cette page ont été consultées pour la dernière fois le ${d}.`,
  range: (a: string, b: string) => `Les sources de cette page ont été consultées entre le ${a} et le ${b}.`,
};

export default fr;
