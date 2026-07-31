import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HomePageContent } from "@/components/sections/HomePageContent";
import { getSiteContent } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { resolveLocale, type LocalePageProps } from "@/lib/routes";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getSiteContent(locale);

  return createPageMetadata({
    locale,
    title: content.seo.title,
    description: content.seo.description,
    keywords: content.seo.keywords,
    image: content.seo.ogImage,
  });
}

export default async function HomePage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const content = getSiteContent(locale);

  return (
    <SiteShell content={content} variant="home">
      <HomePageContent content={content} />
    </SiteShell>
  );
}
