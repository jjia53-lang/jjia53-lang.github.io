import Link from "next/link";
import type { Locale } from "@/types";
import type { ProjectCaseStudy, ProjectsPageContent } from "@/types/content";
import { optionalUrl } from "@/lib/content";
import { KindBadge } from "@/components/ui/KindBadge";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { ProjectDiagram } from "@/components/diagrams/ProjectDiagram";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { JimuRagDemo } from "@/components/demos/JimuRagDemo";

type ProjectCaseStudyViewProps = {
  locale: Locale;
  caseStudy: ProjectCaseStudy;
  page: ProjectsPageContent;
  previous: ProjectCaseStudy;
  next: ProjectCaseStudy;
  resumePdf: string | null;
  resumeLabel: string;
  email: string;
};

export function ProjectCaseStudyView({
  locale,
  caseStudy,
  page,
  previous,
  next,
  resumePdf,
  resumeLabel,
  email,
}: ProjectCaseStudyViewProps) {
  const demoUrl = optionalUrl(caseStudy.demoUrl);
  const githubUrl = optionalUrl(caseStudy.githubUrl);

  return (
    <article className="fade-up">
      <Link
        href={`/${locale}/projects/`}
        transitionTypes={["nav-back"]}
        className="group inline-flex min-h-11 items-center gap-2 text-sm text-foreground-secondary transition-site hover:text-foreground"
      >
        <span aria-hidden="true" className="inline-block transition-transform motion-safe:group-hover:-translate-x-1">
          ←
        </span>
        {page.backLabel}
      </Link>

      <header className="mt-4 border-b border-border pb-10">
        <KindBadge kind={caseStudy.kind} label={caseStudy.kindLabel} status={caseStudy.status} />
        <h1 className="mt-4 max-w-4xl text-[2rem] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-5xl">
          {caseStudy.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-foreground-secondary sm:text-lg">
          {caseStudy.overview}
        </p>
        <dl className={`mt-8 grid gap-px overflow-hidden border border-border bg-border ${caseStudy.facts.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
          {caseStudy.facts.map((fact) => (
            <div key={fact.label} className="bg-surface p-4">
              <dt className="text-xs font-semibold text-foreground-muted">{fact.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
        {demoUrl || githubUrl || caseStudy.slug === "jimu-claw" ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {caseStudy.slug === "jimu-claw" ? (
              <Button href="#demo" variant="secondary">
                {page.offlineDemoLabel}
              </Button>
            ) : null}
            {demoUrl ? (
              <Button href={demoUrl} target="_blank" rel="noopener noreferrer">
                {page.demoLabel} ↗
              </Button>
            ) : null}
            {githubUrl ? (
              <Button href={githubUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
                {page.githubLabel} ↗
              </Button>
            ) : null}
          </div>
        ) : null}
      </header>

      <section
        aria-label={page.snapshotTitle}
        className="mt-8 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3"
      >
        {(
          [
            { label: page.snapshotProblemLabel, body: caseStudy.snapshot.problem },
            { label: page.snapshotRoleLabel, body: caseStudy.snapshot.role },
            { label: page.snapshotResultLabel, body: caseStudy.snapshot.result },
          ] as const
        ).map((item) => (
          <div key={item.label} className="bg-surface p-5">
            <p className="text-xs font-semibold tracking-wide text-accent-ink">{item.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-[0.9375rem]">{item.body}</p>
          </div>
        ))}
      </section>

      {caseStudy.stats?.length ? (
        <section aria-label={caseStudy.statsTitle} className="border-b border-border py-8">
          {caseStudy.statsTitle ? (
            <p className="mb-4 text-sm font-semibold text-foreground-secondary">{caseStudy.statsTitle}</p>
          ) : null}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
            {caseStudy.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col border-l-2 border-accent pl-4">
                <dt className="order-2 mt-1 text-sm font-medium leading-snug text-foreground">{stat.label}</dt>
                <dd className="order-1 text-3xl font-semibold tracking-tight text-foreground tabular sm:text-4xl">
                  <CountUp value={stat.value} />
                </dd>
                {stat.note ? <dd className="order-3 mt-1 text-xs leading-snug text-foreground-muted">{stat.note}</dd> : null}
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <figure className="mt-10 border border-border bg-surface p-5 sm:p-7">
        <figcaption className="mb-6">
          <p className="text-lg font-semibold text-foreground">{caseStudy.diagram.title}</p>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-foreground-secondary">{caseStudy.diagram.caption}</p>
        </figcaption>
        <Reveal steps>
          <ProjectDiagram diagram={caseStudy.diagram.key} labels={caseStudy.diagram.labels} />
        </Reveal>
      </figure>

      {caseStudy.slug === "jimu-claw" ? (
        <div className="mt-10">
          <JimuRagDemo locale={locale} />
        </div>
      ) : null}

      <div className="mt-14 grid gap-10 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label={page.tocLabel} className="hidden lg:block">
          <div className="sticky top-24">
            <p className="text-xs font-semibold text-foreground-muted">{page.tocLabel}</p>
            <ol className="mt-3 space-y-1 border-l border-border">
              {caseStudy.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-foreground-secondary transition-site hover:border-foreground hover:text-foreground"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-3xl space-y-12">
          {caseStudy.sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
              <h2 id={`${section.id}-title`} className="flex items-baseline gap-3 text-xl font-semibold text-foreground sm:text-2xl">
                <span className="text-sm font-medium text-accent-ink tabular">{String(index + 1).padStart(2, "0")}</span>
                {section.title}
              </h2>
              {section.body ? (
                <p className="mt-4 text-base leading-[1.85] text-foreground-secondary">{section.body}</p>
              ) : null}
              {section.items?.length ? (
                <ul className="mt-4 space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-base leading-[1.75] text-foreground-secondary">
                      <span className="mt-[0.8rem] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.note ? (
                <p className="mt-5 border-l-2 border-deep-blue bg-surface px-4 py-3 text-sm leading-relaxed text-foreground">
                  {section.note}
                </p>
              ) : null}
            </section>
          ))}

          {caseStudy.tools?.length ? (
            <section aria-labelledby="tools-title">
              <h2 id="tools-title" className="text-sm font-semibold text-foreground-muted">
                {page.toolsLabel}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {caseStudy.tools.map((tool) => (
                  <li key={tool}>
                    <Tag>{tool}</Tag>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <aside className="grid gap-3 md:grid-cols-2">
            <div className="border border-border bg-surface p-5">
              <p className="text-sm font-semibold text-foreground">{page.boundaryTitle}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">{caseStudy.boundary}</p>
            </div>
            <div className="border border-border bg-surface p-5">
              <p className="text-sm font-semibold text-foreground">{page.confidentialityTitle}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">{caseStudy.confidentiality}</p>
            </div>
          </aside>
        </div>
      </div>

      <nav aria-label={page.caseNavLabel} className="mt-16 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
        {[
          { label: page.previousLabel, item: previous, type: "nav-back", align: "" },
          { label: page.nextLabel, item: next, type: "nav-forward", align: "sm:text-right" },
        ].map(({ label, item, type, align }) => (
          <Link
            key={label}
            href={`/${locale}/projects/${item.slug}/`}
            transitionTypes={[type]}
            className={`group block bg-surface p-5 transition-site hover:bg-surface-elevated sm:p-6 ${align}`}
          >
            <p className="text-xs font-semibold text-foreground-muted">
              {type === "nav-back" ? "← " : ""}
              {label}
              {type === "nav-forward" ? " →" : ""}
            </p>
            <p className="mt-1.5 font-semibold text-foreground group-hover:text-primary">{item.title}</p>
            <p className="mt-0.5 text-sm text-foreground-secondary">{item.kindLabel}</p>
          </Link>
        ))}
      </nav>

      <section className="mt-10 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold text-foreground">{page.ctaTitle}</p>
          <p className="mt-1 text-sm text-foreground-secondary">{page.ctaBody}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {resumePdf ? (
            <Button href={resumePdf} variant="secondary" size="sm" download prefetch={false}>
              {resumeLabel}
            </Button>
          ) : null}
          <Button href={`mailto:${email}`} size="sm" prefetch={false}>
            {email}
          </Button>
        </div>
      </section>
    </article>
  );
}
