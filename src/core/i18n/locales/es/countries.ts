import type { CountriesCopy } from '../../pages/countries';

const es: CountriesCopy = {
  title: 'Países a los que da acceso una visa vigente de EE. UU. con pasaporte chino',
  description: (n: number) =>
    `${n} destinos verificados para titulares de pasaporte de la RPC con una visa de EE. UU. Cada fila enlaza a la página del gobierno del destino y muestra la fecha en que la verificamos.`,
  h1: 'Dónde puede entrar un pasaporte chino con una visa de EE. UU.',
  lede: 'Cada fila proviene del gobierno del destino, de su embajada o del Ministerio de Relaciones Exteriores de China, con la fecha en que la leímos. Cuando las fuentes oficiales se contradicen o no se pudieron leer, la fila dice “sin verificar, consulte a la embajada” en lugar de adivinar. Muchos países solo aceptan una visa de EE. UU. vigente y de entradas múltiples.',
  search: 'Buscar un país',
  region: 'Región',
  allRegions: 'Todas las regiones',
  status: 'Situación',
  allStatuses: 'Todas las situaciones',
  colDestination: 'Destino',
  colVisas: 'Qué visas de EE. UU.',
  colExpired: 'Acepta visa vencida',
  colStay: 'Estadía máxima',
  colSource: 'Fuente y fecha de verificación',
  source: 'Fuente',
  expired: { yes: 'Sí', no: 'No', silent: 'La fuente no lo menciona' },
  na: 'n/d',
  stayNotStated: 'No indicada',
  noResult: 'Ningún destino coincide. La tabla solo incluye lugares para los que encontramos una fuente oficial.',
  clearFilters: 'Borrar filtros',
  toChecker: 'o vaya al verificador',
  openRow: 'Abra un destino para ver las condiciones completas, la cita de la fuente y las notas.',
};

export default es;
