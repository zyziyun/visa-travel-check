import type { InfoCopy } from '../../pages/info';

const es: InfoCopy = {
  changes: {
    title: 'Registro de cambios en las reglas',
    description: 'Cambios en las reglas oficiales que afectan la revalidación automática y los viajes sin visa con una visa de EE. UU., cada uno con su fuente.',
    h1: 'Registro de cambios en las reglas',
    lede: 'Solo incluimos cambios que podemos ver en una fuente oficial. Sígalo por RSS: ',
    seeCountry: 'Fuente y condiciones completas: ',
  },
  scenarios: {
    title: 'Situaciones comunes de viaje con la visa vencida',
    description: 'Viajes con visa vencida de F-1, J-1, H-1B, H-4 y OPT a México, Canadá, las Bahamas y más, cada uno respondido con las reglas oficiales.',
    h1: 'Situaciones comunes',
    lede: 'Cada página usa el mismo motor de reglas que el verificador, aplicado a un caso de nuestro conjunto de pruebas.',
  },
  about: {
    title: 'Acerca del sitio y cómo verificamos',
    description: 'Solo fuentes primarias, una fecha de verificación en cada regla y cada fila, y “sin verificar” cuando las fuentes oficiales se contradicen.',
    h1: 'Acerca de este sitio',
    intro: 'Soy Wendy, una ingeniera china que trabaja en EE. UU. Yo misma pasé por F-1, OPT, H-1B y una entrevista de visa. Mis amigos me preguntaban siempre si podían visitar México o el Caribe con la visa vencida, las páginas de las universidades lo explican cada una de forma un poco distinta y las publicaciones en foros se quedan desactualizadas. Por eso hice este verificador.',
    verifyTitle: 'Cómo verificamos',
    verify: [
      'Solo fuentes primarias: el eCFR, el Federal Register, cbp.gov, ice.gov, travel.state.gov, el gobierno o la embajada de cada destino y el Ministerio de Relaciones Exteriores de China. No usamos blogs, medios ni agencias.',
      'Cada regla y cada fila de país muestra la fecha en que realmente abrimos y leímos la fuente.',
      'Cuando las fuentes oficiales se contradicen, una página no se pudo leer o el texto no dice nada, escribimos “sin verificar, consulte a la embajada” en lugar de adivinar.',
      'El motor de reglas tiene más de 40 casos de prueba, cada uno con su base legal. Las páginas de situaciones se generan a partir de esos mismos casos.',
    ],
    notTitle: 'Lo que no es',
    not: 'No es asesoría legal y no puede garantizar su admisión. Los agentes de CBP deciden en la frontera. Confirme con su DSO, con el abogado de inmigración de su empleador o con la embajada antes de viajar.',
    /** Text before and after the GitHub link. */
    mistake: ['¿Encontró un error? Abra un issue en ', ' con la fuente oficial.'] as [string, string],
    coffee: '¿Le fue útil? Invíteme un café',
  },
  privacy: {
    title: 'Privacidad',
    description: 'Sus respuestas se procesan en su navegador y nunca se suben.',
    h1: 'Privacidad',
    body: [
      'El verificador funciona por completo en su navegador. Su nacionalidad, su estatus y los detalles de su viaje nunca se envían a un servidor. No hay cuentas ni base de datos.',
      'El enlace para compartir guarda sus respuestas después del # en la URL. Los navegadores no envían esa parte a los servidores, pero cualquier persona a quien le mande el enlace puede leer las respuestas.',
      'El sitio está alojado en Cloudflare Pages, que guarda registros básicos de acceso como cualquier otro proveedor. Si se activa el análisis de uso, se usa Plausible, que no emplea cookies y registra unos pocos eventos anónimos: qué tipo de resultado se mostró, si se copió o abrió un enlace de resultado y si se hizo clic en un enlace de seguimiento o patrocinado. Sus respuestas no se registran. Si se agrega publicidad, esta página lo dirá.',
    ],
  },
};

export default es;
