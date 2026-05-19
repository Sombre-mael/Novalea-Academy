import type { Metadata } from "next";

import { ContentPage } from "@/components/content/content-page";
import {
  contactChannels,
  contactRequestCards,
  gmailGeneralHref,
} from "@/data/landing-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Prenez contact avec Novalea Academy pour une orientation, une admission ou un partenariat.",
};

export default function ContactPage() {
  return (
    <ContentPage
      eyebrow="Contact"
      title="Parlons de votre prochaine étape"
      description="Que vous cherchiez une formation, un mentorat ou un échange de partenariat, l'équipe Novalea Academy est là pour vous orienter avec sérieux."
      image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
      overlayTitle="Admissions & orientation"
      overlayText="Nous répondons aux demandes d'information, aux candidatures et aux besoins d'accompagnement."
      primaryCta={{
        href: gmailGeneralHref,
        label: "Écrire à l'équipe",
      }}
      secondaryCta={{ href: "/formations", label: "Explorer les formations" }}
      sectionTitle="Les meilleurs canaux pour nous joindre"
      sectionLead="Choisissez le canal le plus simple pour vous. Nous pouvons ensuite vous proposer une orientation plus précise selon votre besoin."
      cards={contactRequestCards}
      contacts={contactChannels}
      closingTitle="Prêt à démarrer la conversation ?"
      closingText="Un premier échange suffit souvent à clarifier le bon parcours, le bon rythme et le bon niveau d'accompagnement."
    />
  );
}
