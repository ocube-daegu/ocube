import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { SolutionFactoryqPage } from "@/features/solution-factoryq";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).solutionFactoryq;
  return createLocalizedPageMetadata({
    locale,
    slug: "solution-factoryq",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/solution-qdata/hero.webp",
  });
}

export default async function LocalizedSolutionFactoryqPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <SolutionFactoryqPage locale={locale} />;
}
