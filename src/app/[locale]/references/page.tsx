import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { ReferencesPage } from "@/features/references";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).references;
  return createLocalizedPageMetadata({
    locale,
    slug: "references",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/company/hero.webp",
  });
}

export default async function LocalizedReferencesPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <ReferencesPage locale={locale} />;
}
