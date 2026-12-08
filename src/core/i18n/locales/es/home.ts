import type { HomeCopy, IslandsCopy } from '../../pages/home';

const es: HomeCopy = {
  title: 'Verificador de revalidación automática de visa para F-1, J-1 y H-1B',
  description: '¿Visa de EE. UU. vencida y un viaje corto a México, Canadá o el Caribe? Responda unas preguntas y vea si la revalidación automática de 22 CFR 41.112(d) le aplica, con una fuente oficial para cada regla.',
  h1: 'Visa de EE. UU. vencida. ¿Aún puede hacer este viaje?',
  lede: '¿Regresa de un viaje corto a Canadá, México o el Caribe con la visa vencida? Responda las preguntas de abajo. Cada respuesta remite a la regla oficial de la que proviene.',
  islands: null as IslandsCopy | null,
  watchTitle: 'Reglas que podrían cambiar pronto',
  lapses: (date: string) => `: la regla de entrada actual vence el ${date}. Consulte a la embajada si viaja después de esa fecha.`,
  dsNote: 'D/S en los I-94 de estudiantes: la regla de 2026 que sustituía D/S por fechas fijas fue anulada por un tribunal federal el 16 de noviembre de 2026. El gobierno podría apelar.',
  changeLog: 'Registro de cambios',
  situations: 'Situaciones comunes',
  allSituations: 'Ver todas las situaciones',
};

export default es;
