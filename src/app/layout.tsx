import type { Metadata } from "next";

import { siteName } from "@/data/landing-content";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description:
    "Plateforme congolaise de formation pour les langues, le numérique, l'entrepreneuriat et le mentorat.",
  applicationName: siteName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
