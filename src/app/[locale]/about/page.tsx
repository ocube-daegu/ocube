import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { AboutPage } from "@/features/about";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).about;
  return createLocalizedPageMetadata({
    locale,
    slug: "about",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/company/hero.webp",
  });
}

export default async function LocalizedAboutPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <AboutPage locale={locale} />;
}
