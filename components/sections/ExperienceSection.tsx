"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ExperienceContent, ExperienceItem } from "@/types/content";
import { Tag } from "@/components/ui/Tag";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { prefersReducedMotion } from "@/lib/motion";

type ExperienceSectionProps = {
  experience: ExperienceContent;
  variant?: "homepage" | "full";
  homepageHighlightCount?: number;
  headingLevel?: "h1" | "h2";
};

const DEFAULT_HOMEPAGE_HIGHLIGHTS = 3;

export function ExperienceSection({
  experience,
  variant = "homepage",
  homepageHighlightCount = DEFAULT_HOMEPAGE_HIGHLIGHTS,
  headingLevel = "h2",
}: ExperienceSectionProps) {
  const displayedItems =
    variant === "homepage"
      ? experience.items.slice(0, experience.homepagePreviewCount)
      : experience.items;
  const timelineItems = experience.items;
  const itemHeadingLevel = headingLevel === "h1" ? "h2" : "h3";
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (variant !== "homepage" || prefersReducedMotion()) return;
    if (typeof window === "undefined" || window.innerWidth < 1024) return;

    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;

    const cards = root.querySelectorAll<HTMLElement>("[data-exp-card]");
    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.35, y: 28 },
          {
            opacity: 1,
            y: 0,
            ease: "power3.out",
            duration: 0.7,
            scrollTrigger: {
              trigger: card,
              start: "top 78%",
              end: "top 40%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, [variant, displayedItems.length]);

  return (
    <section id="experience" ref={rootRef} className="section-space scroll-mt-24">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionTitle
          eyebrow={experience.eyebrow}
          title={experience.title}
          description={experience.description}
          headingLevel={headingLevel}
        />
        {variant === "homepage" ? (
          <Button href={experience.viewAllHref} variant="secondary" size="sm" className="shrink-0">
            {experience.viewAllLabel}
          </Button>
        ) : null}
      </div>

      {variant === "homepage" ? (
        <div className="grid gap-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden lg:block">
            <ol className="sticky top-28 space-y-6 border-l border-border pl-4">
              {timelineItems.map((item, index) => (
                <li key={item.id} className="space-y-1">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-foreground-muted">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="text-sm font-medium text-foreground">{item.period}</p>
                  <p className="text-xs leading-snug text-foreground-secondary">
                    {item.project ?? item.organization}
                  </p>
                </li>
              ))}
            </ol>
          </aside>

          <ol className="space-y-8">
            {displayedItems.map((item, index) => (
              <li key={item.id} data-exp-card>
                <ExperienceCard
                  item={item}
                  index={index}
                  expandLabel={experience.expandLabel}
                  collapseLabel={experience.collapseLabel}
                  headingLevel={itemHeadingLevel}
                  highlightLimit={homepageHighlightCount}
                  compact
                />
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <ol className="space-y-8">
          {displayedItems.map((item, index) => (
            <li key={item.id}>
              <ExperienceCard
                item={item}
                index={index}
                expandLabel={experience.expandLabel}
                collapseLabel={experience.collapseLabel}
                headingLevel={itemHeadingLevel}
                highlightLimit={item.highlights.length}
              />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function ExperienceCard({
  item,
  index,
  expandLabel,
  collapseLabel,
  headingLevel,
  highlightLimit,
  compact = false,
}: {
  item: ExperienceItem;
  index: number;
  expandLabel: string;
  collapseLabel: string;
  headingLevel: "h2" | "h3";
  highlightLimit: number;
  compact?: boolean;
}) {
  const hasMore = item.highlights.length > highlightLimit;
  const visibleHighlights = item.highlights.slice(0, highlightLimit);
  const hiddenHighlights = item.highlights.slice(highlightLimit);
  const Heading = headingLevel;
  const evidence = extractEvidence(item.highlights);

  return (
    <article className="border border-border bg-surface p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1.5">
          <p className="font-mono text-[11px] tracking-[0.16em] text-primary">
            {String(index + 1).padStart(2, "0")}
            <span className="mx-2 text-border-strong">/</span>
            <span className="text-foreground-muted">{item.period}</span>
          </p>
          <Heading className="text-xl font-semibold tracking-tight text-foreground">
            {item.role}
          </Heading>
          <p className="text-sm font-medium text-deep-blue">{item.organization}</p>
          {item.clientName ? (
            <p className="text-sm text-foreground-muted">{item.clientName}</p>
          ) : null}
          {item.project ? (
            <p className="text-sm text-foreground-secondary">{item.project}</p>
          ) : null}
        </div>
        {item.location ? (
          <p className="shrink-0 text-sm text-foreground-muted sm:text-right">{item.location}</p>
        ) : null}
      </div>

      {evidence.length > 0 ? (
        <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-5 sm:grid-cols-3">
          {evidence.map((stat) => (
            <div key={stat.label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground-muted">
                {stat.label}
              </dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {!compact ? (
        <>
          <p className="prose-site mt-5 text-sm leading-relaxed text-foreground-secondary">
            {item.background}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
            {item.roleSummary}
          </p>
        </>
      ) : (
        <p className="mt-5 text-sm leading-relaxed text-foreground-secondary">{item.roleSummary}</p>
      )}

      {visibleHighlights.length > 0 ? (
        <ul className="mt-5 space-y-2.5">
          {visibleHighlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-3 text-sm leading-relaxed text-foreground-secondary"
            >
              <span className="mt-2 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {hasMore ? (
        <details className="group mt-3">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center text-sm font-medium text-primary transition-site hover:text-primary-hover">
            <span className="group-open:hidden">{expandLabel}</span>
            <span className="hidden group-open:inline">{collapseLabel}</span>
          </summary>
          <ul className="mt-2 space-y-2.5 pb-1">
            {hiddenHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-sm leading-relaxed text-foreground-secondary"
              >
                <span className="mt-2 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      {item.tags && item.tags.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

function extractEvidence(highlights: string[]) {
  const stats: Array<{ value: string; label: string }> = [];
  const patterns: Array<{ re: RegExp; label: string }> = [
    { re: /(\d+)\s*条/, label: "需求" },
    { re: /(\d+)\s*requirements?/i, label: "Requirements" },
    { re: /(\d+)\s*份/, label: "流程图" },
    { re: /(\d+)\s*(?:process\s*)?diagrams?/i, label: "Diagrams" },
    { re: /(\d+)\s*余?项\s*UAT/i, label: "UAT" },
    { re: /(\d+)\s*\+?\s*UAT/i, label: "UAT" },
    { re: /覆盖.*?([澳美香泰].{0,20})/, label: "区域" },
    { re: /(Australia|United States|Hong Kong|Thailand)/i, label: "Regions" },
  ];

  for (const highlight of highlights) {
    for (const pattern of patterns) {
      const m = highlight.match(pattern.re);
      if (!m) continue;
      const value = m[1];
      if (stats.some((s) => s.label === pattern.label)) continue;
      if (pattern.label === "区域" || pattern.label === "Regions") {
        if (!stats.some((s) => s.label === pattern.label)) {
          stats.push({ value: "4", label: pattern.label });
        }
      } else {
        stats.push({ value, label: pattern.label });
      }
      if (stats.length >= 3) return stats;
    }
  }

  return stats.slice(0, 3);
}
