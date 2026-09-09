import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { LocationPage } from "@/features/location";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).location;
  return createLocalizedPageMetadata({
    locale,
    slug: "location",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/company/hero.webp",
  });
}

export default async function LocalizedLocationPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <LocationPage locale={locale} />;
}
