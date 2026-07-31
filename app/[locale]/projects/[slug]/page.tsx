import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProjectCaseStudyView } from "@/components/projects/ProjectCaseStudyView";
import {
  getProjectCaseStudy,
  PROJECT_SLUGS,
} from "@/content/projects/registry";
import { enrichProjectCaseStudy, getSiteContent } from "@/lib/content";
import { isLocale } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/seo";
import type { ProjectPageProps } from "@/lib/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const content = getSiteContent(locale);
  const caseStudy = getProjectCaseStudy(locale, slug);
  if (!caseStudy) return {};

  return createPageMetadata({
    locale,
    title: `${caseStudy.title} | ${content.profile.displayName}`,
    description: caseStudy.overview,
    path: `projects/${slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const content = getSiteContent(locale);
  const caseStudy = getProjectCaseStudy(locale, slug);
  if (!caseStudy) notFound();

  return (
    <SiteShell content={content}>
      <ProjectCaseStudyView
        caseStudy={enrichProjectCaseStudy(caseStudy, content.assets)}
        backLabel={locale === "cn" ? "返回项目列表" : "Back to projects"}
        backHref={`/${locale}/projects/`}
      />
    </SiteShell>
  );
}
