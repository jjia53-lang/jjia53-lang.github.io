import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { getSiteContent } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { resolveLocale, type LocalePageProps } from "@/lib/routes";

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getSiteContent(locale);
  return createPageMetadata({
    locale,
    title: `${content.experience.pageTitle} | ${content.profile.fullName}`,
    description: content.experience.pageDescription,
    path: "experience",
  });
}

export default async function ExperiencePage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const content = getSiteContent(locale);

  return (
    <SiteShell content={content}>
      <div className="fade-up">
        <ExperienceSection experience={content.experience} variant="full" />
      </div>
    </SiteShell>
  );
}
