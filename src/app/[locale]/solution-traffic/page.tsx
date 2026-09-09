import { createLocalizedPageMetadata, getPageMetadataDescription } from "@/config/metadata";
import { SolutionQvisionPage } from "@/features/solution-qvision";
import {
  getDictionary,
  requireRouteLocale,
  resolveRouteLocale,
  type LocaleRouteProps,
} from "@/i18n";

export async function generateMetadata({ params }: LocaleRouteProps) {
  const locale = await resolveRouteLocale(params);
  if (!locale) return {};
  const content = getDictionary(locale).solutionQvision;
  return createLocalizedPageMetadata({
    locale,
    slug: "solution-traffic",
    title: content.metadataTitle,
    description: getPageMetadataDescription(content),
    image: "/assets/solution-agentq/hero.webp",
  });
}

export default async function LocalizedSolutionTrafficPage({ params }: LocaleRouteProps) {
  const locale = await requireRouteLocale(params);
  return <SolutionQvisionPage locale={locale} />;
}
