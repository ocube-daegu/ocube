import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { LicenseVisualonPage } from "@/features/license-visualon";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).licenseVisualon;
  return createLocalizedPageMetadata({
    locale,
    slug: "license-visualon",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/global-partners/hero.webp",
  });
}

export default async function LocalizedLicenseVisualonPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <LicenseVisualonPage locale={locale} />;
}
