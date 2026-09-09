"use client";

import { useEffect, useState } from "react";

/** Tracks the last item crossing a viewport threshold and renders a passive progress indicator. */
export function ScrollProgress({
  containerId,
  itemSelector,
  count,
  className,
  activeClassName,
  revealItems = false,
}: {
  containerId: string;
  itemSelector: string;
  count: number;
  className: string;
  activeClassName: string;
  revealItems?: boolean;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = document.getElementById(containerId);
    const items = Array.from(container?.querySelectorAll<HTMLElement>(itemSelector) ?? []);
    if (!items.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = window.innerHeight * 0.42;
      let current = 0;

      items.forEach((item, index) => {
        if (item.getBoundingClientRect().top <= threshold) current = index;
      });

      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    let observer: IntersectionObserver | null = null;
    if (revealItems) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion || !("IntersectionObserver" in window)) {
        items.forEach((item) => (item.dataset.revealed = "true"));
      } else {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              (entry.target as HTMLElement).dataset.revealed = "true";
              observer?.unobserve(entry.target);
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -8%" },
        );
        items.forEach((item) => observer?.observe(item));
      }
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [containerId, itemSelector, revealItems]);

  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className={index === active ? activeClassName : undefined} />
      ))}
    </div>
  );
}
