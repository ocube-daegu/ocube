import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { LicenseQtPage } from "@/features/license-qt";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).licenseQt;
  return createLocalizedPageMetadata({
    locale,
    slug: "license-qt",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/global-partners/hero.webp",
  });
}

export default async function LocalizedLicenseQtPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <LicenseQtPage locale={locale} />;
}
