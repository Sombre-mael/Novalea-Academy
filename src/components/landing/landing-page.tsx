import Image from "next/image";
import Link from "next/link";

import { GsapHero } from "@/components/motion/gsap-hero";
import { Reveal } from "@/components/motion/reveal";
import { SiteShell } from "@/components/site/site-shell";
import {
  approachCards,
  faqItems,
  media,
  programs,
  sciencePoints,
  siteName,
  testimonials,
} from "@/data/landing-content";

import { ProgramCard } from "./program-card";
import { SectionHeading } from "./section-heading";
import styles from "./landing-page.module.css";

export function LandingPage() {
  return (
    <SiteShell>
      <main className={styles.page}>
        <GsapHero className={styles.hero}>
          <Image
            className={styles.heroBackground}
            src={media.hero.src}
            alt={media.hero.alt}
            fill
            priority
            sizes="100vw"
            data-hero-image
          />
          <div className={styles.heroShade} aria-hidden="true" />

          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <span className={styles.kicker} data-hero-item>
                Admissions ouvertes à Lubumbashi
              </span>
              <h1 data-hero-item>{siteName}</h1>
              <p data-hero-item>
                Une plateforme congolaise de formation qui aide les jeunes,
                étudiants et professionnels à maîtriser les langues, le
                numérique, l&apos;entrepreneuriat et le leadership.
              </p>
              <div className={styles.heroActions} data-hero-item>
                <Link className={styles.primaryButton} href="/formations">
                  Découvrir nos formations
                </Link>
                <Link className={styles.secondaryButton} href="/contact">
                  Prendre rendez-vous
                </Link>
              </div>
            </div>

            <div className={styles.heroPanel} data-hero-panel data-hero-parallax>
              <strong>Former des talents capables d&apos;agir</strong>
              <p>
                Ateliers pratiques, mentorat, livrables concrets et suivi
                humain pour créer des compétences visibles.
              </p>
            </div>
          </div>
        </GsapHero>

        <section className={styles.approachSection} id="approche">
          <Reveal>
            <SectionHeading
              tag="Notre méthode"
              title="Apprendre par l'action"
              description="Une approche pédagogique qui combine pratique, simulation, feedback structuré et progression mesurable."
            />
          </Reveal>

          <div className={styles.approachGrid}>
            {approachCards.map((card, index) => (
              <Reveal delay={index * 0.08} key={card.title} variant="scale-soft">
                <article className={styles.infoCard}>
                  <div className={styles.iconBadge}>{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal variant="scale-soft">
            <div className={styles.sciencePanel}>
              <div>
                <span className={styles.scienceTag}>
                  Pédagogie evidence-based
                </span>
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
          </Reveal>
        </section>

        <section className={styles.programSection} id="formations">
          <Reveal>
            <SectionHeading
              tag="Parcours"
              title="Nos pôles de formation"
              description="Des programmes spécialisés, conçus avec des professionnels, pour répondre aux besoins concrets du monde moderne."
            />
          </Reveal>

          <div className={styles.programStack}>
            {programs.map((program, index) => (
              <ProgramCard key={program.title} program={program} index={index} />
            ))}
          </div>
        </section>

        <section className={styles.mentorSection} id="mentorat">
          <Reveal className={styles.mentorVisual} variant="image-reveal">
            <Image
              src={media.mentorship.src}
              alt={media.mentorship.alt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </Reveal>

          <Reveal className={styles.mentorCopy}>
            <span className={styles.sectionTag}>Accompagnement personnalisé</span>
            <h2>Mentorat & Coaching</h2>
            <p>
              {siteName} accompagne les jeunes, les étudiants et les
              professionnels en reconversion avec un suivi concret, humain et
              orienté résultats.
            </p>
            <ul className={styles.mentorList}>
              <li>Mieux s&apos;orienter dans ses études et définir un cap clair.</li>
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
          </Reveal>
        </section>

        <section className={styles.teamSection}>
          <Reveal className={styles.teamCopy}>
            <span className={styles.sectionTag}>Une solution congolaise</span>
            <h2>Des formateurs proches du terrain</h2>
            <p>
              Novalea est pensée par des Congolais pour répondre aux besoins de
              formation, d&apos;employabilité et de transformation locale.
            </p>
          </Reveal>

          <Reveal className={styles.teamVisual} variant="image-reveal">
            <Image
              src={media.teachingTeam.src}
              alt={media.teachingTeam.alt}
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </Reveal>
        </section>

        <section className={styles.testimonialSection}>
          <Reveal>
            <SectionHeading
              tag="Résultats"
              title="Ils sont devenus capables"
              description="Les retours de nos anciens illustrent l'impact d'une formation orientée compétence, confiance et passage à l'action."
            />
          </Reveal>

          <div className={styles.testimonialGrid}>
            {testimonials.map((testimonial, index) => (
              <Reveal delay={index * 0.08} key={testimonial.name} variant="scale-soft">
                <article className={styles.testimonialCard}>
                  <p>“{testimonial.quote}”</p>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.faqSection} id="faq">
          <Reveal>
            <SectionHeading
              tag="Informations utiles"
              title="Questions fréquentes"
            />
          </Reveal>

          <div className={styles.faqList}>
            {faqItems.map((item, index) => (
              <Reveal delay={index * 0.05} key={item.question}>
                <details className={styles.faqItem} open={index === 1}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.ctaSection}>
          <Reveal variant="scale-soft">
            <div className={styles.ctaPanel}>
              <span className={styles.ctaEyebrow}>Cohorte 2026</span>
              <h2>
                {siteName}, ce n&apos;est pas seulement apprendre. C&apos;est devenir
                capable.
              </h2>
              <p>
                Rejoignez une plateforme de formation moderne, orientée
                exécution, progression et impact concret.
              </p>
              <Link className={styles.lightButton} href="/contact">
                Rejoindre la prochaine cohorte
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
    </SiteShell>
  );
}
