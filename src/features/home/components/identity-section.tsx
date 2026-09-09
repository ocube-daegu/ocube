import Image from "@/components/ui/asset-image";
import type { HomeContent } from "../types";
import styles from "./identity-section.module.css";

function EmphasizedDescription({ text, terms }: { text: string; terms: readonly string[] }) {
  const parts = text.split(new RegExp(`(${terms.join("|")})`, "g"));

  return parts.map((part, index) =>
    terms.includes(part) ? <strong key={`${part}-${index}`}>{part}</strong> : part,
  );
}

export function IdentitySection({ content }: { content: HomeContent["identity"] }) {
  return (
    <section id="ci" data-typo-section className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.wordmark} aria-label="Open plus Cube, OCUBE">
          <div data-typo-open className={styles.open}>
            OPEN
          </div>
          <div data-typo-cube className={styles.cube}>
            <span>+</span> CUBE
          </div>
        </div>
        <div data-typo-copy className={styles.copy}>
          <p>
            <EmphasizedDescription text={content.description} terms={content.emphasis} />
          </p>
          <a href="#business">
            {content.more}
            <Image
              src="/assets/home-refresh/arrow-right.svg"
              alt=""
              width={14}
              height={14}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
