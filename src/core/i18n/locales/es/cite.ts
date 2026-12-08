import type { CiteCopy } from '../../cite';

const es: CiteCopy = {
  all: (d: string) => `Todas las fuentes de esta página se leyeron por última vez el ${d}.`,
  range: (a: string, b: string) => `Las fuentes de esta página se leyeron por última vez entre el ${a} y el ${b}.`,
};

export default es;
