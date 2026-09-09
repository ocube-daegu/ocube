import styles from "./company-shared.module.css";

export function CompanySectionHeading({
  eyebrow,
  title,
  id,
  light = false,
}: {
  eyebrow: string;
  title: string;
  id: string;
  light?: boolean;
}) {
  return (
    <header className={`${styles.sectionHeading} ${light ? styles.sectionHeadingLight : ""}`}>
      <p>{eyebrow}</p>
      <h2 id={id}>{title}</h2>
    </header>
  );
}
