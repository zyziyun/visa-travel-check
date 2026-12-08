import type { CountriesCopy } from '../../pages/countries';

const fr: CountriesCopy = {
  title: 'Pays accessibles avec un visa américain valide pour les titulaires d’un passeport chinois',
  description: (n: number) =>
    `${n} destinations étudiées pour les titulaires d’un passeport de la RPC ayant un visa américain. Chaque ligne renvoie à la page du gouvernement de la destination et indique la date de notre vérification.`,
  h1: 'Où un visa américain permet d’entrer avec un passeport chinois',
  lede: 'Chaque ligne provient du gouvernement de la destination, de son ambassade ou du ministère chinois des Affaires étrangères, avec la date de notre lecture. Lorsque les sources officielles se contredisent ou n’ont pas pu être lues, la ligne indique « non vérifié, renseignez-vous auprès de l’ambassade » plutôt que de deviner. De nombreux pays n’acceptent qu’un visa américain en cours de validité et à entrées multiples.',
  search: 'Rechercher un pays',
  region: 'Région',
  allRegions: 'Toutes les régions',
  status: 'Statut',
  allStatuses: 'Tous les statuts',
  colDestination: 'Destination',
  colVisas: 'Quels visas américains',
  colExpired: 'Visa expiré accepté',
  colStay: 'Séjour maximal',
  colSource: 'Source, date de vérification',
  source: 'Source',
  expired: { yes: 'Oui', no: 'Non', silent: 'Source muette' },
  na: 'n/d',
  stayNotStated: 'Non précisé',
  noResult: 'Aucune destination ne correspond. Le tableau ne contient que les lieux pour lesquels nous avons trouvé une source officielle.',
  clearFilters: 'Effacer les filtres',
  toChecker: 'ou aller au vérificateur',
  openRow: 'Ouvrez une destination pour voir les conditions complètes, la citation de la source et les notes.',
};

export default fr;
