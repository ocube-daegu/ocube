import type { Metadata } from "next";
import { RootDocument } from "@/components/layout/root-document";
import { createMetadata, rootViewport } from "@/config/metadata";
import { locales, requireRouteLocale, resolveRouteLocale, type LocaleRouteProps } from "@/i18n";

export const dynamicParams = false;
export const viewport = rootViewport;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleRouteProps): Promise<Metadata> {
  const locale = await resolveRouteLocale(params);
  return locale ? createMetadata(locale) : {};
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & LocaleRouteProps>) {
  const locale = await requireRouteLocale(params);
  return <RootDocument lang={locale}>{children}</RootDocument>;
}
