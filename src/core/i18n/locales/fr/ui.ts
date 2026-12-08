import type { UIStrings } from '../../ui';

const fr: UIStrings = {
  siteName: 'Visa Travel Check',
  tagline: 'Court voyage à l’étranger avec un visa américain expiré ? Vérifiez avant de réserver.',
  nav: { checker: 'Vérificateur de revalidation', countries: 'Où un visa américain permet d’entrer', scenarios: 'Cas courants', rules: 'Règles et sources', about: 'À propos' },
  langSwitch: '中文',
  langLabel: 'Langue',
  skip: 'Aller au contenu',
  mainNav: 'Principale',
  changeLog: 'Journal des changements',
  sponsored: 'Contenu sponsorisé',
  sponsoredLink: 'Lien sponsorisé',
  affiliatePitch: 'Vérifiez si votre assurance maladie vous couvre à l’étranger. Sinon, envisagez une assurance maladie de voyage.',
  notFoundTitle: 'Page introuvable',
  notFoundBody: 'Le lien est peut-être ancien, ou la page a été déplacée. Essayez l’un de ces liens :',
  disclaimerTitle: 'Ceci n’est pas un conseil juridique.',
  disclaimer:
    'Ce site résume les règles officielles pour que vous sachiez quoi demander. Ce n’est pas un conseil juridique, et la décision finale revient aux agents à la frontière. Confirmez auprès de votre DSO, de l’avocat en immigration de votre employeur ou de l’ambassade avant de voyager.',
  verified: 'Vérifié',
  notVerified: 'Non vérifié automatiquement',
  source: 'Source',
  sources: 'Sources',
  lastReviewed: 'Dernière vérification de toutes les règles',
  verdict: {
    eligible: 'Revalidation automatique probablement applicable',
    not_eligible: 'La revalidation automatique ne couvre pas ce voyage',
    check: 'À confirmer avant de voyager',
    not_needed: 'Vous n’avez pas besoin de la revalidation automatique',
    not_applicable: 'La revalidation automatique n’est pas l’outil adapté ici',
  },
  verdictShort: {
    eligible: 'Probablement oui',
    not_eligible: 'Non',
    check: 'À vérifier',
    not_needed: 'Inutile',
    not_applicable: 'Sans objet',
  },
  effect: { fail: 'Bloquant', check: 'À confirmer d’abord', ok: 'Validé', info: 'Note' },
  countryStatus: {
    unlocks: 'Le visa américain permet l’entrée',
    visa_free_anyway: 'Déjà sans visa pour les passeports chinois',
    not_unlocked: 'Exige son propre visa',
    unverified: 'Non vérifié, renseignez-vous auprès de l’ambassade',
  },
  footerNote: 'Construit uniquement à partir de sources primaires : le CFR, le Federal Register, cbp.gov, ice.gov, travel.state.gov et les sites officiels de chaque destination.',
  privacy: 'Confidentialité',
  openSource: 'Code source',
};

export default fr;
