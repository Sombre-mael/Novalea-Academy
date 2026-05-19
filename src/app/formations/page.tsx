import type { Metadata } from "next";

import { ContentPage } from "@/components/content/content-page";
import { programs } from "@/data/landing-content";

export const metadata: Metadata = {
  title: "Formations",
  description:
    "Découvrez les pôles de formation de Novalea Academy en langues, numérique et entrepreneuriat.",
};

export default function FormationsPage() {
  return (
    <ContentPage
      eyebrow="Formations"
      title="Des parcours conçus pour créer de vraies capacités"
      description="Chaque parcours Novalea Academy est pensé comme une montée en compétence structurée, pratique et immédiatement mobilisable."
      image="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80"
      overlayTitle="3 écoles, une même exigence"
      overlayText="Un socle méthodologique commun, puis des spécialisations adaptées à vos ambitions."
      primaryCta={{ href: "/contact", label: "Demander une orientation" }}
      secondaryCta={{ href: "/mentorat", label: "Découvrir le mentorat" }}
      sectionTitle="Choisir un parcours, puis le vivre pleinement"
      sectionLead="Langues, tech et entrepreneuriat se déploient dans des formats exigeants mais accessibles, portés par la pratique, l'accompagnement et la progression visible."
      programs={programs}
      closingTitle="Vous hésitez entre plusieurs écoles ?"
      closingText="L'équipe Novalea peut vous aider à choisir le bon parcours selon votre niveau, votre projet et votre rythme."
    />
  );
}
