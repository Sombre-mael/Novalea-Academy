/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

import {
  approachCards,
  faqItems,
  heroMetrics,
  programs,
  sciencePoints,
  siteName,
  testimonials,
} from "@/data/landing-content";

import { SiteShell } from "@/components/site/site-shell";

import { ProgramCard } from "./program-card";
import { SectionHeading } from "./section-heading";
import styles from "./landing-page.module.css";

export function LandingPage() {
  return (
    <SiteShell>
      <main className={styles.page}>
        <section className={styles.hero} id="accueil">
          <div className={styles.heroCopy}>
            <span className={styles.kicker}>
              Admissions ouvertes pour la prochaine cohorte
            </span>
            <h1>
              Le centre d&apos;apprentissage des{" "}
              <span>compétences de demain</span>
            </h1>
            <p>
              {siteName} forme aux langues, au numérique et à
              l&apos;entrepreneuriat avec une pédagogie orientée action, mentorat
              et employabilité.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/formations">
                Découvrir nos formations
              </Link>
              <Link className={styles.secondaryButton} href="/contact">
                Prendre rendez-vous
              </Link>
            </div>

            <div className={styles.metrics}>
              {heroMetrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroImageCard}>
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80"
                alt="Apprenants en atelier de formation"
                loading="eager"
              />
              <div className={styles.visualBadge}>
                <strong>Une pédagogie ancrée dans le réel</strong>
                <p>
                  Des parcours concrets, ambitieux et pensés pour révéler des
                  talents d&apos;aujourd&apos;hui et de demain.
                </p>
              </div>
            </div>

            <div className={styles.floatingCard}>
              <div className={styles.avatarGroup}>
                <span>C</span>
                <span>T</span>
                <span>L</span>
              </div>
              <div>
                <strong>+1000 apprenants</strong>
                <p>ont déjà rejoint {siteName}</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.approachSection} id="approche">
          <SectionHeading
            tag="Notre méthode"
            title="Apprendre par l'action"
            description="Une approche pédagogique qui combine pratique, simulation, feedback structuré et progression mesurable."
          />

          <div className={styles.approachGrid}>
            {approachCards.map((card) => (
              <article className={styles.infoCard} key={card.title}>
                <div className={styles.iconBadge}>{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>

          <div className={styles.sciencePanel}>
            <div>
              <span className={styles.scienceTag}>Pédagogie evidence-based</span>
              <h3>Fondé sur la science de l&apos;apprentissage</h3>
              <p>
                Nos parcours exploitent les avancées cognitives récentes pour
                favoriser la rétention, l&apos;autonomie et la progression rapide.
              </p>
              <Link className={styles.primaryButton} href="/formations">
                Voir notre pédagogie
              </Link>
            </div>

            <div className={styles.scienceList}>
              {sciencePoints.map((point) => (
                <div className={styles.scienceItem} key={point}>
                  <span />
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.programSection} id="formations">
          <SectionHeading
            tag="Parcours"
            title="Nos pôles de formation"
            description="Des programmes spécialisés, conçus avec des professionnels, pour répondre aux besoins concrets du monde moderne."
          />

          <div className={styles.programStack}>
            {programs.map((program) => (
              <ProgramCard key={program.title} program={program} />
            ))}
          </div>
        </section>

        <section className={styles.mentorSection} id="mentorat">
          <div className={styles.mentorVisual}>
            <img
              src="https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&w=1200&q=80"
              alt="Session de mentorat entre un mentor et un étudiant"
              loading="lazy"
            />
          </div>

          <div className={styles.mentorCopy}>
            <span className={styles.sectionTag}>
              Accompagnement personnalisé
            </span>
            <h2>Mentorat & Coaching</h2>
            <p>
              {siteName} accompagne les jeunes, les étudiants et les
              professionnels en reconversion avec un suivi concret, humain et
              orienté résultats.
            </p>
            <ul className={styles.mentorList}>
              <li>
                Mieux s&apos;orienter dans ses études et définir un cap clair.
              </li>
              <li>
                Développer des compétences utiles et directement mobilisables.
              </li>
              <li>Gagner en autonomie, en résilience et en confiance.</li>
              <li>Profiter d&apos;un réseau de mentors issus du terrain.</li>
            </ul>

            <div className={styles.mentorPeople}>
              <div>
                <strong>Sophie L.</strong>
                <span>Coach leadership & reconversion</span>
              </div>
              <div>
                <strong>Marc A.</strong>
                <span>Entrepreneur & mentor produit</span>
              </div>
            </div>

            <Link className={styles.primaryButton} href="/mentorat">
              Découvrir le mentorat
            </Link>
          </div>
        </section>

        <section className={styles.testimonialSection}>
          <SectionHeading
            tag="Résultats"
            title="Ils sont devenus capables"
            description="Les retours de nos anciens illustrent l'impact d'une formation orientée compétence, confiance et passage à l'action."
          />

          <div className={styles.testimonialGrid}>
            {testimonials.map((testimonial) => (
              <article className={styles.testimonialCard} key={testimonial.name}>
                <p>{`“${testimonial.quote}”`}</p>
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.faqSection} id="faq">
          <SectionHeading
            tag="Informations utiles"
            title="Questions fréquentes"
          />

          <div className={styles.faqList}>
            {faqItems.map((item, index) => (
              <details
                className={styles.faqItem}
                key={item.question}
                open={index === 1}
              >
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={styles.ctaPanel}>
            <span className={styles.ctaEyebrow}>Cohorte 2026</span>
            <h2>
              {siteName}, ce n&apos;est pas seulement apprendre. C&apos;est
              devenir capable.
            </h2>
            <p>
              Rejoignez une plateforme de formation moderne, orientée exécution,
              progression et impact concret.
            </p>
            <Link className={styles.lightButton} href="/contact">
              Rejoindre la prochaine cohorte
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
