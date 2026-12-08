import type { RulesCopy, Rule } from '../../pages/rules';

const es: RulesCopy = {
  title: 'Reglas de la revalidación automática y sus fuentes',
  description: 'Cada condición de 22 CFR 41.112(d) y 8 CFR 214.1(b) en lenguaje sencillo, la lista de islas adyacentes, las exclusiones por nacionalidad y la fuente oficial con su fecha de verificación.',
  h1: 'Reglas y fuentes',
  lede: 'Todas las condiciones de abajo deben cumplirse. Solo citamos reglamentos federales, el Federal Register y sitios del gobierno de EE. UU.',
  rules: [
    ['La visa', 'Una visa de no inmigrante vencida puede considerarse prorrogada hasta el día en que usted solicita la readmisión. Si cambió de estatus dentro de EE. UU., la visa anterior, vencida o no, puede considerarse convertida a la nueva clasificación.', ['cfr22_41_112d']],
    ['Dónde', 'Canadá y México. Los estudiantes F y J y sus dependientes también pueden visitar las islas adyacentes, excepto Cuba. Los estudiantes M solo pueden ir a Canadá y México. Debe pasar toda la ausencia en estos lugares.', ['cfr22_41_112d', 'cfr8_214_1b', 'ina_101b5', 'cbp_carrier_guide']],
    ['Cuánto tiempo', 'No más de 30 días. Las preguntas frecuentes de ICE para estudiantes dicen “menos de treinta días”, así que exactamente 30 es una zona gris.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['I-94 y formularios de estudiante', 'Un I-94 que muestre una admisión vigente, una extensión o D/S. Los estudiantes F necesitan un I-20 vigente y los J un DS-2019 vigente. Debe regresar dentro de su período de estadía autorizado. Una regla que entró en vigor el 15 de septiembre de 2026 sustituyó D/S por fechas fijas, pero un tribunal federal la anuló el 16 de noviembre de 2026, así que por ahora los estudiantes vuelven a ser admitidos con D/S. Eso podría cambiar con una apelación. La revalidación automática en sí no cambió.', ['cfr22_41_112d', 'cfr8_214_1b', 'ice_vacatur']],
    ['Estatus', 'Usted mantuvo su estatus y tiene la intención de retomarlo. Para los estudiantes F y M, un registro SEVIS terminado lo descarta. Para los visitantes de intercambio J las fuentes son menos directas, así que hable con el patrocinador de su programa si su registro fue terminado.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['Pasaporte', 'Un pasaporte vigente, por lo general con seis meses de vigencia más allá de su estadía. El Departamento de Estado publica una lista de países cuyos pasaportes se consideran vigentes por seis meses después de la fecha impresa, de modo que solo necesitan cubrir la estadía. China continental no está en esa lista. Hong Kong, Macao y Taiwán sí.', ['cfr22_41_112d', 'cfr8_214_1a3', 'fam_403_9']],
    ['Trámites pendientes', 'Si sale del país con un cambio de estatus pendiente, incluido el de F-1 a H-1B con cap-gap, ese cambio se considera abandonado. En el caso de una extensión de F o J presentada ante USCIS bajo la regla de 2026, la anulación judicial deja su tratamiento sin resolver, así que consulte a su DSO antes de viajar. Una solicitud de residencia permanente pendiente se considera abandonada si viaja sin advance parole, salvo para los trabajadores H y L que regresan manteniendo su estatus.', ['uscis_capgap', 'ice_vacatur', 'cfr8_245_2a4']],
    ['Dispensa', 'No necesita una dispensa INA 212(d)(3).', ['cfr22_41_112d']],
    ['Nueva visa', 'No solicitó una nueva visa durante el viaje. SEVP agrega que una solicitud pendiente o negada también lo descarta.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['Nacionalidad', 'Quedan excluidos los nacionales de los estados patrocinadores del terrorismo. La regla toma en cuenta la nacionalidad, no el pasaporte que lleva, así que una segunda ciudadanía cuenta.', ['cfr22_41_112d']],
  ] as Rule[],
  palestine: 'Documentos de la Autoridad Palestina',
  exclusionsTitle: 'Exclusiones por nacionalidad y puntos en que las fuentes oficiales no coinciden',
  sstIntro: 'El Secretario de Estado designa a los estados patrocinadores del terrorismo, y el Departamento de Estado informa sobre ellos cada año en sus Country Reports on Terrorism. Según nuestra última revisión, los países designados son:',
  removed: 'Sudán, retirado de la lista en 2020, y Siria, retirada el 24 de agosto de 2026, ya no están en la lista, pero las preguntas frecuentes de ICE para estudiantes y la guía de CBP para transportistas todavía los mencionan como excluidos. Para estas dos nacionalidades siempre respondemos “sin verificar”.',
  proclamations: 'Dos proclamas presidenciales de 2025 limitan la entrada para estas nacionalidades. Se aplican a las personas que estaban fuera de EE. UU. en la fecha de entrada en vigor y no tenían una visa vigente. No se explica cómo interactúan con la revalidación automática, así que respondemos “sin verificar”:',
  fullSuspension: 'Suspensión total: ',
  partialSuspension: 'Suspensión parcial, solo visas B, F, M y J: ',
  islandsTitle: 'Islas adyacentes, según la lista de CBP',
  allSources: 'Todas las fuentes',
};

export default es;
