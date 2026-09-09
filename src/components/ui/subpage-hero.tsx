"use client";

import Image from "@/components/ui/asset-image";
import { useEffect, useRef, useState } from "react";
import styles from "./subpage-hero.module.css";

type SubpageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  video?: string;
  imageAlt?: string;
  headingId: string;
  scrollLabel: string;
  variant: "business" | "solution";
  scrollLineFirst?: boolean;
  overlayTone?: "default" | "dark25" | "dark40" | "dark45" | "dark50";
  compactEnglishTitle?: boolean;
  contentPosition?: "center" | "optical" | "contact";
  contentLayout?: "default" | "stacked";
};

/** Runs the shared two-stage subpage hero entrance without duplicating page-specific markup. */
export function SubpageHero({
  eyebrow,
  title,
  subtitle,
  description,
  image,
  video,
  imageAlt = "",
  headingId,
  scrollLabel,
  variant,
  scrollLineFirst = false,
  overlayTone = "default",
  compactEnglishTitle = false,
  contentPosition = "center",
  contentLayout = "default",
}: SubpageHeroProps) {
  const [entered, setEntered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleLines = title.split("\n");
  const mobileImage = image.replace(/\.webp$/i, "-mobile.webp");

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) {
      const frame = window.requestAnimationFrame(() => setEntered(true));
      return () => window.cancelAnimationFrame(frame);
    }

    if (!video) {
      const timer = window.setTimeout(() => {
        setEntered(true);
      }, 350);
      return () => window.clearTimeout(timer);
    }

    const fallbackTimer = window.setTimeout(() => {
      setEntered(true);
    }, 800);

    return () => window.clearTimeout(fallbackTimer);
  }, [video]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let entranceTimer: number | undefined;

    const syncPlayback = () => {
      if (motionPreference.matches) {
        videoElement.pause();
        videoElement.currentTime = 0;
        return;
      }

      void videoElement
        .play()
        .then(() => {
          // Let the video become visible in the compact frame before expanding the hero.
          if (entranceTimer) window.clearTimeout(entranceTimer);
          entranceTimer = window.setTimeout(() => {
            setEntered(true);
          }, 350);
        })
        .catch(() => {
          setEntered(true);
        });
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);

    return () => {
      motionPreference.removeEventListener("change", syncPlayback);
      if (entranceTimer) window.clearTimeout(entranceTimer);
    };
  }, [video]);

  return (
    <section
      className={`${styles.hero} ${styles[variant]} ${styles[overlayTone]} ${compactEnglishTitle ? styles.compactEnglishTitle : ""} ${contentPosition === "center" ? "" : styles[contentPosition]} ${contentLayout === "default" ? "" : styles[contentLayout]}`}
      data-entered={entered ? "true" : "false"}
      aria-labelledby={headingId}
    >
      <div className={styles.stage}>
        <div className={styles.intro} aria-hidden={entered}>
          <p>{eyebrow}</p>
          <h1>
            {titleLines.map((line, index) => (
              <span key={`${line}-${index}`}>{line}</span>
            ))}
          </h1>
          {subtitle && <strong className={styles.introSubtitle}>{subtitle}</strong>}
        </div>

        <div className={styles.visual}>
          {video ? (
            <video
              ref={videoRef}
              className={styles.mediaVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            >
              <source src={video} type={video.endsWith(".webm") ? "video/webm" : "video/mp4"} />
            </video>
          ) : (
            <picture className={styles.media}>
              <source media="(max-width: 768px)" srcSet={mobileImage} />
              <Image
                src={image}
                alt={imageAlt}
                fill
                fetchPriority="high"
                loading="eager"
                sizes="100vw"
              />
            </picture>
          )}
          <div className={`subpage-hero-overlay ${styles.overlay}`} aria-hidden="true" />
          <div className={styles.content} aria-hidden={!entered}>
            <p>{eyebrow}</p>
            <h2 id={headingId}>
              {titleLines.map((line, index) => (
                <span key={`${line}-${index}`}>{line}</span>
              ))}
            </h2>
            {subtitle && <strong className={styles.contentSubtitle}>{subtitle}</strong>}
            {contentLayout === "stacked" && <span className={styles.divider} aria-hidden="true" />}
            {description && <small>{description}</small>}
          </div>
        </div>
        <div className={styles.scrollCue} aria-hidden="true">
          {scrollLineFirst && <i />}
          <span>{scrollLabel}</span>
          {!scrollLineFirst && <i />}
        </div>
      </div>
    </section>
  );
}
