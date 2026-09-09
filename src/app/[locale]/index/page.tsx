import { createLocalizedPageMetadata } from "@/config/metadata";
import { HomePage } from "@/features/home";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  return createLocalizedPageMetadata({
    locale,
    slug: "index",
    title: getDictionary(locale).home.metadataTitle,
    description: getDictionary(locale).home.metadataDescription,
    absoluteTitle: true,
  });
}

export default async function LocalizedHomePage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <HomePage locale={locale} />;
}
