import type { CountryCopy } from '../../pages/country';

const fr: CountryCopy = {
  title: (name: string) => `${name} sans visa avec un visa américain ? Passeport chinois`,
  description: (name: string, status: string, conditions: string) => `${name} : ${status}. ${conditions.slice(0, 120)}`,
  h1: (name: string) => `${name} : entrée avec un passeport chinois et un visa américain`,
  lapses: (date: string) => `Cette règle doit expirer le ${date}.`,
  lapsesAfter: 'Pour un voyage après cette date, demandez à l’ambassade si elle a été renouvelée.',
  stayNotStated: 'Non précisé dans la source',
  secondSource: 'Deuxième source',
  howChecked: 'La façon dont cette ligne a été vérifiée, avec les notes de recherche brutes, figure dans le jeu de données public : ',
  keyFacts: 'Points clés',
  withExpired: 'Avec un visa américain expiré',
  withValid: 'Avec un visa américain valide',
  visaTypes: 'Quels visas américains',
  maxStay: 'Séjour max.',
  preArrival: 'Démarche avant l’arrivée',
  fee: 'Frais',
  region: 'Région',
  checkMine: 'Vérifier ma situation',
  avrTitle: 'Retour aux États-Unis : la revalidation automatique',
  avrContiguous: (name: string) => `${name} est un territoire limitrophe. La plupart des non-immigrants peuvent revenir avec un visa expiré après 30 jours ou moins passés sur place, si toutes les conditions sont remplies.`,
  avrIsland: (name: string) => `${name} figure sur la liste des îles adjacentes de la CBP. Seuls les étudiants F et J et leurs personnes à charge F-2 ou J-2 peuvent utiliser la revalidation automatique après 30 jours ou moins sur place. Les statuts H-1B, H-4 et M ne le peuvent pas.`,
  avrOutside: (name: string) => `${name} est hors du champ de la revalidation automatique. Il vous faut un visa américain valide pour revenir de là.`,
  related: 'Situations liées',
};

export default fr;
