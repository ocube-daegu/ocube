"use client";

import { resolveImageAsset } from "@/generated/image-assets";
import { useEffect, useRef, useState } from "react";
import type { HomeContent } from "../types";
import styles from "./home-hero.module.css";

const SLIDE_DURATION = 6500;

function TypewriterTitle({ title, reducedMotion }: { title: string; reducedMotion: boolean }) {
  const characters = Array.from(title);
  const [visibleLength, setVisibleLength] = useState(reducedMotion ? characters.length : 0);

  useEffect(() => {
    if (reducedMotion) return;

    let isMounted = true;
    let typingTimer = 0;
    const startTimer = window.setTimeout(() => {
      let length = 0;
      const step = Math.min(68, 5100 / Math.max(1, characters.length));
      const typeNext = () => {
        if (!isMounted) return;
        length += 1;
        setVisibleLength(length);
        if (length >= characters.length) return;
        typingTimer = window.setTimeout(typeNext, step);
      };
      typingTimer = window.setTimeout(typeNext, step);
    }, 600);

    return () => {
      isMounted = false;
      window.clearTimeout(startTimer);
      window.clearTimeout(typingTimer);
    };
  }, [characters.length, reducedMotion]);

  return (
    <>
      <span className="sr-only">{title}</span>
      <span aria-hidden="true">
        {characters.map((character, index) =>
          character === "\n" ? (
            <br key={`${character}-${index}`} />
          ) : (
            <span
              className={`${index < visibleLength ? styles.visibleCharacter : styles.character} ${index === visibleLength - 1 ? styles.currentCharacter : ""}`}
              key={`${character}-${index}`}
            >
              {character}
              {!reducedMotion &&
                index === visibleLength - 1 &&
                visibleLength < characters.length && <span className={styles.caret} />}
            </span>
          ),
        )}
      </span>
    </>
  );
}

export function HomeHero({ content }: { content: HomeContent }) {
  const homeSlides = content.slides;
  const common = content.controls;
  const [active, setActive] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [controlsHeld, setControlsHeld] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [entered, setEntered] = useState(false);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const paused = manualPaused || controlsHeld || pageHidden || reducedMotion || !inViewport;

  useEffect(() => {
    let isMounted = true;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      if (isMounted) setReducedMotion(media.matches);
    };
    const syncVisibility = () => {
      if (isMounted) setPageHidden(document.hidden);
    };
    syncMotion();
    syncVisibility();
    const frame = window.requestAnimationFrame(() => {
      if (isMounted) setEntered(true);
    });
    media.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      isMounted = false;
      window.cancelAnimationFrame(frame);
      media.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInViewport(entry.isIntersecting), {
      threshold: 0.01,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === active && inViewport && !pageHidden && !reducedMotion)
        void video.play().catch(() => undefined);
      else video.pause();
    });
  }, [active, inViewport, pageHidden, reducedMotion]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(
      () => setActive((value) => (value + 1) % homeSlides.length),
      SLIDE_DURATION,
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, homeSlides.length]);

  const select = (index: number) => setActive(index);
  const move = (offset: number) =>
    setActive((value) => (value + offset + homeSlides.length) % homeSlides.length);

  const handleTabsKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    let next = active;
    if (event.key === "ArrowLeft") next = (active - 1 + homeSlides.length) % homeSlides.length;
    else if (event.key === "ArrowRight") next = (active + 1) % homeSlides.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = homeSlides.length - 1;
    else return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const holdControls = () => setControlsHeld(true);
  const releaseControls = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setControlsHeld(false);
  };

  const nextIndex = (active + 1) % homeSlides.length;

  return (
    <section
      ref={sectionRef}
      id="top"
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label={content.heroLabel}
    >
      <div className={`${styles.shell} ${entered ? styles.entered : ""}`}>
        {homeSlides.map((slide, index) => {
          const isNext = index === nextIndex;
          const isPreloadTarget = index === active || isNext;

          return (
            <div
              key={slide.key}
              id={`hero-panel-${index + 1}`}
              className={`${styles.slide} ${index === active ? styles.activeSlide : ""}`}
              role="tabpanel"
              aria-labelledby={`hero-tab-${index + 1}`}
              aria-hidden={index !== active}
              inert={index !== active ? true : undefined}
            >
              {slide.media.type === "video" ? (
                <video
                  ref={(node) => {
                    videoRefs.current[index] = node;
                  }}
                  className={styles.media}
                  poster={slide.media.poster}
                  autoPlay={index === 0 && !reducedMotion}
                  muted
                  loop
                  playsInline
                  preload={isPreloadTarget ? "auto" : "none"}
                >
                  {!reducedMotion && "srcWebm" in slide.media && slide.media.srcWebm && (
                    <source src={slide.media.srcWebm} type="video/webm" />
                  )}
                  {!reducedMotion && <source src={slide.media.srcMp4} type="video/mp4" />}
                </video>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className={styles.media}
                  src={resolveImageAsset(slide.media.src)}
                  alt=""
                  loading="lazy"
                />
              )}
              <div className={styles.overlay} />
            </div>
          );
        })}

        <div className={styles.copy}>
          <p key={`support-${active}`} className={styles.support}>
            {homeSlides[active].support}
          </p>
          <h1 className={styles.title}>
            <TypewriterTitle
              key={`${active}-${reducedMotion}`}
              title={homeSlides[active].title}
              reducedMotion={reducedMotion}
            />
          </h1>
        </div>

        <div
          className={styles.controls}
          onMouseEnter={holdControls}
          onMouseLeave={() => setControlsHeld(false)}
          onFocusCapture={holdControls}
          onBlurCapture={releaseControls}
        >
          <button
            onClick={() => move(-1)}
            className={styles.control}
            aria-label={common.previousSlide}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 5-7 7 7 7" />
            </svg>
          </button>
          <button
            onClick={() => setManualPaused((value) => !value)}
            className={styles.control}
            aria-label={manualPaused ? common.playSlides : common.pauseSlides}
            aria-pressed={manualPaused}
          >
            {manualPaused ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path className={styles.playIcon} d="m8.5 5.6 10 6.4-10 6.4z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9.5 5.5v13M14.5 5.5v13" />
              </svg>
            )}
          </button>
          <button onClick={() => move(1)} className={styles.control} aria-label={common.nextSlide}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
        </div>

        <div
          className={styles.tabs}
          role="tablist"
          aria-label={content.heroTabsLabel}
          onKeyDown={handleTabsKeyDown}
          onMouseEnter={holdControls}
          onMouseLeave={() => setControlsHeld(false)}
          onFocusCapture={holdControls}
          onBlurCapture={releaseControls}
        >
          {homeSlides.map((slide, index) => (
            <button
              key={slide.key}
              id={`hero-tab-${index + 1}`}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              onClick={() => select(index)}
              className={styles.tab}
              role="tab"
              aria-controls={`hero-panel-${index + 1}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
            >
              <span className={styles.tabLine}>
                {active === index && (
                  <span
                    key={active}
                    className={styles.progress}
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                  />
                )}
              </span>
              <span className={styles.tabLabel}>
                <span className={styles.tabNumber}>0{index + 1}</span>
                <span className={styles.tabKey}>{slide.key}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
