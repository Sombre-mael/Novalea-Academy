import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  gmailGeneralHref,
  logoSrc,
  navItems,
  siteName,
  siteTagline,
} from "@/data/landing-content";

import styles from "./site-shell.module.css";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className={styles.shell}>
      <div className={styles.background} aria-hidden="true">
        <span className={`${styles.blob} ${styles.blobA}`} />
        <span className={`${styles.blob} ${styles.blobB}`} />
        <span className={`${styles.blob} ${styles.blobC}`} />
        <span className={`${styles.particle} ${styles.particleOne}`} />
        <span className={`${styles.particle} ${styles.particleTwo}`} />
        <span className={`${styles.particle} ${styles.particleThree}`} />
        <span className={`${styles.particle} ${styles.particleFour}`} />
      </div>

      <div className={styles.surface}>
        <header className={styles.header}>
          <Link className={styles.brand} href="/" aria-label={siteName}>
            <Image
              src={logoSrc}
              alt={siteName}
              width={220}
              height={70}
              className={styles.brandLogo}
              priority
            />
          </Link>

          <nav className={styles.nav}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link className={styles.subtleLink} href="/contact">
              Nous contacter
            </Link>
            <Link className={styles.primaryButton} href="/contact">
              Candidater
            </Link>
          </div>
        </header>

        {children}

        <footer className={styles.footer}>
          <div className={styles.footerBrand}>
            <Link className={styles.brand} href="/" aria-label={siteName}>
              <Image
                src={logoSrc}
                alt={siteName}
                width={250}
                height={80}
                className={styles.footerLogo}
              />
            </Link>
            <p>
              Le centre d&apos;apprentissage des compétences de demain :
              langues, numérique, entrepreneuriat et mentorat.
            </p>
            <span className={styles.tagline}>{siteTagline}</span>
          </div>

          <div className={styles.footerLinks}>
            <div>
              <strong>Explorer</strong>
              <Link href="/">Accueil</Link>
              <Link href="/formations">Formations</Link>
              <Link href="/mentorat">Mentorat</Link>
            </div>
            <div>
              <strong>Ressources</strong>
              <Link href="/#approche">Notre approche</Link>
              <Link href="/#faq">FAQ</Link>
              <Link href="/contact">Admissions</Link>
            </div>
            <div>
              <strong>Contact</strong>
              <a href={gmailGeneralHref} target="_blank" rel="noreferrer">
                novaleaacademy@gmail.com
              </a>
              <a href="tel:0904269375">0904269375</a>
              <span>Lubumbashi, RDC</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
