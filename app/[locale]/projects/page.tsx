import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProjectsList } from "@/components/sections/FeaturedProjectsSection";
import { SectionTitle } from "@/components/ui/SectionTitle";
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
    title: `${content.projectsPage.title} | ${content.profile.displayName}`,
    description: content.projectsPage.description ?? content.seo.description,
    path: "projects",
  });
}

export default async function ProjectsPage({ params }: LocalePageProps) {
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
        <SectionTitle
          headingLevel="h1"
          title={content.projectsPage.title}
          description={content.projectsPage.description}
        />
        <ProjectsList featuredProjects={content.featuredProjects} />
      </div>
    </SiteShell>
  );
}
