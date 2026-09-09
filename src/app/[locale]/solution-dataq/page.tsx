import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { SolutionQdataPage } from "@/features/solution-qdata";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).solutionQdata;
  return createLocalizedPageMetadata({
    locale,
    slug: "solution-dataq",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/solution-qdata/hero.webp",
  });
}

export default async function LocalizedSolutionQdataPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <SolutionQdataPage locale={locale} />;
}
