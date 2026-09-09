import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { HistoryPage } from "@/features/history";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).history;
  return createLocalizedPageMetadata({
    locale,
    slug: "company",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/company/hero.webp",
  });
}

export default async function LocalizedCompanyPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <HistoryPage locale={locale} />;
}
