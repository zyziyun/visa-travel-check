import type { HomeCopy, IslandsCopy } from '../../pages/home';

const fr: HomeCopy = {
  title: 'Vérificateur de revalidation automatique du visa pour F-1, J-1 et H-1B',
  description: 'Visa américain expiré et court voyage au Mexique, au Canada ou dans les Caraïbes ? Répondez à quelques questions et voyez si la revalidation automatique du 22 CFR 41.112(d) vous couvre, avec une source officielle pour chaque règle.',
  h1: 'Visa américain expiré. Pouvez-vous quand même faire ce voyage ?',
  lede: 'Vous revenez d’un court voyage au Canada, au Mexique ou dans les Caraïbes avec un visa expiré ? Répondez aux questions ci-dessous. Chaque réponse renvoie à la règle officielle dont elle découle.',
  islands: null as IslandsCopy | null,
  watchTitle: 'Règles susceptibles de changer bientôt',
  lapses: (date: string) => ` : la règle d’entrée actuelle doit expirer le ${date}. Pour un voyage après cette date, renseignez-vous auprès de l’ambassade.`,
  dsNote: 'D/S sur les I-94 des étudiants : la règle de 2026 qui remplaçait D/S par des dates fixes a été annulée par un tribunal fédéral le 16 novembre 2026. Le gouvernement peut faire appel.',
  changeLog: 'Journal des changements',
  situations: 'Situations courantes',
  allSituations: 'Voir toutes les situations',
};

export default fr;
