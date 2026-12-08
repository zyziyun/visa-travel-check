import type { ScenarioCopy } from '../../pages/scenario';

const fr: ScenarioCopy = {
  assumes: 'On suppose que tout le reste est en ordre : I-94 valide, passeport valide, statut maintenu, aucune nouvelle demande de visa.',
  gettingIn: (name: string) => `Y entrer : ${name} avec un passeport chinois`,
  details: 'Source et détails',
  documents: 'Documents à emporter',
  steps: 'Que faire',
  faq: 'Questions fréquentes',
  myCase: 'Modifier les réponses pour correspondre à mon cas',
  footer: 'Ceci est une auto-vérification au regard des règles officielles, pas un conseil juridique ni une garantie d’admission.',
};

export default fr;
