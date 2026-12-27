import Link from "next/link";
import type { EvidenceStat, ExperienceContent, ExperienceItem } from "@/types/content";
import { Tag } from "@/components/ui/Tag";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type ExperienceSectionProps = {
  experience: ExperienceContent;
  variant?: "homepage" | "full";
};

export function ExperienceSection({ experience, variant = "homepage" }: ExperienceSectionProps) {
  if (variant === "full") {
    return (
      <section aria-labelledby="experience-title" className="space-y-10">
        <SectionTitle
          id="experience-title"
          headingLevel="h1"
          eyebrow={experience.eyebrow}
          title={experience.pageTitle}
          description={experience.pageDescription}
        />
        <ol className="space-y-6">
          {experience.items.map((item) => (
            <li key={item.id} id={item.id} className="scroll-mt-24">
              <ExperienceDetail item={item} experience={experience} />
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section id="experience" aria-labelledby="experience-title" className="section-space">
      <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionTitle
          id="experience-title"
          eyebrow={experience.eyebrow}
          title={experience.title}
          description={experience.description}
        />
        <Button href={experience.viewAllHref} variant="secondary" size="sm" className="shrink-0 self-start sm:self-auto">
          {experience.viewAllLabel}
        </Button>
      </div>
      <div className="relative">
        {/* Timeline rail; the inner bar fills as the list scrolls past. */}
        <span aria-hidden="true" className="absolute bottom-2 left-[0.3125rem] top-2 w-px bg-border sm:left-[11.3125rem]" />
        <span aria-hidden="true" className="timeline-fill absolute bottom-2 left-[0.3125rem] top-2 w-px bg-primary sm:left-[11.3125rem]" />
        <ol className="space-y-2">
          {experience.items.map((item, index) => {
            const stat = item.evidence?.[0];
            return (
              <li key={item.id}>
                <Reveal delay={index * 40}>
                  <article className="group relative grid gap-1 rounded-[8px] py-5 pl-8 pr-2 transition-site hover:bg-surface sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:gap-10 sm:pl-0 sm:pr-5">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[1.85rem] h-[0.6875rem] w-[0.6875rem] rounded-full border-2 border-primary bg-background sm:left-[10.8125rem]"
                    />
                    <p className="text-sm text-foreground-muted tabular sm:pl-5 sm:pt-1">{item.period}</p>
                    <div className="sm:pl-4">
                      <h3 className="text-lg font-semibold leading-snug text-foreground">
                        <Link
                          href={item.caseHref ?? `${experience.viewAllHref}#${item.id}`}
                          transitionTypes={["nav-forward"]}
                          className="after:absolute after:inset-0 after:content-['']"
                        >
                          {item.organization}
                        </Link>
                      </h3>
                      <p className="mt-0.5 text-sm text-foreground-secondary">{item.role}</p>
                      {/* Skip project line when a case study already covers it on the homepage. */}
                      {item.project && !item.caseHref ? (
                        <p className="mt-0.5 text-sm text-foreground-muted">{item.project}</p>
                      ) : null}
                      {item.caseHref ? (
                        <p className="mt-0.5 text-xs font-medium text-primary">{experience.caseLinkLabel} →</p>
                      ) : null}
                    </div>
                    {stat ? (
                      <p className="mt-2 flex items-baseline gap-2 sm:mt-0 sm:block sm:text-right">
                        <span className="text-2xl font-semibold tracking-tight text-foreground tabular">{stat.value}</span>
                        <span className="block text-xs text-foreground-secondary sm:mt-0.5">{stat.label}</span>
                      </p>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function EvidenceList({ evidence, inline = false }: { evidence: EvidenceStat[]; inline?: boolean }) {
  return (
    <dl className={inline ? "grid grid-cols-2 gap-4 sm:grid-cols-3" : "grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-2.5"}>
      {evidence.map((stat) => (
        <div
          key={stat.label}
          className={inline ? "flex flex-col-reverse" : "flex flex-col-reverse lg:flex-row-reverse lg:items-baseline lg:justify-end lg:gap-3"}
        >
          <dt className="mt-0.5 text-xs leading-snug text-foreground-secondary">{stat.label}</dt>
          <dd className="text-xl font-semibold text-foreground tabular lg:min-w-[4.5rem]">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ExperienceDetail({ item, experience }: { item: ExperienceItem; experience: ExperienceContent }) {
  return (
    <article className="border border-border bg-surface p-5 sm:p-8">
      <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-[0.8125rem] text-foreground-muted tabular">
            {item.period}
            {item.location ? ` · ${item.location}` : ""}
          </p>
          <h2 className="mt-2 text-xl font-semibold leading-snug text-foreground sm:text-2xl">{item.organization}</h2>
          <p className="mt-1 text-[0.9375rem] font-medium text-deep-blue">
            {item.role}
            {item.employment ? <span className="ml-2 text-sm font-normal text-foreground-muted">{item.employment}</span> : null}
          </p>
          {item.project ? <p className="mt-0.5 text-sm text-foreground-secondary">{item.project}</p> : null}
        </div>
        {item.caseHref ? (
          <Button href={item.caseHref} variant="secondary" size="sm" className="shrink-0 self-start" transitionTypes={["nav-forward"]}>
            {experience.caseLinkLabel} →
          </Button>
        ) : null}
      </header>

      {item.evidence?.length ? (
        <div className="border-b border-border py-5">
          <EvidenceList evidence={item.evidence} inline />
        </div>
      ) : null}

      <div className={item.background ? "grid gap-6 pt-5 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10" : "pt-5"}>
        {item.background ? <div>
          <h3 className="text-xs font-semibold text-foreground-muted">{experience.backgroundLabel}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">{item.background}</p>
        </div> : null}
        <div>
          <h3 className="text-xs font-semibold text-foreground-muted">{experience.contributionsLabel}</h3>
          <ul className="mt-2 space-y-2.5">
            {item.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-[0.9375rem] leading-relaxed text-foreground">
                <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          {item.tags?.length ? (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </article>
  );
}
