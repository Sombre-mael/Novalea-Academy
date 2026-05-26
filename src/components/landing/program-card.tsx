import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import type { Program } from "@/data/landing-content";

import styles from "./landing-page.module.css";

type ProgramCardProps = {
  program: Program;
  index?: number;
};

export function ProgramCard({ program, index = 0 }: ProgramCardProps) {
  return (
    <Reveal delay={index * 0.08} variant="scale-soft">
      <article className={styles.programCard}>
        <div className={styles.programCopy}>
          <span className={styles.programLabel}>{program.label}</span>
          <h3>{program.title}</h3>
          <p>{program.description}</p>

          <div className={styles.metaList}>
            {program.meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className={styles.trackGrid}>
            {program.tracks.map((track) => (
              <div className={styles.trackItem} key={track}>
                {track}
              </div>
            ))}
          </div>

          <div className={styles.objectiveBox}>
            <strong>Notre objectif</strong>
            <p>{program.objective}</p>
          </div>

          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} href="/formations">
              {program.ctaPrimary}
            </Link>
            <Link className={styles.secondaryButton} href="/contact">
              {program.ctaSecondary}
            </Link>
          </div>
        </div>

        <div className={styles.programVisual}>
          <Image
            src={program.image.src}
            alt={program.image.alt}
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
      </article>
    </Reveal>
  );
}
