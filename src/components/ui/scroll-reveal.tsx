"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

/** Reveals content once while preserving immediate visibility for reduced-motion users. */
export function ScrollReveal({
  children,
  className,
  threshold = 0.14,
  rootMargin = "0px 0px -7%",
}: {
  children: ReactNode;
  className: string;
  threshold?: number;
  rootMargin?: string;
}) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      element.dataset.revealed = "true";
      return;
    }

    element.dataset.revealReady = "true";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.dataset.revealed = "true";
        observer.disconnect();
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}
