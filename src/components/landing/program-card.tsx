/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

import type { Program } from "@/data/landing-content";

import styles from "./landing-page.module.css";

type ProgramCardProps = {
  program: Program;
};

export function ProgramCard({ program }: ProgramCardProps) {
  return (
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
        <img src={program.image} alt={program.title} loading="lazy" />
      </div>
    </article>
  );
}
