import Link from "next/link";
import type { Locale } from "@/types";
import type { SkillLevel, SkillsContent } from "@/types/content";
import { getPortfolioForSkill } from "@/content/portfolio";
import { SectionTitle } from "@/components/ui/SectionTitle";

type SkillsSectionProps = {
  locale: Locale;
  skills: SkillsContent;
};

const levelDot: Record<SkillLevel, string> = {
  practice: "bg-primary",
  prototype: "bg-accent",
  working: "border border-foreground-muted bg-transparent",
};

const levelRail: Record<SkillLevel, string> = {
  practice: "border-primary",
  prototype: "border-accent",
  working: "border-border-strong",
};

const levelChip: Record<SkillLevel, string> = {
  practice: "bg-primary/10 text-primary",
  prototype: "bg-accent-soft text-accent-ink",
  working: "bg-background-muted text-foreground-muted",
};

function LevelDot({ level }: { level: SkillLevel }) {
  return <span className={`inline-block h-2 w-2 shrink-0 rounded-full ${levelDot[level]}`} aria-hidden="true" />;
}

/**
 * Skill names first; where each was used opens on demand, so the section
 * reads as a quick map rather than a wall of text.
 * Level chips + left rail make usage depth visible without opening every item.
 */
export function SkillsSection({ locale, skills }: SkillsSectionProps) {
  const levels: SkillLevel[] = ["practice", "prototype", "working"];
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-border bg-surface">
      <div className="container-site section-space">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle id="skills-title" title={skills.title} description={skills.description} />
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-foreground-secondary lg:justify-end">
            <span className="sr-only">{skills.levelLegend}</span>
            {levels.map((level) => (
              <span
                key={level}
                className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ${levelChip[level]}`}
              >
                <LevelDot level={level} />
                {skills.levelLabels[level]}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((group) => (
              <div key={group.id}>
                <h3 className="border-b-2 border-foreground pb-3 text-base font-semibold text-foreground">{group.title}</h3>
                <ul className="divide-y divide-border">
                  {group.items.map((item) => {
                    const samples = getPortfolioForSkill(item.id);
                    return (
                      <li key={item.id}>
                        <details className={`smooth group border-l-2 pl-3 ${levelRail[item.level]}`}>
                          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2.5 py-2 text-[0.9375rem] font-medium text-foreground transition-site hover:text-primary">
                            <LevelDot level={item.level} />
                            <span className="flex-1">{item.name}</span>
                            <span className="sr-only"> — {skills.levelLabels[item.level]}</span>
                            <svg
                              aria-hidden="true"
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              className="shrink-0 text-foreground-muted transition-transform duration-300 group-open:rotate-45"
                            >
                              <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                          </summary>
                          <div className="pb-4 pr-4">
                            <p className="text-sm leading-relaxed text-foreground-secondary">{item.evidence}</p>
                            {item.links?.length || samples.length ? (
                              <p className="mt-1.5 flex flex-wrap gap-x-4 text-sm font-medium">
                                {item.links?.map((link) => (
                                  <Link
                                    key={link.href}
                                    href={link.href}
                                    className="inline-flex min-h-10 items-center text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                                  >
                                    {link.label}
                                  </Link>
                                ))}
                                {samples.map((sample) => (
                                  <a
                                    key={sample.id}
                                    href={sample.href}
                                    className="inline-flex min-h-10 items-center text-accent-ink underline underline-offset-4"
                                    {...(sample.href.startsWith("http")
                                      ? { target: "_blank", rel: "noopener noreferrer" }
                                      : {})}
                                  >
                                    {skills.samplesLabel}: {sample.title[locale]} ({sample.format})
                                  </a>
                                ))}
                              </p>
                            ) : null}
                          </div>
                        </details>
                      </li>
                    );
                  })}
                </ul>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}
