import type { CountryCopy } from '../../pages/country';

const fr: CountryCopy = {
  title: (name: string) => `${name} : entrée sans visa avec un visa américain ? Passeport chinois`,
  description: (name: string, status: string, conditions: string) => `${name} : ${status}. ${conditions.slice(0, 120)}`,
  h1: (name: string) => `${name} : entrée avec un passeport chinois et un visa américain`,
  lapses: (date: string) => `Cette règle doit expirer le ${date}.`,
  lapsesAfter: 'Pour un voyage après cette date, demandez à l’ambassade si elle a été renouvelée.',
  stayNotStated: 'Non précisé dans la source',
  secondSource: 'Deuxième source',
  howChecked: 'La méthode de vérification de cette ligne, avec les notes de recherche brutes, figure dans le jeu de données public : ',
  keyFacts: 'Points clés',
  withExpired: 'Avec un visa américain expiré',
  withValid: 'Avec un visa américain valide',
  visaTypes: 'Quels visas américains',
  maxStay: 'Séjour maximal',
  preArrival: 'Démarche avant l’arrivée',
  fee: 'Frais',
  region: 'Région',
  checkMine: 'Vérifier ma situation',
  avrTitle: 'Retour aux États-Unis : la revalidation automatique',
  avrContiguous: (name: string) => `${name} : territoire limitrophe des États-Unis. La plupart des non-immigrants peuvent revenir avec un visa expiré après un séjour de 30 jours ou moins, si toutes les conditions sont remplies.`,
  avrIsland: (name: string) => `${name} : destination inscrite sur la liste des îles adjacentes de la CBP. Seuls les étudiants F et J et les personnes à leur charge F-2 ou J-2 peuvent utiliser la revalidation automatique après un séjour de 30 jours ou moins. Les statuts H-1B, H-4 et M en sont exclus.`,
  avrOutside: (name: string) => `${name} : destination hors du champ de la revalidation automatique. Il vous faut un visa américain valide pour en revenir.`,
  related: 'Situations liées',
  gloss: 'Traduction',
};

export default fr;
