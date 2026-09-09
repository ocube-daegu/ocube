import type { Locale } from "@/i18n";

/** Builds locale-aware links using the extensionless URLs served by Next.js. */
export function sitePath(locale: Locale, href: string) {
  const localized = `/${locale}${href}`;
  return localized.replace(/\.html(?=#|$)/, "");
}
