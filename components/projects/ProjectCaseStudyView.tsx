import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectCaseStudy, ProjectDeliverableImage } from "@/types/content";
import { hasAsset, optionalUrl } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";

type ProjectCaseStudyViewProps = {
  caseStudy: ProjectCaseStudy;
  backLabel: string;
  backHref: string;
};

export function ProjectCaseStudyView({
  caseStudy,
  backLabel,
  backHref,
}: ProjectCaseStudyViewProps) {
  const demoUrl = optionalUrl(caseStudy.demoUrl);
  const githubUrl = optionalUrl(caseStudy.githubUrl);
  const deliverableImages =
    caseStudy.deliverableImages?.filter((image) => hasAsset(image.src)) ?? [];
  const structuredSections = [
    caseStudy.context,
    caseStudy.role,
    caseStudy.action,
    caseStudy.result,
    caseStudy.evidence,
  ];
  const hasStructuredCase = structuredSections.every(Boolean);

  return (
    <article className="space-y-10 sm:space-y-12">
      <header className="space-y-7 border-b border-border pb-10">
        <Link
          href={backHref}
          transitionTypes={["nav-back"]}
          className="group inline-flex min-h-11 items-center gap-2 text-sm text-foreground-muted transition-site hover:text-foreground"
        >
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 ease-out motion-safe:group-hover:-translate-x-1"
          >
            ←
          </span>
          {backLabel}
        </Link>

        {hasAsset(caseStudy.coverImage) ? (
          <ViewTransition
            name={`project-cover-${caseStudy.slug}`}
            share="project-morph"
          >
            <div className="relative aspect-[21/9] w-full overflow-hidden border border-border bg-background-muted shadow-[0_28px_60px_-46px_rgba(18,42,96,0.68)] sm:aspect-[2.4/1]">
              <Image
                src={caseStudy.coverImage}
                alt={caseStudy.coverAlt ?? caseStudy.title}
                fill
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover"
                priority
              />
            </div>
          </ViewTransition>
        ) : null}

        <div className="max-w-4xl space-y-4">
          {caseStudy.status || caseStudy.readingTime ? (
            <div className="flex flex-wrap items-center gap-2">
              {caseStudy.status ? (
              <Tag tone="accent">{caseStudy.status}</Tag>
              ) : null}
              {caseStudy.readingTime ? (
                <span className="rounded-full border border-border px-3 py-1 text-xs text-foreground-muted">
                  {caseStudy.readingTime}
                </span>
              ) : null}
            </div>
          ) : null}
          <h1 className="text-3xl font-semibold leading-[1.12] tracking-[-0.035em] text-foreground sm:text-5xl">
            {caseStudy.title}
          </h1>
        </div>
        <p className="prose-site max-w-3xl text-base leading-relaxed text-foreground-secondary sm:text-lg">
          {caseStudy.overview}
        </p>

        {(demoUrl || githubUrl) && (
          <div className="flex flex-wrap gap-3 pt-1">
            {demoUrl ? (
              <Button href={demoUrl} target="_blank" rel="noopener noreferrer">
                {caseStudy.demoLabel ?? "Demo"}
              </Button>
            ) : null}
            {githubUrl ? (
              <Button href={githubUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
                {caseStudy.githubLabel ?? "GitHub"}
              </Button>
            ) : null}
          </div>
        )}
      </header>

      {caseStudy.stats && caseStudy.stats.length > 0 ? (
        <section>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {caseStudy.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-border bg-background-muted/60 px-4 py-3"
              >
                <p className="text-xs text-foreground-muted">{stat.label}</p>
                <p className="mt-1 text-lg font-semibold text-foreground">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {hasStructuredCase ? (
        <section className="grid gap-4 md:grid-cols-2" aria-label="Context, Role, Action, Result, Evidence">
          {structuredSections.map((section, index) =>
            section ? (
              <div
                key={section.title}
                className={`rounded-xl border p-5 sm:p-6 ${
                  index === 4
                    ? "border-accent/40 bg-accent/5 md:col-span-2"
                    : "border-border bg-background-muted/35"
                }`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="font-mono text-xs text-accent">0{index + 1}</span>
                  <h2 className="text-sm font-semibold tracking-[0.04em] text-foreground">
                    {section.title}
                  </h2>
                </div>
                <CaseStudyContent section={section} />
              </div>
            ) : null,
          )}
        </section>
      ) : (
        <>
          {caseStudy.businessContext ? <CaseStudyBlock section={caseStudy.businessContext} /> : null}
          {caseStudy.myRole ? <CaseStudyBlock section={caseStudy.myRole} /> : null}
          {caseStudy.keyActivities ? <CaseStudyBlock section={caseStudy.keyActivities} /> : null}
          {caseStudy.quantifiedOutcomes ? <CaseStudyBlock section={caseStudy.quantifiedOutcomes} /> : null}
          {caseStudy.deliverables ? <CaseStudyBlock section={caseStudy.deliverables} /> : null}
        </>
      )}

      {deliverableImages.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-foreground-muted">
            {caseStudy.deliverables?.title ?? "Deliverables"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {deliverableImages.map((image) => (
              <DeliverableCard key={image.id} image={image} />
            ))}
          </div>
        </section>
      ) : null}

      <aside className="grid gap-3 md:grid-cols-2">
        {caseStudy.personalBoundary ? (
          <p className="rounded-lg border border-border bg-background-muted/50 p-4 text-sm leading-relaxed text-foreground-secondary sm:p-5">
            {caseStudy.personalBoundary}
          </p>
        ) : null}
        <p className="rounded-lg border border-border bg-background-muted/50 p-4 text-sm leading-relaxed text-foreground-secondary sm:p-5">
          {caseStudy.confidentialityNotice}
        </p>
      </aside>
    </article>
  );
}

function CaseStudyBlock({
  section,
}: {
  section: { title: string; body?: string; items?: string[] };
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-foreground-muted">
        {section.title}
      </h2>
      {section.body ? (
        <p className="text-sm leading-relaxed text-foreground-secondary">{section.body}</p>
      ) : null}
      {section.items && section.items.length > 0 ? (
        <ul className="space-y-2">
          {section.items.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-sm leading-relaxed text-foreground-secondary"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function CaseStudyContent({
  section,
}: {
  section: { body?: string; items?: string[] };
}) {
  return (
    <>
      {section.body ? (
        <p className="text-sm leading-relaxed text-foreground-secondary">{section.body}</p>
      ) : null}
      {section.items && section.items.length > 0 ? (
        <ul className="space-y-2.5">
          {section.items.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground-secondary">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

function DeliverableCard({ image }: { image: ProjectDeliverableImage }) {
  if (hasAsset(image.src)) {
    return (
      <figure className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="relative aspect-[4/3] bg-background-muted">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            loading="lazy"
            className="object-cover"
          />
        </div>
        <figcaption className="px-4 py-3 text-sm text-foreground-secondary">
          {image.label}
        </figcaption>
      </figure>
    );
  }

  return (
    <div className="flex aspect-[4/3] flex-col justify-center rounded-lg border border-dashed border-border bg-background-muted/60 p-5">
      <p className="text-sm font-medium text-foreground">{image.label}</p>
      <p className="mt-2 text-sm text-foreground-muted">{image.placeholderLabel}</p>
    </div>
  );
}
