"use client";

import { useEffect, useRef, type ReactNode } from "react";

const AUTO_SCROLL_DURATION_MS = 52_000;
const RESUME_DELAY_MS = 1_200;

export function CaseMarquee({ className, children }: { className: string; children: ReactNode }) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    const track = marquee?.querySelector<HTMLElement>("[data-cases-track]");
    const rows = track?.querySelectorAll<HTMLElement>("[data-case-row]");
    if (!marquee || !track || !rows || rows.length < 2) return;

    const responsiveViewport = window.matchMedia("(max-width: 1100px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let inView = false;
    let paused = false;
    let resumeTimer = 0;
    let scrollPosition = marquee.scrollLeft;

    const loopDistance = () => rows[1].offsetLeft - rows[0].offsetLeft;
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    };
    const shouldRun = () =>
      responsiveViewport.matches && !reducedMotion.matches && inView && !paused;
    const tick = (time: number) => {
      frame = 0;
      if (!shouldRun()) {
        lastTime = 0;
        return;
      }

      const distance = loopDistance();
      if (lastTime && distance > 0) {
        const elapsed = Math.min(time - lastTime, 50);
        scrollPosition += (distance / AUTO_SCROLL_DURATION_MS) * elapsed;
        if (scrollPosition >= distance) scrollPosition -= distance;
        marquee.scrollLeft = scrollPosition;
      }
      lastTime = time;
      frame = window.requestAnimationFrame(tick);
    };
    const start = () => {
      if (shouldRun() && !frame) frame = window.requestAnimationFrame(tick);
    };
    const sync = () => {
      stop();
      start();
    };
    const pause = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
      scrollPosition = marquee.scrollLeft;
      stop();
    };
    const resume = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        paused = false;
        const distance = loopDistance();
        scrollPosition = marquee.scrollLeft;
        if (distance > 0 && scrollPosition >= distance) scrollPosition -= distance;
        marquee.scrollLeft = scrollPosition;
        start();
      }, RESUME_DELAY_MS);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
      sync();
    });

    observer.observe(marquee);
    responsiveViewport.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    marquee.addEventListener("pointerdown", pause);
    marquee.addEventListener("pointerup", resume);
    marquee.addEventListener("pointercancel", resume);
    marquee.addEventListener("pointerleave", resume);

    return () => {
      observer.disconnect();
      responsiveViewport.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
      marquee.removeEventListener("pointerdown", pause);
      marquee.removeEventListener("pointerup", resume);
      marquee.removeEventListener("pointercancel", resume);
      marquee.removeEventListener("pointerleave", resume);
      window.clearTimeout(resumeTimer);
      scrollPosition = marquee.scrollLeft;
      stop();
    };
  }, []);

  return (
    <div ref={marqueeRef} className={className} data-cases-marquee>
      {children}
    </div>
  );
}
