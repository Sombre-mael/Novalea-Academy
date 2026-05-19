import styles from "./landing-page.module.css";

type SectionHeadingProps = {
  tag: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  tag,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className={styles.sectionHeading}>
      <span className={styles.sectionTag}>{tag}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
