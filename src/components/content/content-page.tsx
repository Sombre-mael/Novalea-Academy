/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";

import type {
  ContactChannel,
  Program,
  RequestCard,
} from "@/data/landing-content";

import { SiteShell } from "@/components/site/site-shell";

import styles from "./content-page.module.css";

type ActionLinkProps = {
  href: string;
  className: string;
  children: ReactNode;
};

function ActionLink({ href, className, children }: ActionLinkProps) {
  const isExternal =
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("https://");

  if (isExternal) {
    return (
      <a
        className={className}
        href={href}
        target={href.startsWith("https://") ? "_blank" : undefined}
        rel={href.startsWith("https://") ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}

type ContentPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  overlayTitle: string;
  overlayText: string;
  primaryCta: {
    href: string;
    label: string;
  };
  secondaryCta?: {
    href: string;
    label: string;
  };
  sectionTitle: string;
  sectionLead: string;
  cards?: RequestCard[];
  programs?: Program[];
  contacts?: ContactChannel[];
  closingTitle: string;
  closingText: string;
};

export function ContentPage({
  eyebrow,
  title,
  description,
  image,
  overlayTitle,
  overlayText,
  primaryCta,
  secondaryCta,
  sectionTitle,
  sectionLead,
  cards,
  programs,
  contacts,
  closingTitle,
  closingText,
}: ContentPageProps) {
  return (
    <SiteShell>
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h1>{title}</h1>
            <p>{description}</p>
            <div className={styles.heroActions}>
              <ActionLink className={styles.primaryButton} href={primaryCta.href}>
                {primaryCta.label}
              </ActionLink>
              {secondaryCta ? (
                <ActionLink
                  className={styles.secondaryButton}
                  href={secondaryCta.href}
                >
                  {secondaryCta.label}
                </ActionLink>
              ) : null}
            </div>
          </div>

          <div className={styles.visualCard}>
            <img src={image} alt={title} loading="eager" />
            <div className={styles.visualOverlay}>
              <strong>{overlayTitle}</strong>
              <p>{overlayText}</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Vue d&apos;ensemble</span>
            <h2>{sectionTitle}</h2>
            <p className={styles.sectionLead}>{sectionLead}</p>
          </div>

          {cards ? (
            <div className={styles.subsection}>
              <h3 className={styles.subsectionTitle}>Demandes fréquentes</h3>
              <div className={styles.gridThree}>
                {cards.map((card) => (
                  <article className={styles.offerCard} key={card.title}>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                    <ActionLink className={styles.inlineAction} href={card.href}>
                      {card.actionLabel}
                    </ActionLink>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          {programs ? (
            <div className={styles.gridTwo}>
              {programs.map((program) => (
                <article className={styles.programCard} key={program.slug}>
                  <img src={program.image} alt={program.title} loading="lazy" />
                  <span className={styles.eyebrow}>{program.label}</span>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <div className={styles.pillList}>
                    {program.meta.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className={styles.detailList}>
                    {program.tracks.map((track) => (
                      <span key={track}>{track}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : null}

          {contacts ? (
            <div className={styles.subsection}>
              <h3 className={styles.subsectionTitle}>Canaux directs</h3>
              <div className={styles.gridThree}>
                {contacts.map((contact) => (
                  <article className={styles.contactCard} key={contact.label}>
                    <span className={styles.eyebrow}>{contact.label}</span>
                    <h3>{contact.value}</h3>
                    <p>{contact.detail}</p>
                    {contact.href && contact.actionLabel ? (
                      <ActionLink className={styles.inlineAction} href={contact.href}>
                        {contact.actionLabel}
                      </ActionLink>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        <section className={styles.section}>
          <div className={styles.ctaPanel}>
            <span className={styles.eyebrow}>Prochaine étape</span>
            <h2>{closingTitle}</h2>
            <p>{closingText}</p>
            <Link className={styles.secondaryButton} href="/contact">
              Parler à l&apos;équipe Novalea
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
