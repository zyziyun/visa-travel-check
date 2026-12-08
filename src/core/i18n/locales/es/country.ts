import type { CountryCopy } from '../../pages/country';

const es: CountryCopy = {
  title: (name: string) => `¿${name} sin visa con una visa de EE. UU.? Pasaporte chino`,
  description: (name: string, status: string, conditions: string) => `${name}: ${status}. ${conditions.slice(0, 120)}`,
  h1: (name: string) => `${name}: entrada con pasaporte chino y visa de EE. UU.`,
  lapses: (date: string) => `Esta regla vence el ${date}.`,
  lapsesAfter: 'Si viaja después de esa fecha, consulte a la embajada si fue renovada.',
  stayNotStated: 'No indicada en la fuente',
  secondSource: 'Segunda fuente',
  howChecked: 'La forma en que se verificó esta fila, junto con las notas de investigación originales, está en el conjunto de datos público: ',
  keyFacts: 'Datos clave',
  withExpired: 'Con una visa de EE. UU. vencida',
  withValid: 'Con una visa de EE. UU. vigente',
  visaTypes: 'Qué visas de EE. UU.',
  maxStay: 'Estadía máxima',
  preArrival: 'Trámite previo a la llegada',
  fee: 'Tarifa',
  region: 'Región',
  checkMine: 'Revisar mi caso',
  avrTitle: 'Regreso a EE. UU.: revalidación automática',
  avrContiguous: (name: string) => `${name} es territorio contiguo. La mayoría de los no inmigrantes pueden regresar con una visa vencida después de 30 días o menos allí, si se cumplen todas las condiciones.`,
  avrIsland: (name: string) => `${name} está en la lista de islas adyacentes de CBP. Solo los estudiantes F y J y sus dependientes F-2 o J-2 pueden usar la revalidación automática después de 30 días o menos allí. Quienes tienen estatus H-1B, H-4 o M no pueden usarla.`,
  avrOutside: (name: string) => `${name} queda fuera de la revalidación automática. Para regresar desde allí necesita una visa de EE. UU. vigente.`,
  related: 'Situaciones relacionadas',
  gloss: 'Traducción',
};

export default es;
