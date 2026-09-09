import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./types";

type LocaleRouteParams = Promise<{ locale: string }>;

export type LocaleRouteProps = {
  params: LocaleRouteParams;
};

/**
 * Resolves the dynamic route locale without throwing so metadata generators can
 * return an empty result for invalid build-time parameters.
 */
export async function resolveRouteLocale(params: LocaleRouteParams): Promise<Locale | null> {
  const { locale } = await params;
  return isLocale(locale) ? locale : null;
}

/** Resolves a page locale and delegates invalid values to Next.js' 404 boundary. */
export async function requireRouteLocale(params: LocaleRouteParams): Promise<Locale> {
  const locale = await resolveRouteLocale(params);
  if (!locale) notFound();

  return locale;
}
