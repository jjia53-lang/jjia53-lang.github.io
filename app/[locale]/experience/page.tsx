import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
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
    title: `${content.experience.title} | ${content.profile.displayName}`,
    description: content.experience.description ?? content.seo.description,
    path: "experience",
  });
}

export default async function ExperiencePage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const content = getSiteContent(locale);

  return (
    <SiteShell content={content}>
      <div className="fade-up space-y-8">
        <Link
          href={`/${locale}/`}
          className="inline-flex min-h-11 items-center text-sm text-foreground-muted transition-site hover:text-foreground"
        >
          ← {locale === "cn" ? "返回首页" : "Back to home"}
        </Link>
        <ExperienceSection
          experience={content.experience}
          variant="full"
          headingLevel="h1"
        />
      </div>
    </SiteShell>
  );
}
