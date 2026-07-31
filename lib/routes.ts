import { notFound } from "next/navigation";
import type { Locale } from "@/types";
import { isLocale } from "@/lib/i18n";

export type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

export type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function resolveLocale(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
