import { additionalPartnerLogos, clients, partners } from "@/content/home";
import type { CSSProperties } from "react";
import styles from "./partners-section.module.css";

const vendorLogos = partners.map(([name, image]) => [name, image] as const);
const clientLogos = [...additionalPartnerLogos, ...clients];
const logoRows = [clientLogos, vendorLogos] as const;
const secondsPerLogo = 96 / 14;

const enlargedLogos = new Set(["Hivac", "DGB Financial Group"]);

type PartnersContent = {
  eyebrow: string;
  title: string;
  description: string;
  ariaLabel?: string;
};

function getLogoImageClass(name: string) {
  if (name === "LG Magna") return styles.logoImageMagna;
  if (name === "LG CNS") return styles.logoImageCns;
  if (name === "LG Electronics") return styles.logoImageElectronics;
  if (name === "SK Energy") return styles.logoImageSkEnergy;
  if (name === "Hyundai Mobis") return styles.logoImageMobis;
  if (name === "INTER-M") return styles.logoImageInterM;
  if (enlargedLogos.has(name)) return styles.logoImageLarge;
  return undefined;
}

export function PartnersSection({ content }: { content: PartnersContent }) {
  return (
    <section id="partners" data-partner-section className={styles.section}>
      <div className={styles.inner}>
        <div data-partner-copy className={styles.copy}>
          <p>{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>
      </div>
      <div className={styles.logoMarquee} aria-label={content.ariaLabel ?? content.title}>
        {[0, 1].map((row) => {
          const rowLogos = logoRows[row];
          const duration = rowLogos.length * secondsPerLogo;
          const trackStyle = {
            "--business-logo-duration": `${duration.toFixed(2)}s`,
            "--business-logo-delay": row ? `${(-duration / 2).toFixed(2)}s` : "0s",
          } as CSSProperties;

          return (
            <div
              key={row}
              className={`${styles.logoTrack} ${row ? styles.logoTrackReverse : ""}`}
              style={trackStyle}
            >
              {[...rowLogos, ...rowLogos].map(([name, image], index) => (
                <div
                  key={`${row}-${index}-${name}`}
                  data-partner-logo
                  className={styles.logoCard}
                  aria-hidden={index >= rowLogos.length ? true : undefined}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={index < rowLogos.length ? name : ""}
                    loading="lazy"
                    className={getLogoImageClass(name)}
                  />
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
