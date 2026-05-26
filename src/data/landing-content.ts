export type NavItem = {
  href: string;
  label: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
};

export type FeatureCard = {
  title: string;
  text: string;
  icon: string;
};

export type Program = {
  slug: string;
  label: string;
  title: string;
  shortTitle: string;
  description: string;
  meta: string[];
  tracks: string[];
  objective: string;
  image: ImageAsset;
  ctaPrimary: string;
  ctaSecondary: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ContactChannel = {
  label: string;
  value: string;
  detail: string;
  href?: string;
  actionLabel?: string;
};

export type RequestCard = {
  title: string;
  text: string;
  href: string;
  actionLabel: string;
};

const academyEmail = "novaleaacademy@gmail.com";
const academyPhone = "0904269375";

const buildGmailCompose = (subject: string, body: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    academyEmail,
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const siteName = "Novalea Academy";
export const siteTagline = "Learn. Innovate. Lead.";
export const logoSrc = "/novalea-logo-cropped.png";

export const media = {
  hero: {
    src: "/images/novalea/hero-classroom.png",
    alt: "Apprenants congolais en atelier pratique chez Novalea Academy",
  },
  language: {
    src: "/images/novalea/language-school.png",
    alt: "Jeunes apprenants africains en classe de langues",
  },
  tech: {
    src: "/images/novalea/tech-school.png",
    alt: "Atelier tech avec apprenants congolais sur ordinateur",
  },
  entrepreneurship: {
    src: "/images/novalea/entrepreneurship-school.png",
    alt: "Jeunes entrepreneurs congolais en séance de pitch",
  },
  mentorship: {
    src: "/images/novalea/mentorship.png",
    alt: "Séance de mentorat individuelle dans un bureau moderne",
  },
  admissions: {
    src: "/images/novalea/admissions-contact.png",
    alt: "Accueil admissions de Novalea Academy",
  },
  teachingTeam: {
    src: "/images/novalea/teaching-team.png",
    alt: "Équipe pédagogique congolaise de Novalea Academy",
  },
} satisfies Record<string, ImageAsset>;

export const gmailGeneralHref = buildGmailCompose(
  "Demande d'information - Novalea Academy",
  "Bonjour l'équipe Novalea Academy,\n\nJe vous contacte pour obtenir plus d'informations au sujet de vos programmes.\n\nMon besoin concerne :\n- \n\nMerci.",
);

export const navItems: NavItem[] = [
  { href: "/", label: "Accueil" },
  { href: "/#approche", label: "Approche" },
  { href: "/formations", label: "Formations" },
  { href: "/mentorat", label: "Mentorat" },
  { href: "/contact", label: "Contact" },
  { href: "/#faq", label: "FAQ" },
];

export const heroMetrics = [
  { value: "98%", label: "Taux de satisfaction des apprenants" },
  { value: "3", label: "Pôles d'excellence" },
  { value: "15+", label: "Mentors et experts dédiés" },
  { value: "100%", label: "Parcours orientés pratique" },
];

export const approachCards: FeatureCard[] = [
  {
    icon: "01",
    title: "Centré sur l'action",
    text: "Dès les premières semaines, les apprenants produisent, présentent, corrigent et progressent sur des cas concrets.",
  },
  {
    icon: "02",
    title: "Ancré dans le réel",
    text: "Nos scénarios pédagogiques s'inspirent des usages professionnels, des projets terrain et des réalités locales.",
  },
  {
    icon: "03",
    title: "Mesurable et mémorable",
    text: "Le feedback, la répétition active et les livrables réguliers renforcent la confiance, la rétention et l'autonomie.",
  },
];

export const sciencePoints = [
  "Neurosciences appliquées pour mieux mémoriser et consolider.",
  "Métacognition pour apprendre à apprendre avec méthode.",
  "Reverse mentoring pour nourrir l'intelligence collective.",
  "Suivi digital intégré pour piloter la progression en continu.",
];

export const programs: Program[] = [
  {
    slug: "language-school",
    label: "Pôle 1",
    title: "Novalea Language School",
    shortTitle: "Language School",
    description:
      "Une école des langues tournée vers l'aisance, l'immersion, la prise de parole et les usages académiques ou professionnels.",
    meta: ["Cycles de 3 à 6 mois", "Présentiel et hybride", "Niveaux A1 à C1"],
    tracks: [
      "English Fluency",
      "French Mastery",
      "Spanish Essentials",
      "Chinese Basics",
      "Japanese Discovery",
    ],
    objective:
      "Permettre à chaque apprenant de communiquer avec assurance, nuance et naturel dans les contextes qui comptent vraiment.",
    image: media.language,
    ctaPrimary: "Découvrir le programme",
    ctaSecondary: "Évaluer mon niveau",
  },
  {
    slug: "tech-school",
    label: "Pôle 2",
    title: "Novalea Tech School",
    shortTitle: "Tech School",
    description:
      "Des parcours concrets pour gagner en autonomie numérique, maîtriser les outils actuels et construire des solutions utiles.",
    meta: [
      "Bootcamps de 12 semaines",
      "100 % projet pratique",
      "Mentorat technique",
    ],
    tracks: [
      "Compétences digitales",
      "Bureautique avancée",
      "Data & reporting",
      "Création web",
      "IA & automatisation",
    ],
    objective:
      "Former des profils capables d'utiliser le numérique comme levier de productivité, d'analyse et d'innovation.",
    image: media.tech,
    ctaPrimary: "Explorer le programme",
    ctaSecondary: "Parler à un conseiller",
  },
  {
    slug: "entrepreneurship-school",
    label: "Pôle 3",
    title: "Novalea Entrepreneurship School",
    shortTitle: "Entrepreneurship School",
    description:
      "Un espace d'entraînement à la vision, au leadership et à l'exécution pour structurer des projets ambitieux et durables.",
    meta: [
      "Programme de 6 mois",
      "Incubation intégrée",
      "Coaching leadership",
    ],
    tracks: [
      "Vision & stratégie",
      "Leadership personnel",
      "Management d'équipe",
      "Cadres de mentorat",
      "Pilotage de projet",
    ],
    objective:
      "Accompagner les porteurs d'initiative dans la transformation d'une idée en projet crédible, pilotable et utile.",
    image: media.entrepreneurship,
    ctaPrimary: "Postuler au programme",
    ctaSecondary: "Recevoir la brochure",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Grâce au pôle Tech, j'ai automatisé des tâches administratives en quelques semaines et gagné un temps précieux.",
    name: "Camille Kalenga",
    role: "Alumni Tech School 2026",
  },
  {
    quote:
      "J'étais bloqué à l'oral. L'approche immersive de Novalea m'a donné des automatismes, de la confiance et un vrai niveau.",
    name: "Thomas Mukendi",
    role: "Alumni Language School 2026",
  },
  {
    quote:
      "Le mentorat a transformé mon projet. J'ai clarifié mon offre, structuré ma vision et mieux piloté mon équipe.",
    name: "Léa Kasongo",
    role: "Alumni Entrepreneurship 2026",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Comment se déroule l'inscription ?",
    answer:
      "Vous complétez une demande, puis un conseiller planifie un entretien d'orientation afin de confirmer le parcours le plus adapté.",
  },
  {
    question: "Les formations sont-elles finançables ?",
    answer:
      "Selon le programme et votre situation, plusieurs mécanismes de paiement ou de partenariat peuvent être étudiés avec l'équipe.",
  },
  {
    question: "Puis-je suivre les cours à distance ?",
    answer:
      "Une partie des parcours est proposée en mode hybride avec sessions en direct, ateliers pratiques et suivi en ligne.",
  },
  {
    question: "Comment rejoindre le programme de mentorat ?",
    answer:
      "Le mentorat est accessible sur candidature ou recommandation, après un entretien de positionnement et de définition d'objectifs.",
  },
];

export const contactChannels: ContactChannel[] = [
  {
    label: "Téléphone",
    value: academyPhone,
    detail:
      "Appelez-nous pour être orienté rapidement vers le bon parcours ou le bon interlocuteur.",
    href: `tel:${academyPhone}`,
    actionLabel: "Appeler maintenant",
  },
  {
    label: "Email principal",
    value: academyEmail,
    detail:
      "Pour les admissions, les partenariats et toute demande d'information générale.",
    href: gmailGeneralHref,
    actionLabel: "Ouvrir dans Gmail",
  },
  {
    label: "Campus",
    value: "Lubumbashi, RDC",
    detail:
      "Un environnement pensé pour apprendre, collaborer et pratiquer dans un cadre ambitieux et accueillant.",
  },
];

export const contactRequestCards: RequestCard[] = [
  {
    title: "Candidature à une formation",
    text:
      "Idéal si vous souhaitez rejoindre l'un de nos pôles ou demander une orientation avant inscription.",
    href: buildGmailCompose(
      "Demande d'admission - Novalea Academy",
      "Bonjour l'équipe Novalea Academy,\n\nJe souhaite obtenir des informations pour intégrer une formation.\n\nProgramme visé :\nNiveau actuel :\nDisponibilité :\n\nMerci.",
    ),
    actionLabel: "Contacter les admissions",
  },
  {
    title: "Demande de mentorat",
    text:
      "Pour un accompagnement individuel, une reconversion, une orientation ou un appui sur un projet.",
    href: buildGmailCompose(
      "Demande de mentorat - Novalea Academy",
      "Bonjour l'équipe Novalea Academy,\n\nJe souhaite être accompagné(e) dans le cadre du programme de mentorat.\n\nMon objectif principal :\nMon profil :\nMon urgence :\n\nMerci.",
    ),
    actionLabel: "Demander un mentorat",
  },
  {
    title: "Partenariat ou collaboration",
    text:
      "Pour les entreprises, structures éducatives, incubateurs ou initiatives locales souhaitant collaborer avec Novalea.",
    href: buildGmailCompose(
      "Proposition de partenariat - Novalea Academy",
      "Bonjour l'équipe Novalea Academy,\n\nJe vous contacte pour évoquer une opportunité de partenariat.\n\nNom de la structure :\nType de collaboration envisagé :\nObjectif :\n\nMerci.",
    ),
    actionLabel: "Proposer un partenariat",
  },
];
