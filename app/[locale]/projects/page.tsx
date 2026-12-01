import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProjectsList } from "@/components/sections/FeaturedProjectsSection";
import { PortfolioSamples } from "@/components/projects/PortfolioSamples";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getSiteContent } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { resolveLocale, type LocalePageProps } from "@/lib/routes";

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getSiteContent(locale);
  return createPageMetadata({
    locale,
    title: `${content.projectsPage.title} | ${content.profile.fullName}`,
    description: content.projectsPage.description,
    path: "projects",
  });
}

export default async function ProjectsPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const content = getSiteContent(locale);

  return (
    <SiteShell content={content}>
      <div className="fade-up space-y-10">
        <SectionTitle
          headingLevel="h1"
          eyebrow={content.featuredProjects.eyebrow}
          title={content.projectsPage.title}
          description={content.projectsPage.description}
        />
        <ProjectsList locale={locale} featuredProjects={content.featuredProjects} />
        <PortfolioSamples locale={locale} page={content.projectsPage} />
      </div>
    </SiteShell>
  );
}
