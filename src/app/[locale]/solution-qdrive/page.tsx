import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { SolutionQdrivePage } from "@/features/solution-qdrive";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).solutionQdrive;
  return createLocalizedPageMetadata({
    locale,
    slug: "solution-qdrive",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/solution-agentq/hero.webp",
  });
}

export default async function LocalizedSolutionQdrivePage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <SolutionQdrivePage locale={locale} />;
}
