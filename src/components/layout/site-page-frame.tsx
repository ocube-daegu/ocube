import type { ReactNode } from "react";
import { BackToTop } from "@/components/ui/back-to-top";
import type { FooterCalloutKey, Locale } from "@/i18n";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SitePageFrame({
  locale,
  children,
  backToTopLabel,
  backToTopThreshold,
  headerTone,
  className,
  mainClassName,
  footerCalloutKey,
}: {
  locale: Locale;
  children: ReactNode;
  backToTopLabel: string;
  backToTopThreshold?: number;
  headerTone?: "overlay" | "light";
  className?: string;
  mainClassName?: string;
  footerCalloutKey?: FooterCalloutKey;
}) {
  return (
    <div className={className}>
      <SiteHeader locale={locale} tone={headerTone} introBackdrop={headerTone !== "light"} />
      <main id="main-content" className={mainClassName}>
        {children}
      </main>
      <SiteFooter locale={locale} calloutKey={footerCalloutKey} />
      <BackToTop label={backToTopLabel} thresholdRatio={backToTopThreshold} />
    </div>
  );
}
