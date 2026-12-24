import { frDeep } from "@/lib/typography";

/**
 * Pages par métier : une page d'arrivée par cible (référencement naturel et
 * publicité). Aucun résultat client ni chiffre n'y est revendiqué : seulement
 * des irritants du quotidien et des exemples concrets de ce que l'IA prend en
 * charge. `sector` doit correspondre à une valeur de SECTORS (src/lib/audit.ts) :
 * il est transmis avec la demande d'audit sans être demandé au visiteur.
 */

export type UseCaseIcon =
  | "phone"
  | "file"
  | "bell"
  | "camera"
  | "repeat"
  | "route"
  | "certificate"
  | "calendar"
  | "clipboard"
  | "message"
  | "users"
  | "folder"
  | "pen";

export type Metier = {
  slug: string;
  name: string;
  trades: string;
  sector: string;
  meta: { title: string; description: string };
  title: string;
  pains: string[];
  useCases: { icon: UseCaseIcon; title: string; steps: string[] }[];
  faq: { question: string; answer: string }[];
};

export const metiersPage = frDeep({
  meta: {
    title: "L'IA par métier : artisans, ramonage, maintenance, géomètres",
    description:
      "Artisans du bâtiment, ramoneurs, entreprises de maintenance et de dépannage, géomètres-experts : ce que l'IA peut prendre en charge dans votre métier. Audit gratuit.",
  },
  title: "Votre métier, *votre solution*.",
  cardCta: "Voir les solutions",
  painsTitle: "Votre quotidien, *on le connaît*.",
  useCasesTitle: "Ce que l'IA prend *en charge*.",
  faqTitle: "Vos questions, *sans détour*.",
  heroSecondary: "Voir les exemples",
  otherTitle: "Votre métier n'est pas dans la liste ? *Parlons-en.*",
  breadcrumb: "Métiers",
});

export const metiers = frDeep([
  {
    slug: "artisans-batiment",
    name: "Artisans du bâtiment",
    trades: "Plombiers, électriciens, chauffagistes, menuisiers, couvreurs, peintres",
    sector: "Artisanat et bâtiment",
    meta: {
      title: "IA pour les artisans du bâtiment : appels, devis, relances",
      description:
        "Plombiers, électriciens, chauffagistes : l'IA prend vos appels pendant les chantiers, prépare vos devis et relance vos factures. Audit gratuit et sans engagement.",
    },
    title: "Artisans du bâtiment, *restez sur le chantier*.",
    pains: [
      "Le téléphone sonne en plein chantier",
      "Les devis se font le soir",
      "Les relances de devis passent à la trappe",
      "Les factures et les acomptes à suivre",
      "Les photos de chantier à trier",
      "Le planning qui change chaque jour",
    ],
    useCases: [
      {
        icon: "phone",
        title: "Vos appels pris, même sur le chantier",
        steps: [
          "L'assistant décroche",
          "Il note le besoin et l'adresse",
          "Il confirme le rendez-vous par SMS",
        ],
      },
      {
        icon: "file",
        title: "Vos devis préparés",
        steps: [
          "La demande est analysée",
          "Le devis est prérempli avec vos tarifs",
          "Vous validez, il part",
        ],
      },
      {
        icon: "bell",
        title: "Vos relances envoyées",
        steps: [
          "Devis sans réponse : relance courtoise",
          "Facture échue : rappel automatique",
          "Vous êtes alerté si besoin",
        ],
      },
      {
        icon: "camera",
        title: "Vos chantiers documentés",
        steps: [
          "Photos et notes vocales sur place",
          "Compte rendu mis en forme",
          "Envoyé au client",
        ],
      },
    ],
    faq: [
      {
        question: "Je travaille seul. Est-ce adapté ?",
        answer:
          "Oui. C'est même là que l'IA aide le plus : elle prend le relais quand vous êtes sur un chantier. L'audit gratuit permet de voir ce qui vaut vraiment la peine d'être automatisé chez vous.",
      },
      {
        question: "Est-ce compatible avec mon logiciel de devis ?",
        answer:
          "Souvent, oui. Nous connectons l'IA à vos outils lorsque leurs possibilités techniques le permettent ; sinon, nous vous proposons une solution simple et adaptée.",
      },
      {
        question: "Les devis partent-ils sans mon accord ?",
        answer:
          "Non. Les devis et les factures sont préparés, puis soumis à votre validation avant tout envoi.",
      },
    ],
  },
  {
    slug: "ramonage",
    name: "Ramonage",
    trades: "Ramoneurs, fumistes, entretien de conduits et d'appareils de chauffage",
    sector: "Entretien, dépannage et services à domicile",
    meta: {
      title: "IA et logiciel pour ramoneurs : rappels, tournées, certificats",
      description:
        "Ramoneurs : rappels annuels automatiques, tournées organisées, certificats envoyés et appels pris pendant vos interventions. Créateurs de SuperCalendar. Audit gratuit.",
    },
    title: "Ramoneurs, vos tournées *sans la paperasse*.",
    pains: [
      "La saison se concentre sur quelques mois",
      "Les appels arrivent en pleine tournée",
      "Les rappels annuels à envoyer",
      "Les certificats à remettre",
      "Les tournées à organiser",
      "Les rendez-vous à confirmer",
    ],
    useCases: [
      {
        icon: "repeat",
        title: "Vos clients rappelés chaque année",
        steps: [
          "La date anniversaire approche",
          "Un SMS ou un e-mail part",
          "Le client réserve son créneau",
        ],
      },
      {
        icon: "route",
        title: "Vos tournées préparées",
        steps: [
          "Les rendez-vous sont regroupés par secteur",
          "La tournée est préparée",
          "Chaque client est prévenu la veille",
        ],
      },
      {
        icon: "certificate",
        title: "Vos certificats envoyés",
        steps: ["L'intervention est terminée", "Le certificat est préparé", "Le client le reçoit"],
      },
      {
        icon: "phone",
        title: "Vos appels pris en tournée",
        steps: ["L'assistant décroche", "Il propose un créneau", "Il confirme par SMS"],
      },
    ],
    faq: [
      {
        question: "SuperCalendar, qu'est-ce que c'est ?",
        answer:
          "C'est le logiciel que nous avons conçu pour les ramoneurs. Il est déjà adopté par des professionnels du ramonage en France.",
      },
      {
        question: "Peut-on relancer les clients automatiquement chaque année ?",
        answer:
          "Oui, c'est l'un des usages les plus simples : un rappel par SMS ou par e-mail à la date anniversaire, avec un moyen direct de prendre rendez-vous.",
      },
      {
        question: "Le certificat de ramonage peut-il être envoyé automatiquement ?",
        answer:
          "Il peut être préparé à partir des informations de l'intervention, puis envoyé au client. Vous gardez la main sur sa validation.",
      },
    ],
  },
  {
    slug: "maintenance-depannage",
    name: "Maintenance et dépannage",
    trades: "Maintenance multitechnique, chauffage et climatisation, dépannage, entretien",
    sector: "Maintenance et services techniques",
    meta: {
      title: "IA pour la maintenance et le dépannage : planning, comptes rendus",
      description:
        "Entreprises de maintenance et de dépannage : plannings des techniciens, comptes rendus d'intervention, contrats d'entretien et clients informés. Audit gratuit.",
    },
    title: "Maintenance et dépannage, *libérez vos techniciens*.",
    pains: [
      "Le planning des techniciens à refaire",
      "Les bons d'intervention à ressaisir",
      "Les comptes rendus écrits le soir",
      "Les contrats d'entretien à renouveler",
      "Les clients qui appellent pour savoir quand",
      "Les données éparpillées entre plusieurs outils",
    ],
    useCases: [
      {
        icon: "calendar",
        title: "Vos plannings tenus à jour",
        steps: [
          "Une demande arrive",
          "Un créneau est proposé selon les disponibilités",
          "Technicien et client sont prévenus",
        ],
      },
      {
        icon: "clipboard",
        title: "Vos comptes rendus dictés",
        steps: [
          "Le technicien dicte un vocal",
          "Le compte rendu est rédigé",
          "Le client le reçoit",
        ],
      },
      {
        icon: "repeat",
        title: "Vos contrats suivis",
        steps: ["L'échéance approche", "Le client est relancé", "Le renouvellement est préparé"],
      },
      {
        icon: "message",
        title: "Vos clients informés",
        steps: [
          "Un client demande l'heure de passage",
          "L'assistant consulte le planning",
          "Il lui répond",
        ],
      },
    ],
    faq: [
      {
        question: "Nous avons déjà une GMAO. Faut-il la changer ?",
        answer:
          "Pas nécessairement. L'objectif est de connecter l'IA à vos outils existants lorsque c'est possible, pas de tout remplacer.",
      },
      {
        question: "Peut-on gérer plusieurs équipes et plusieurs agences ?",
        answer:
          "Oui. Les solutions sont conçues selon votre organisation : équipes, zones, agences et niveaux de validation.",
      },
      {
        question: "Les comptes rendus sont-ils fiables ?",
        answer:
          "Le compte rendu est rédigé à partir des notes du technicien, qui peut le relire avant l'envoi. C'est vous qui fixez les règles.",
      },
    ],
  },
  {
    slug: "geometres-experts",
    name: "Géomètres-experts",
    trades: "Cabinets de géomètres-experts et de topographie",
    sector: "Géomètre-expert et topographie",
    meta: {
      title: "IA pour les géomètres-experts : devis, rendez-vous, dossiers",
      description:
        "Géomètres-experts : demandes de devis qualifiées, rendez-vous de bornage coordonnés, suivi des dossiers et courriers préparés. Audit gratuit et sans engagement.",
    },
    title: "Géomètres-experts, *moins de dossiers*, plus de terrain.",
    pains: [
      "Les demandes de devis à chiffrer",
      "Les rendez-vous de bornage à coordonner",
      "Les dossiers à suivre et à relancer",
      "Les courriers et comptes rendus à rédiger",
      "Les appels pendant les levés",
      "Les pièces manquantes à réclamer",
    ],
    useCases: [
      {
        icon: "file",
        title: "Vos demandes qualifiées",
        steps: [
          "La demande arrive",
          "Les informations utiles sont extraites",
          "Un devis est préparé pour validation",
        ],
      },
      {
        icon: "users",
        title: "Vos rendez-vous coordonnés",
        steps: [
          "Les parties sont contactées",
          "Un créneau commun est proposé",
          "Chacun reçoit sa confirmation",
        ],
      },
      {
        icon: "folder",
        title: "Vos dossiers suivis",
        steps: [
          "Une étape est franchie",
          "Le client est informé",
          "Les pièces manquantes sont réclamées",
        ],
      },
      {
        icon: "pen",
        title: "Vos courriers préparés",
        steps: ["Vos notes de terrain", "Un brouillon est rédigé", "Vous relisez et signez"],
      },
    ],
    faq: [
      {
        question: "Est-ce adapté à un cabinet de géomètre-expert ?",
        answer:
          "Oui. Demandes de devis, rendez-vous de bornage, suivi des dossiers et courriers sont des tâches répétitives que l'IA peut alléger, en laissant l'expertise et la signature au géomètre.",
      },
      {
        question: "Et la confidentialité des dossiers ?",
        answer:
          "Les accès et les mesures de protection sont définis avec vous, selon la nature des données traitées.",
      },
      {
        question: "Les courriers partent-ils automatiquement ?",
        answer:
          "Seulement si vous le décidez. Les documents sensibles sont préparés, puis soumis à votre validation.",
      },
    ],
  },
] as Metier[]);

export type MetierContent = (typeof metiers)[number];

export function getMetier(slug: string): MetierContent | undefined {
  return metiers.find((metier) => metier.slug === slug);
}
