"use client";

import { useEffect } from "react";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const power2Out = (value: number) => 1 - Math.pow(1 - value, 2);
const power3Out = (value: number) => 1 - Math.pow(1 - value, 3);
const CASE_COMPACT_MARQUEE_TOP = 230;
const CASE_BUTTON_GAP = 100;
const CASE_BUTTON_HEIGHT = 54;
const CASE_PANEL_BOTTOM_PADDING = 150;

/** Computes extra sticky-panel height so the cards, CTA, and bottom padding never clip. */
function getCasePanelExtraHeight(
  viewportHeight: number,
  cardHeight: number,
  englishLayout: boolean,
) {
  const marqueeTop = englishLayout
    ? viewportHeight <= 800
      ? 270
      : 380
    : viewportHeight <= 800
      ? CASE_COMPACT_MARQUEE_TOP
      : clamp(viewportHeight * 0.36, 250, 390);
  const requiredHeight =
    marqueeTop + cardHeight + CASE_BUTTON_GAP + CASE_BUTTON_HEIGHT + CASE_PANEL_BOTTOM_PADDING;
  return Math.max(0, Math.ceil(requiredHeight - viewportHeight));
}

/** Applies motion styles only when values change to limit style recalculation during scroll. */
function setMotion(element: HTMLElement | null, opacity: number, transform: string) {
  if (!element) return;
  const nextOpacity = String(opacity);
  const nextVisibility = opacity <= 0.001 ? "hidden" : "visible";
  if (element.style.opacity !== nextOpacity) element.style.opacity = nextOpacity;
  if (element.style.visibility !== nextVisibility) element.style.visibility = nextVisibility;
  if (element.style.transform !== transform) element.style.transform = transform;
}

function setStyle(element: HTMLElement, property: string, value: string) {
  if (element.style.getPropertyValue(property) !== value) {
    element.style.setProperty(property, value);
  }
}

/** Coordinates all main-page scroll scenes through one requestAnimationFrame update loop. */
export function HomeInteractions() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const typoSection = document.querySelector<HTMLElement>("[data-typo-section]");
    const typoOpen = document.querySelector<HTMLElement>("[data-typo-open]");
    const typoCube = document.querySelector<HTMLElement>("[data-typo-cube]");
    const typoCopy = document.querySelector<HTMLElement>("[data-typo-copy]");
    const partnerSection = document.querySelector<HTMLElement>("[data-partner-section]");
    const partnerCopy = document.querySelector<HTMLElement>("[data-partner-copy]");
    const partnerLogos = Array.from(document.querySelectorAll<HTMLElement>("[data-partner-logo]"));
    const capabilityCards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-capability-card]"),
    );
    const capabilitySection = capabilityCards[0]?.closest<HTMLElement>("section") ?? null;
    const casesSection = document.querySelector<HTMLElement>("[data-cases-section]");
    const casesPanel = document.querySelector<HTMLElement>("[data-cases-panel]");
    const englishCaseLayout = document.documentElement.lang === "en";
    const caseCardHeight = englishCaseLayout ? 690 : 585;

    let activeCapability: HTMLElement | null = null;
    const activateCapability = (activeCard: HTMLElement) => {
      if (activeCapability === activeCard) return;
      activeCapability = activeCard;
      capabilityCards.forEach((card) => {
        const active = card === activeCard;
        card.dataset.active = String(active);
        card.toggleAttribute("aria-current", active);
      });
    };

    const resetContinuousMotion = () => {
      setMotion(typoOpen, 1, "none");
      setMotion(typoCube, 1, "none");
      setMotion(typoCopy, 1, "none");
      setMotion(partnerCopy, 1, "none");
      partnerLogos.forEach((logo) => setMotion(logo, 1, "none"));
    };

    const resetCases = () => {
      if (!casesPanel || !casesSection) return;
      casesPanel.style.removeProperty("top");
      casesPanel.style.removeProperty("width");
      casesPanel.style.removeProperty("height");
      casesPanel.style.removeProperty("border-radius");
      casesSection.style.removeProperty("--case-panel-extra-height");
      casesSection.style.setProperty("--case-opening-opacity", "1");
      casesPanel.style.setProperty("--case-head-opacity", "1");
      casesPanel.style.setProperty("--case-head-y", "0px");
      casesPanel.style.setProperty("--case-content-opacity", "1");
      casesPanel.style.setProperty("--case-bg-opacity", "0.62");
      casesPanel.style.setProperty("--case-content-y", "0px");
    };

    let frame = 0;
    let typoInRange = true;
    let capabilityInRange = true;
    let partnerInRange = true;
    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const typoRect =
        typoInRange && !reducedMotion.matches && typoSection
          ? typoSection.getBoundingClientRect()
          : null;
      const capabilityRects =
        capabilityInRange && capabilityCards.length === 3
          ? capabilityCards.map((card) => card.getBoundingClientRect())
          : null;
      const partnerRect =
        partnerInRange && !reducedMotion.matches && partnerSection
          ? partnerSection.getBoundingClientRect()
          : null;
      if (reducedMotion.matches) resetContinuousMotion();

      if (typoRect && typoOpen && typoCube && typoCopy) {
        const progress = clamp((viewportHeight * 0.82 - typoRect.top) / (viewportHeight * 0.74));
        const typeProgress = power3Out(progress);
        const scale = 0.45 + 1.05 * typeProgress;
        const copyProgress = power2Out(clamp((progress - 0.28) / 0.5));
        setMotion(
          typoOpen,
          typeProgress,
          `translateX(${-65 * (1 - typeProgress)}%) scale(${scale})`,
        );
        setMotion(
          typoCube,
          typeProgress,
          `translateX(${65 * (1 - typeProgress)}%) scale(${scale})`,
        );
        setMotion(typoCopy, copyProgress, `translateY(${44 * (1 - copyProgress)}px)`);
      }

      if (capabilityRects) {
        const desktopFocusLine = viewportHeight * 0.56;
        const mobileFocusLine = viewportHeight * 0.5;
        const activeCard =
          viewportWidth > 1100
            ? capabilityRects[2].top <= desktopFocusLine - 120
              ? capabilityCards[2]
              : capabilityRects[1].top <= desktopFocusLine + 120
                ? capabilityCards[1]
                : capabilityCards[0]
            : capabilityCards[
                capabilityRects.reduce((closestIndex, rect, index) => {
                  const center = rect.top + rect.height / 2;
                  const closestRect = capabilityRects[closestIndex];
                  const closestCenter = closestRect.top + closestRect.height / 2;
                  return Math.abs(center - mobileFocusLine) <
                    Math.abs(closestCenter - mobileFocusLine)
                    ? index
                    : closestIndex;
                }, 0)
              ];
        activateCapability(activeCard);
      }

      if (partnerRect && partnerCopy && partnerLogos.length) {
        const progress = clamp((viewportHeight * 0.78 - partnerRect.top) / (viewportHeight * 0.44));
        const timelineTime = progress * 1.12;
        const copyProgress = power2Out(clamp(timelineTime / 0.55));
        setMotion(partnerCopy, copyProgress, `translateY(${36 * (1 - copyProgress)}px)`);
        partnerLogos.forEach((logo, index) => {
          const stagger = index / Math.max(1, partnerLogos.length - 1);
          const start = 0.18 + stagger * 0.44;
          const logoProgress = power2Out(clamp((timelineTime - start) / 0.42));
          setMotion(logo, logoProgress, `translateY(${28 * (1 - logoProgress)}px)`);
        });
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const nearbyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === typoSection) typoInRange = entry.isIntersecting;
          else if (entry.target === capabilitySection) capabilityInRange = entry.isIntersecting;
          else if (entry.target === partnerSection) partnerInRange = entry.isIntersecting;
        });
        requestUpdate();
      },
      { rootMargin: "100% 0px" },
    );
    [typoSection, capabilitySection, partnerSection].forEach((section) => {
      if (section) nearbyObserver.observe(section);
    });
    const syncCasesLayout = () => {
      if (!casesPanel || !casesSection) return;
      if (window.innerWidth <= 1100 || reducedMotion.matches) {
        resetCases();
        return;
      }

      const panelExtraHeight = getCasePanelExtraHeight(
        window.innerHeight,
        caseCardHeight,
        englishCaseLayout,
      );
      setStyle(casesSection, "--case-panel-extra-height", `${panelExtraHeight}px`);
      casesSection.style.removeProperty("--case-opening-opacity");
      casesPanel.style.removeProperty("--case-head-opacity");
      casesPanel.style.removeProperty("--case-head-y");
      casesPanel.style.removeProperty("--case-content-opacity");
      casesPanel.style.removeProperty("--case-bg-opacity");
      casesPanel.style.removeProperty("--case-content-y");
    };
    const expandCases = () => {
      if (
        !casesSection ||
        casesSection.hasAttribute("data-expanded") ||
        window.innerWidth <= 1100 ||
        reducedMotion.matches
      ) {
        return;
      }
      syncCasesLayout();
      casesSection.setAttribute("data-expanded", "");
    };
    const casesObserver = new IntersectionObserver((entries) => {
      casesSection?.toggleAttribute("data-in-view", entries[0]?.isIntersecting ?? false);
    });
    const casesOpening = casesSection?.querySelector<HTMLElement>("[data-cases-opening]") ?? null;
    const casesOpeningObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) expandCases();
      },
      { threshold: 0.1 },
    );
    const handleResize = () => {
      syncCasesLayout();
      requestUpdate();
    };
    const handleMotionPreferenceChange = () => {
      syncCasesLayout();
      expandCases();
      requestUpdate();
    };
    if (casesSection) casesObserver.observe(casesSection);
    if (casesOpening) casesOpeningObserver.observe(casesOpening);
    syncCasesLayout();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", handleResize);
    reducedMotion.addEventListener("change", handleMotionPreferenceChange);
    update();

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", handleResize);
      reducedMotion.removeEventListener("change", handleMotionPreferenceChange);
      nearbyObserver.disconnect();
      casesObserver.disconnect();
      casesOpeningObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
