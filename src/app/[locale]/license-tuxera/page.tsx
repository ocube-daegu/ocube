import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { LicenseTuxeraPage } from "@/features/license-tuxera";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).licenseTuxera;
  return createLocalizedPageMetadata({
    locale,
    slug: "license-tuxera",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/global-partners/hero.webp",
  });
}

export default async function LocalizedLicenseTuxeraPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <LicenseTuxeraPage locale={locale} />;
}
