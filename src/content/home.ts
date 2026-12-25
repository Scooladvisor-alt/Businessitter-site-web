import { frDeep } from "@/lib/typography";

/**
 * Contenus de la page d'accueil.
 * Convention : dans chaque titre, un segment entouré d'astérisques (*mot*)
 * est mis en valeur (italique à empattements, dégradé « aube ») ; chaque
 * entrée de `titleLines` est une ligne animée du titre d'ouverture.
 */

export type SceneKey = "phone" | "docs" | "comms" | "journey" | "ops" | "custom";
export type TaskIcon =
  | "phone"
  | "mail"
  | "file"
  | "copy"
  | "calendar"
  | "bell"
  | "voicemail"
  | "receipt"
  | "user"
  | "camera";
export type TaskStatus = "auto" | "review";

/**
 * Avatar visé (voir README, « Positionnement ») : le dirigeant d'une
 * entreprise du terrain, de l'artisan seul à la PME, qui intervient chez
 * ses clients et dont l'administratif déborde.
 */
export const hero = frDeep({
  titleLines: ["Entreprises du terrain,", "déléguez *l'administratif à l'IA*."],
  tasksLabel: "Ce que l'IA prend en charge",
  tasks: ["Appels", "Devis", "Plannings", "Communications", "Factures", "Relances"],
  secondary: "Voir des exemples concrets",
  reassurance: ["De l'artisan à la PME", "Audit gratuit et sans engagement"],
});

export const problem = frDeep({
  title: "Sur le terrain, tout roule.\n*Au bureau*, tout s'accumule.",
  transition: "Et si tout cela pouvait fonctionner *autrement* ?",
  resolved: "Le répétitif est pris en charge.",
  resolvedAccent: "Les décisions restent *les vôtres*.",
  legend: { auto: "Pris en charge", review: "À valider par vous" },
  summary:
    "Illustration : un appel manqué devient une demande qualifiée, les e-mails sont triés, les comptes rendus envoyés, les données synchronisées, les interventions planifiées et les relances envoyées. Les devis et les factures restent à valider par vous.",
  /** Le flot du quotidien (décor de la première partie). */
  noise: [
    { icon: "phone", label: "Appel manqué sur le chantier" },
    { icon: "mail", label: "23 e-mails non lus" },
    { icon: "file", label: "Demande de devis" },
    { icon: "bell", label: "Facture impayée à relancer" },
    { icon: "copy", label: "Ressaisie dans le tableur" },
    { icon: "calendar", label: "Intervention à replanifier" },
    { icon: "voicemail", label: "Nouveau message vocal" },
    { icon: "receipt", label: "Facture à envoyer" },
    { icon: "camera", label: "Photos de chantier à classer" },
    { icon: "file", label: "Compte rendu d'intervention" },
    { icon: "user", label: "Technicien à prévenir" },
    { icon: "calendar", label: "Planning à refaire" },
  ] as { icon: TaskIcon; label: string }[],
  /** Le flux simplifié : à gauche à traiter, à droite pris en charge ou à valider. */
  flow: [
    { icon: "phone", from: "Appel manqué", to: "Demande qualifiée", status: "auto" },
    { icon: "mail", from: "E-mails non lus", to: "Triés et priorisés", status: "auto" },
    { icon: "file", from: "Devis à préparer", to: "Devis à valider", status: "review" },
    { icon: "camera", from: "Compte rendu à rédiger", to: "Compte rendu envoyé", status: "auto" },
    { icon: "copy", from: "Ressaisie", to: "Données synchronisées", status: "auto" },
    { icon: "calendar", from: "Intervention à caler", to: "Créneau confirmé", status: "auto" },
    { icon: "bell", from: "Relance oubliée", to: "Relance envoyée", status: "auto" },
    { icon: "receipt", from: "Facture à envoyer", to: "Facture à valider", status: "review" },
  ] as { icon: TaskIcon; from: string; to: string; status: TaskStatus }[],
});

export const possibilities = frDeep({
  title: "Concrètement, *ça donne quoi* ?",
  caption: "Illustration",
  stepsLabel: "Comment ça se passe",
  useCases: [
    {
      key: "phone",
      tab: "Appels",
      title: "Vos appels, *pris même sur le chantier*.",
      steps: ["L'assistant décroche", "Il ajoute le rendez-vous à l'agenda", "Il confirme par SMS"],
    },
    {
      key: "docs",
      tab: "Devis",
      title: "Vos devis, *prêts* à valider.",
      steps: ["La demande est analysée", "Le devis est prérempli", "Vous validez, il part"],
    },
    {
      key: "comms",
      tab: "Communications",
      title: "Vos clients, toujours *tenus au courant*.",
      steps: ["Un client écrit", "L'assistant consulte le planning", "Il lui répond"],
    },
    {
      key: "journey",
      tab: "Suivi client",
      title: "Vos clients, suivis *sans oubli*.",
      steps: ["Rendez-vous confirmé", "Rappel la veille", "Devis relancé"],
    },
    {
      key: "ops",
      tab: "Logiciels",
      title: "Vos outils, *enfin* connectés.",
      steps: ["Une seule saisie", "Tout se synchronise", "Vos données restent à jour"],
    },
    {
      key: "custom",
      tab: "Sur mesure",
      title: "Un outil *pensé* pour votre métier.",
      steps: ["Conçu avec vos équipes", "Adapté à vos méthodes", "Relié à vos outils"],
    },
  ] as { key: SceneKey; tab: string; title: string; steps: string[] }[],
  prompt: {
    title: "Et vous, qu'aimeriez\u2011vous *automatiser* ?",
    label: "Décrivez la tâche que vous aimeriez automatiser",
    placeholder: "J'aimerais automatiser...",
    suggestionsLabel: "Exemples",
    suggestions: [
      "La prise de rendez-vous",
      "Les réponses aux demandes clients",
      "Les relances de devis",
      "Les comptes rendus d'intervention",
    ],
    submit: "Ajouter à ma demande d'audit",
    empty: "Décrivez d'abord une tâche, ou choisissez un exemple.",
    success: "C'est noté : votre besoin a été ajouté à votre demande d'audit.",
  },
  conclusion: "Votre métier est unique.\nVotre solution *aussi*.",
});

export const scenes = frDeep({
  phone: {
    caller: "Appel entrant",
    number: "06 •• •• •• 42",
    agent: "Assistant — en ligne",
    transcript: [
      { from: "client", text: "Bonjour, je voudrais un rendez-vous pour un entretien." },
      { from: "agent", text: "Bien sûr. Je vous propose mardi à 10 h ou jeudi à 14 h." },
      { from: "client", text: "Jeudi à 14 h, c'est parfait." },
      { from: "agent", text: "C'est noté. Vous recevrez une confirmation par SMS." },
    ],
    /** Les outils utilisés par l'assistant, une fois l'appel terminé. */
    actions: [
      {
        key: "agenda",
        tool: "Agenda de l'entreprise",
        detail: "Rendez-vous ajouté · Jeudi 14:00",
        status: "Ajouté",
      },
      {
        key: "sms",
        tool: "SMS au 06 •• •• •• 42",
        detail: "« Votre rendez-vous est confirmé jeudi à 14 h. »",
        status: "Envoyé",
      },
    ],
  },
  docs: {
    sourceTitle: "Informations collectées",
    fields: [
      { label: "Demande", value: "Reçue par e-mail" },
      { label: "Prestation", value: "Entretien annuel" },
      { label: "Quantité", value: "2 interventions" },
      { label: "Délai", value: "Sous 15 jours" },
    ],
    documentTitle: "Devis",
    documentRef: "Brouillon",
    lines: ["Entretien annuel", "Déplacement", "Fournitures"],
    total: "Total estimé",
    status: "Prêt pour validation",
    footnote: "Validation humaine avant tout envoi",
  },
  comms: {
    inboxTitle: "Messages reçus",
    messages: [
      {
        key: "sms",
        channel: "SMS",
        text: "Le technicien passe à quelle heure ?",
        status: "Répondu",
      },
      {
        key: "mail",
        channel: "E-mail",
        text: "Pouvez-vous m'envoyer le compte rendu ?",
        status: "Envoyé",
      },
      {
        key: "voice",
        channel: "Message vocal",
        text: "Demande de rappel pour un devis",
        status: "Transmis",
      },
    ],
    threadTitle: "SMS · 06 •• •• •• 17",
    question: "Bonjour, le technicien passe à quelle heure ?",
    tool: "Planning consulté",
    answer: "Bonjour, votre technicien arrive vers 14 h 30.",
    sent: "Envoyé",
  },
  ops: {
    hub: "Vos automatisations",
    apps: ["CRM", "Agenda", "Facturation", "Tableur", "Messagerie"],
    log: ["Nouveau client ajouté au CRM", "Rendez-vous synchronisé", "Facture créée et archivée"],
  },
  journey: {
    steps: [
      { title: "Demande reçue", message: "Merci, nous revenons vers vous rapidement." },
      { title: "Confirmation", message: "Votre rendez-vous est confirmé pour jeudi à 14 h." },
      { title: "Rappel la veille", message: "Rappel : rendez-vous demain à 14 h." },
      { title: "Suivi", message: "Comment s'est déroulée l'intervention ?" },
      { title: "Relance", message: "Votre devis est toujours disponible." },
    ],
  },
  custom: {
    appName: "Votre outil",
    nav: ["Planning", "Clients", "Interventions", "Documents"],
    cards: ["Planning du jour", "Suivi clients", "Interventions"],
    label: "Conçu pour votre métier",
  },
});

export const approach = frDeep({
  title: "Nous commençons par *vous*.",
  steps: [
    { title: "Comprendre", text: "Un audit gratuit de votre activité." },
    { title: "Identifier", text: "Les tâches à simplifier." },
    { title: "Recommander", text: "Un rapport clair, une proposition." },
    { title: "Construire", text: "Intégration et accompagnement." },
  ],
  conclusion: "Vous gardez la main,\n*à chaque étape*.",
});

export const transformation = frDeep({
  title: "Moins d'administratif.\n*Plus de terrain.*",
  days: ["Lun", "Mar", "Mer", "Jeu", "Ven"],
  labels: {
    mail: "E-mails",
    input: "Saisie",
    followup: "Relances",
    quote: "Devis",
    schedule: "Agenda",
    clients: "Clients",
    field: "Terrain",
    projects: "Projets",
    team: "Équipe",
  },
  legend: {
    repetitive: "Tâches répétitives",
    automated: "Prises en charge",
    valuable: "Temps pour l'essentiel",
  },
  description:
    "Illustration : au fil du défilement, le temps consacré aux tâches répétitives se réduit au profit du temps consacré aux clients, au terrain et aux projets.",
});

export const realisation = frDeep({
  title: "Notre logiciel, déjà adopté par des *ramoneurs* en France.",
  name: "SuperCalendar",
  link: "Découvrir SuperCalendar",
});

export const about = frDeep({
  /** Première partie : le nom. */
  name: {
    title: "Businessitter, *qui veille* sur votre business.",
    pairs: [
      { word: "Baby-sitter", text: "garde vos enfants." },
      { word: "Dog-sitter", text: "s'occupe de votre chien." },
      { word: "Business*sitter*", text: "garde votre business à votre place." },
    ],
  },
  /** Seconde partie : le fondateur. */
  founder: {
    title: "Qui est *derrière* Businessitter ?",
    paragraphs: [
      "Je suis Antonin Silandre, fondateur de Businessitter et créateur de SuperCalendar. Spécialisé en intelligence artificielle et en automatisation, j'accompagne au quotidien des artisans et des dirigeants de petites entreprises. Mon rôle consiste à identifier précisément ce qui freine leur activité, puis à y répondre par des solutions adaptées à leur réalité.",
      "La satisfaction de mes clients est ma priorité. Elle repose sur un principe simple : chaque solution doit être rentable. Je ne propose que des projets conçus pour rapporter deux à trois fois leur coût, afin d'apporter une réelle valeur ajoutée à votre entreprise.",
    ],
    signature: "Antonin Silandre",
    role: "Fondateur de Businessitter",
    /** Photo (dans /public). Tant que le fichier est absent, un monogramme s'affiche. */
    photo: "/brand/antonin-silandre.jpg",
    photoAlt: "Portrait d'Antonin Silandre, fondateur de Businessitter",
  },
});

export const trust = frDeep({
  title: "Vos données, *sous bonne garde*.",
  vault: {
    title: "Vos données",
    items: ["Fichier clients", "Devis", "Factures", "Plannings", "Échanges"],
    allowed: "Vous et votre équipe",
    allowedStatus: "Accès autorisé",
    blocked: "Toute autre personne",
    blockedStatus: "Accès refusé",
  },
  description:
    "Illustration : vos données (fichier clients, devis, factures, plannings, échanges) sont accessibles à vous et aux personnes que vous autorisez ; l'accès est refusé à toute autre personne.",
  items: [
    {
      key: "confidentialite",
      title: "Confidentialité",
      text: "Accès réservés aux personnes et aux outils que vous autorisez.",
    },
    {
      key: "rgpd",
      title: "Démarche RGPD",
      text: "Traitements et protections définis avec vous, projet par projet.",
    },
    {
      key: "controle",
      title: "Contrôle humain",
      text: "Devis, factures, réponses sensibles : rien ne part sans votre accord.",
    },
    {
      key: "fiabilite",
      title: "Fiabilité",
      text: "Chaque automatisation est testée avant sa mise en service, puis suivie.",
    },
  ],
});

/** Les objections les plus fréquentes, juste avant la demande d'audit. */
export const faq = frDeep({
  title: "Vos questions, *sans détour*.",
  items: [
    {
      question: "Je ne suis pas à l'aise avec l'informatique. Est-ce un problème ?",
      answer:
        "Non. Nous partons de votre activité, pas de la technologie. Les solutions sont pensées pour être simples à utiliser au quotidien, et nous vous accompagnons à leur prise en main.",
    },
    {
      question: "Faut-il changer de logiciel ?",
      answer:
        "Pas nécessairement. Lorsque c'est possible, nous connectons l'IA à vos outils actuels : agenda, messagerie, logiciel de devis et de facturation, ERP ou CRM.",
    },
    {
      question: "Combien cela coûte-t-il ?",
      answer:
        "L'audit est gratuit. Si un projet est pertinent, vous recevez une proposition chiffrée avant tout engagement. Nous ne proposons que des projets conçus pour rapporter deux à trois fois leur coût.",
    },
    {
      question: "Et si l'IA se trompe ?",
      answer:
        "Les décisions importantes restent les vôtres : devis, factures et réponses sensibles sont soumis à votre validation avant tout envoi.",
    },
    {
      question: "Mon entreprise est-elle trop petite ?",
      answer:
        "Non. La démarche s'adapte à votre taille, à vos équipes et à vos outils : de l'artisan seul qui veut libérer ses soirées à la PME qui coordonne plusieurs équipes sur le terrain.",
    },
    {
      question: "Que se passe-t-il après ma demande ?",
      answer:
        "Nous vous recontactons pour convenir d'un premier échange sur votre activité. Vous recevez ensuite un rapport d'audit clair et, si elle est pertinente, une proposition. Vous restez libre de ne pas donner suite.",
    },
  ],
});

export const vision = frDeep({
  title: "Et si l'administratif ne freinait plus *votre croissance* ?",
});

export const audit = frDeep({
  title: "Demandez votre audit *gratuit*.",
  assurances: [
    "Audit et rapport gratuits",
    "Sans engagement",
    "Un projet seulement s'il est rentable",
  ],
  /** Le déroulé, fidèle à la démarche décrite sur la page « Notre approche ». */
  stepsTitle: "Comment ça se passe",
  steps: [
    { title: "Vous envoyez votre demande", text: "Six champs, rien de plus." },
    {
      title: "Nous échangeons sur votre activité",
      text: "Vos journées, vos outils, les tâches qui vous pèsent.",
    },
    {
      title: "Vous recevez votre rapport d'audit",
      text: "Clair et gratuit, avec une proposition chiffrée si elle est pertinente.",
    },
  ],
  founder: {
    label: "Votre interlocuteur",
    name: "Antonin Silandre",
    role: "Fondateur de Businessitter, créateur de SuperCalendar",
    quote: "C'est moi qui lis votre demande et qui réalise votre audit.",
    call: "Appeler",
    write: "Écrire",
    more: "En savoir plus",
  },
});

/**
 * Calculateur : le coût de l'administratif, calculé uniquement à partir des
 * chiffres du visiteur (aucun gain n'est promis).
 */
export const calculator = frDeep({
  title: "Combien vous coûte *l'administratif* ?",
  hours: { label: "Heures d'administratif par semaine", min: 1, max: 40, step: 1, initial: 8 },
  rate: { label: "Valeur d'une heure de votre temps", min: 20, max: 150, step: 5, initial: 50 },
  weeks: 47,
  hoursResult: "heures d'administratif par an",
  valueResult: "de votre temps par an",
  note: "Calcul sur 47 semaines travaillées, à partir de vos propres chiffres. L'audit gratuit identifie la part qui peut être automatisée.",
  cta: "Voir ce qui peut être automatisé",
});
