import type { InfoCopy } from '../../pages/info';

const fr: InfoCopy = {
  changes: {
    title: 'Journal des changements de règles',
    description: 'Changements de règles officielles qui touchent la revalidation automatique et les voyages sans visa avec un visa américain, chacun avec sa source.',
    h1: 'Journal des changements de règles',
    lede: 'Seuls figurent les changements constatés dans une source officielle. Suivez-les par RSS : ',
    seeCountry: 'Source et conditions complètes : ',
  },
  scenarios: {
    title: 'Situations courantes de voyage avec un visa expiré',
    description: 'Voyages en F-1, J-1, H-1B, H-4 et OPT avec un visa expiré vers le Mexique, le Canada, les Bahamas et d’autres destinations, chacun analysé d’après les règles officielles.',
    h1: 'Situations courantes',
    lede: 'Chaque page utilise le même moteur de règles que le vérificateur, sur un cas de notre suite de tests.',
  },
  about: {
    title: 'À propos et méthode de vérification',
    description: 'Des sources primaires uniquement, une date de vérification sur chaque règle et chaque ligne, et « non vérifié » dès que les sources officielles se contredisent.',
    h1: 'À propos de ce site',
    intro: 'Je m’appelle Wendy, je suis ingénieure chinoise et je travaille aux États-Unis. J’ai moi-même connu le F-1, l’OPT, le H-1B et un entretien de visa. Des amis me demandaient sans cesse s’ils pouvaient aller au Mexique ou dans les Caraïbes avec un visa expiré. Les pages des universités le disent chacune un peu différemment, et les messages de forum deviennent vite périmés. J’ai donc construit ce vérificateur.',
    verifyTitle: 'Comment nous vérifions',
    verify: [
      'Des sources primaires uniquement : l’eCFR, le Federal Register, cbp.gov, ice.gov, travel.state.gov, ainsi que le gouvernement, l’ambassade de chaque destination ou le ministère chinois des Affaires étrangères. Ni blogs, ni médias, ni agences.',
      'Chaque règle et chaque ligne de pays indique la date à laquelle nous avons réellement ouvert et lu la source.',
      'Lorsque les sources officielles se contredisent, qu’une page n’a pas pu être lue ou que le texte est muet, nous écrivons « non vérifié, renseignez-vous auprès de l’ambassade » plutôt que de deviner.',
      'Le moteur de règles compte plus de 40 cas de test, chacun avec sa base légale. Les pages de situations sont générées à partir de ces mêmes cas.',
    ],
    notTitle: 'Ce que ce n’est pas',
    not: 'Ce site ne fournit pas de conseil juridique et ne peut pas garantir l’admission. Ce sont les agents de la CBP qui décident à la frontière. Confirmez auprès de votre DSO, de l’avocat en immigration de votre employeur ou de l’ambassade avant de voyager.',
    /** Text before and after the GitHub link. */
    mistake: ['Vous avez trouvé une erreur ? Ouvrez un ticket sur ', ' en indiquant la source officielle.'] as [string, string],
    coffee: 'Ce site vous a été utile ? Offrez-moi un café',
  },
  privacy: {
    title: 'Confidentialité',
    description: 'Vos réponses sont calculées dans votre navigateur et ne sont jamais envoyées.',
    h1: 'Confidentialité',
    body: [
      'Le vérificateur fonctionne entièrement dans votre navigateur. Votre nationalité, votre statut et les détails de votre voyage ne sont jamais envoyés à un serveur. Il n’y a ni compte ni base de données.',
      'Le lien de partage conserve vos réponses après le # dans l’URL. Les navigateurs n’envoient pas cette partie aux serveurs, mais toute personne à qui vous transmettez le lien peut lire les réponses.',
      'Le site est hébergé sur Cloudflare Pages, qui conserve des journaux d’accès de base comme tout hébergeur. Si l’analyse d’audience est activée, il s’agit de Plausible, sans cookies, qui enregistre quelques événements anonymes : le type de verdict affiché, un lien de résultat copié ou ouvert, et un clic sur un lien de suivi ou sponsorisé. Vos réponses ne sont pas enregistrées. Si des publicités sont ajoutées, cette page le précisera.',
    ],
  },
};

export default fr;
