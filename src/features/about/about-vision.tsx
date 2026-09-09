"use client";

import Image from "@/components/ui/asset-image";
import { useEffect, useRef, useState } from "react";
import styles from "./about-vision.module.css";

const sceneImages = [
  "/assets/about/vision-boardroom.webp",
  "/assets/company/vision.webp",
  "/assets/company/mission.webp",
  "/assets/company/slogan.webp",
] as const;

type VisionScene = {
  eyebrow: string;
  title: string;
  message: string;
  description?: string;
  buttonLabel: string;
};

export function AboutVision({
  content,
}: {
  content: {
    navigationLabel: string;
    scenes: readonly VisionScene[];
  };
}) {
  const visionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeScene = content.scenes[activeIndex] ?? content.scenes[0];

  useEffect(() => {
    const vision = visionRef.current;
    const sceneCount = content.scenes.length;
    if (!vision || sceneCount === 0) return;

    let animationFrame = 0;
    const updateScene = () => {
      animationFrame = 0;
      const travel = Math.max(1, vision.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -vision.getBoundingClientRect().top / travel));
      setActiveIndex(Math.min(sceneCount - 1, Math.floor(progress * sceneCount)));
    };
    const scheduleUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateScene);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    updateScene();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [content.scenes.length]);

  const moveToScene = (index: number) => {
    const vision = visionRef.current;
    if (!vision) return;

    setActiveIndex(index);
    const sectionTop = window.scrollY + vision.getBoundingClientRect().top;
    const travel = Math.max(1, vision.offsetHeight - window.innerHeight);
    const ratio =
      index === content.scenes.length - 1 ? 0.92 : (index + 0.5) / content.scenes.length;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: sectionTop + travel * ratio,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section ref={visionRef} className={styles.vision} aria-labelledby="about-vision-title">
      <div className={styles.stage}>
        <div className={styles.panels} aria-hidden="true">
          {content.scenes.map((scene, index) => (
            <figure
              key={scene.eyebrow}
              className={styles.panel}
              data-active={index === activeIndex}
            >
              <Image
                src={sceneImages[index]}
                alt=""
                fill
                sizes="100vw"
                className={styles.panelImage}
              />
            </figure>
          ))}
        </div>

        <div className={styles.copy} aria-live="polite">
          <div className={styles.heading}>
            <p>{activeScene.eyebrow}</p>
            <h2 id="about-vision-title">{activeScene.title}</h2>
          </div>
          <div className={styles.statement}>
            <p className={styles.message}>{activeScene.message}</p>
            {activeScene.description && (
              <p className={styles.description}>
                {activeScene.description.split("\n").map((line, index) => (
                  <span key={`${line}-${index}`}>{line}</span>
                ))}
              </p>
            )}
          </div>
        </div>

        <div className={styles.navigation} aria-label={content.navigationLabel}>
          {content.scenes.map((scene, index) => (
            <button
              key={scene.buttonLabel}
              type="button"
              aria-label={scene.buttonLabel}
              aria-pressed={index === activeIndex}
              onClick={() => moveToScene(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
