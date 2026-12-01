import type { Locale } from "@/types";
import type { FeaturedProjectsContent } from "@/types/content";
import { getProjectCaseStudy } from "@/content/projects/registry";
import { ProjectRow } from "@/components/projects/ProjectCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";

type ProjectsProps = {
  locale: Locale;
  featuredProjects: FeaturedProjectsContent;
};

function labelsFor(locale: Locale, slug: string) {
  return getProjectCaseStudy(locale, slug)?.diagram.labels ?? {};
}

export function FeaturedProjectsSection({ locale, featuredProjects }: ProjectsProps) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-space">
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
        <SectionTitle
          id="projects-title"
          eyebrow={featuredProjects.eyebrow}
          title={featuredProjects.title}
          description={featuredProjects.description}
        />
        <Button href={featuredProjects.viewAllHref} variant="secondary" size="sm" className="shrink-0 self-start sm:self-auto">
          {featuredProjects.viewAllLabel}
        </Button>
      </div>
      <ProjectRows locale={locale} featuredProjects={featuredProjects} />
    </section>
  );
}

export function ProjectRows({
  locale,
  featuredProjects,
  headingLevel = "h3",
  showMeta = false,
}: ProjectsProps & { headingLevel?: "h2" | "h3"; showMeta?: boolean }) {
  return (
    <ol className="space-y-20 lg:space-y-28">
      {featuredProjects.items.map((item, index) => (
        <li key={item.slug}>
          <ProjectRow
            item={item}
            index={index}
            href={`/${locale}/projects/${item.slug}/`}
            labels={labelsFor(locale, item.slug)}
            viewLabel={featuredProjects.viewCaseStudyLabel}
            roleLabel={featuredProjects.roleLabel}
            headingLevel={headingLevel}
            showMeta={showMeta}
          />
        </li>
      ))}
    </ol>
  );
}

/** Projects index page. */
export function ProjectsList({ locale, featuredProjects }: ProjectsProps) {
  return <ProjectRows locale={locale} featuredProjects={featuredProjects} headingLevel="h2" showMeta />;
}
