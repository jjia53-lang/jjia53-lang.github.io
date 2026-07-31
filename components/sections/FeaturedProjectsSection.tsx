import { ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import type { FeaturedProjectsContent, ProjectItem } from "@/types/content";
import { ProjectCoverCard } from "@/components/ui/ProjectCoverCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { hasAsset } from "@/lib/content";

type FeaturedProjectsSectionProps = {
  featuredProjects: FeaturedProjectsContent;
};

export function FeaturedProjectsSection({ featuredProjects }: FeaturedProjectsSectionProps) {
  const [featured, ...rest] = featuredProjects.items;
  const secondary = rest.slice(0, 2);

  return (
    <section id="projects" className="section-space scroll-mt-24">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <SectionTitle
            eyebrow={featuredProjects.eyebrow}
            title={featuredProjects.title}
            description={featuredProjects.description}
          />
        </Reveal>
        <Button
          href={featuredProjects.viewAllHref}
          variant="secondary"
          size="sm"
          className="shrink-0"
        >
          {featuredProjects.viewAllLabel}
        </Button>
      </div>

      <div className="space-y-5">
        {featured ? (
          <Reveal>
            <ProjectCoverCard
              item={featured}
              viewLabel={featuredProjects.viewCaseStudyLabel}
              featured
            />
          </Reveal>
        ) : null}

        {secondary.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            {secondary.map((item, index) => (
              <Reveal key={item.id} delay={0.08 + index * 0.06}>
                <ProjectCoverCard
                  item={item}
                  viewLabel={featuredProjects.viewCaseStudyLabel}
                />
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

type ProjectsListProps = {
  featuredProjects: FeaturedProjectsContent;
};

export function ProjectsList({ featuredProjects }: ProjectsListProps) {
  return (
    <div className="grid gap-6">
      {featuredProjects.items.map((item) => (
        <ProjectListRow
          key={item.id}
          item={item}
          viewLabel={featuredProjects.viewCaseStudyLabel}
        />
      ))}
    </div>
  );
}

function ProjectListRow({
  item,
  viewLabel,
}: {
  item: ProjectItem;
  viewLabel: string;
}) {
  const useImage = item.coverTreatment !== "diagram" && hasAsset(item.coverImage);
  const cover = (
    <div className="relative aspect-[16/10] overflow-hidden bg-background-muted md:aspect-auto md:min-h-[10rem]">
      {useImage ? (
        <Image
          src={item.coverImage!}
          alt={item.coverAlt ?? item.title}
          fill
          sizes="(max-width: 768px) 100vw, 224px"
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 bg-[linear-gradient(145deg,#122a60,#080a0f)] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-hero-cyan">
            Process
          </p>
        </div>
      )}
    </div>
  );

  return (
    <article className="group grid overflow-hidden border border-border bg-surface transition-[border-color,transform,box-shadow] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_20px_48px_-38px_rgba(18,42,96,0.58)] motion-reduce:hover:translate-y-0 md:grid-cols-[14rem_minmax(0,1fr)]">
      {item.href && useImage ? (
        <ViewTransition name={`project-cover-${item.slug}`} share="project-morph">
          {cover}
        </ViewTransition>
      ) : (
        cover
      )}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            {item.title}
          </h2>
          {item.status ?? item.meta ? (
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground-muted">
              {item.status ?? item.meta}
            </span>
          ) : null}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-foreground-secondary">
          {item.description}
        </p>
        {item.tags && item.tags.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <li key={tag}>
                <Tag tone="accent">{tag}</Tag>
              </li>
            ))}
          </ul>
        ) : null}
        {item.href ? (
          <Link
            href={item.href}
            transitionTypes={["nav-forward"]}
            className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-primary transition-site hover:text-primary-hover"
          >
            {viewLabel} →
          </Link>
        ) : null}
      </div>
    </article>
  );
}
