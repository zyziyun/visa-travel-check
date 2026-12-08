import type { RulesCopy, Rule } from '../../pages/rules';

const fr: RulesCopy = {
  title: 'Règles de revalidation automatique et sources',
  description: 'Chaque condition du 22 CFR 41.112(d) et du 8 CFR 214.1(b) en langage clair, la liste des îles adjacentes, les exclusions par nationalité, avec la source officielle et la date de vérification de chacune.',
  h1: 'Règles et sources',
  lede: 'Toutes les conditions ci-dessous doivent être réunies. Nous ne citons que les règlements fédéraux, le Federal Register et les sites du gouvernement américain.',
  rules: [
    ['Le visa', 'Un visa de non-immigrant expiré peut être considéré comme prolongé jusqu’au jour où vous demandez à être réadmis. Si vous avez changé de statut aux États-Unis, l’ancien visa, expiré ou non, peut être considéré comme converti dans la nouvelle catégorie.', ['cfr22_41_112d']],
    ['Où', 'Le Canada et le Mexique. Les étudiants F et J et leurs personnes à charge peuvent aussi se rendre dans les îles adjacentes, sauf Cuba. Les étudiants M n’ont droit qu’au Canada et au Mexique. Toute l’absence doit se passer dans ces lieux.', ['cfr22_41_112d', 'cfr8_214_1b', 'ina_101b5', 'cbp_carrier_guide']],
    ['Combien de temps', 'Pas plus de 30 jours. La FAQ étudiants de l’ICE dit « moins de trente jours », donc exactement 30 est une zone grise.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['I-94 et documents étudiants', 'Un I-94 montrant une admission en cours de validité, une prolongation ou D/S. Les étudiants F ont besoin d’un I-20 à jour et les J d’un DS-2019 à jour. Vous devez revenir pendant votre séjour autorisé. Une règle entrée en vigueur le 15 septembre 2026 a remplacé D/S par des dates fixes, mais un tribunal fédéral l’a annulée le 16 novembre 2026, donc les étudiants sont de nouveau admis pour D/S pour le moment. Cela pourrait changer en appel. La revalidation automatique elle-même n’a pas changé.', ['cfr22_41_112d', 'cfr8_214_1b', 'ice_vacatur']],
    ['Statut', 'Vous avez maintenu votre statut et avez l’intention de le reprendre. Pour les étudiants F et M, un dossier SEVIS clôturé l’exclut. Pour les visiteurs d’échange J, les sources sont moins directes, donc parlez à votre organisme parrain si votre dossier a été clôturé.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['Passeport', 'Un passeport valide, en général avec six mois de validité au-delà de votre séjour. Le Département d’État publie la liste des pays dont les passeports sont considérés comme valides six mois après la date d’expiration imprimée : ces passeports doivent donc seulement couvrir le séjour. La Chine continentale ne figure pas sur cette liste, alors que Hong Kong, Macao et Taïwan y figurent.', ['cfr22_41_112d', 'cfr8_214_1a3', 'fam_403_9']],
    ['Demandes en cours', 'Partir pendant qu’un changement de statut est en cours, y compris F-1 vers H-1B en cap-gap, revient à l’abandonner. Pour une prolongation F ou J déposée auprès de l’USCIS sous la règle de 2026, l’annulation judiciaire laisse son traitement incertain, donc demandez à votre DSO avant de voyager. Une demande de carte verte en cours est abandonnée par un voyage sans advance parole, sauf pour les travailleurs H et L qui reviennent en conservant leur statut.', ['uscis_capgap', 'ice_vacatur', 'cfr8_245_2a4']],
    ['Dérogation', 'Vous n’avez pas besoin d’une dérogation INA 212(d)(3).', ['cfr22_41_112d']],
    ['Nouveau visa', 'Vous n’avez pas demandé de nouveau visa pendant le voyage. Le SEVP ajoute qu’une demande en attente ou refusée l’exclut aussi.', ['cfr22_41_112d', 'ice_sevp_travel']],
    ['Nationalité', 'Les ressortissants des États soutenant le terrorisme sont exclus. La règle tient compte de la nationalité, pas du passeport utilisé, donc une seconde nationalité compte.', ['cfr22_41_112d']],
  ] as Rule[],
  palestine: 'Documents de l’Autorité palestinienne',
  exclusionsTitle: 'Exclusions par nationalité, et points où les sources officielles divergent',
  sstIntro: 'Le secrétaire d’État désigne les États soutenant le terrorisme, et le Département d’État en rend compte chaque année dans ses Country Reports on Terrorism. À la date de notre dernière vérification, les pays désignés sont :',
  removed: 'Le Soudan (retiré en 2020) et la Syrie (retirée le 24 août 2026) ne sont plus sur la liste, mais la FAQ étudiants de l’ICE et le guide des transporteurs de la CBP les citent encore comme exclus. Pour ces deux nationalités, nous répondons toujours « non vérifié ».',
  proclamations: 'Deux proclamations présidentielles de 2025 limitent l’entrée pour ces nationalités. Elles s’appliquent aux personnes hors des États-Unis à la date d’entrée en vigueur sans visa valide, et leur articulation avec la revalidation automatique n’est pas précisée, donc nous répondons « non vérifié » :',
  fullSuspension: 'Suspension totale : ',
  partialSuspension: 'Suspension partielle (visas B, F, M et J uniquement) : ',
  islandsTitle: 'Îles adjacentes (liste de la CBP)',
  allSources: 'Toutes les sources',
};

export default fr;
