import type { Metadata } from "next";

import { ContentPage } from "@/components/content/content-page";
import { contactRequestCards } from "@/data/landing-content";

export const metadata: Metadata = {
  title: "Mentorat",
  description:
    "Un accompagnement personnalisé pour progresser, clarifier un projet et gagner en confiance.",
};

const mentoringCards = [
  {
    title: "Orientation & clarté",
    text:
      "Pour les jeunes et étudiants qui veulent mieux choisir leur trajectoire et avancer avec plus de cohérence.",
    href: contactRequestCards[1].href,
    actionLabel: "Parler à un mentor",
  },
  {
    title: "Reconversion & montée en puissance",
    text:
      "Pour les professionnels qui souhaitent repositionner leur profil, retrouver de l'élan et structurer une nouvelle étape.",
    href: contactRequestCards[1].href,
    actionLabel: "Demander un accompagnement",
  },
  {
    title: "Projet & leadership",
    text:
      "Pour les porteurs d'initiative qui ont besoin d'un regard expérimenté pour mieux décider, prioriser et exécuter.",
    href: contactRequestCards[2].href,
    actionLabel: "Échanger sur mon projet",
  },
];

export default function MentoratPage() {
  return (
    <ContentPage
      eyebrow="Mentorat"
      title="Un accompagnement humain, exigeant et orienté transformation"
      description="Le mentorat Novalea Academy complète la formation en apportant du recul, de la structure et un vrai soutien dans les moments décisifs."
      image="https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80"
      overlayTitle="Des échanges utiles"
      overlayText="Objectifs clairs, séances ciblées et suivi concret pour transformer les intentions en avancées réelles."
      primaryCta={{ href: "/contact", label: "Demander un entretien" }}
      secondaryCta={{ href: "/formations", label: "Voir les formations" }}
      sectionTitle="À qui s'adresse ce mentorat ?"
      sectionLead="Le programme s'adapte à des profils différents, mais avec la même ambition : aider chacun à prendre de meilleures décisions et à passer à l'action."
      cards={mentoringCards}
      closingTitle="Vous avez besoin d'un cadre pour avancer ?"
      closingText="Le mentorat Novalea peut devenir ce point d'appui stratégique, rassurant et exigeant qui accélère vos progrès."
    />
  );
}
