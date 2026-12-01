"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import type { TableauContent, TableauDashboard } from "@/types/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";

type TableauSectionProps = {
  tableau: TableauContent;
};

export function TableauSection({ tableau }: TableauSectionProps) {
  const [active, setActive] = useState<TableauDashboard | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="tableau" aria-labelledby="tableau-title" className="border-y border-border bg-background-muted/40">
      <div className="container-site section-space">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            id="tableau-title"
            eyebrow={tableau.eyebrow}
            title={tableau.title}
            description={tableau.description}
          />
          <div className="flex shrink-0 flex-col gap-2 sm:items-end">
            <p className="text-sm text-foreground-secondary">
              <span className="font-medium text-foreground">{tableau.courseLabel}</span>
              <span className="mx-2 text-border-strong">·</span>
              {tableau.toolsLabel}
            </p>
            <Button href={tableau.downloadHref} variant="secondary" size="sm" download prefetch={false}>
              {tableau.downloadLabel}
            </Button>
          </div>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {tableau.dashboards.map((dashboard) => (
            <li key={dashboard.id} className="flex h-full flex-col overflow-hidden border border-border bg-surface">
              <button
                type="button"
                onClick={() => setActive(dashboard)}
                className="group relative block aspect-[14/9] w-full overflow-hidden border-b border-border bg-background text-left"
                aria-label={`${tableau.openImageLabel}: ${dashboard.title}`}
              >
                <Image
                  src={dashboard.image}
                  alt={dashboard.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 left-3 rounded-[3px] border border-border bg-surface/95 px-2 py-0.5 text-[0.6875rem] font-semibold text-foreground-muted backdrop-blur-sm">
                  {tableau.imageKindLabels[dashboard.imageKind]}
                </span>
              </button>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">{dashboard.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">{dashboard.summary}</p>
                <ul className="mt-4 space-y-1.5">
                  {dashboard.highlights.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-foreground">
                      <span className="mt-[0.55rem] h-px w-2.5 shrink-0 bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setActive(dashboard)}
                  className="mt-5 inline-flex min-h-10 items-center self-start text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                >
                  {tableau.openImageLabel}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-4 sm:p-8"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-auto rounded-[8px] bg-surface shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
              <div>
                <h3 id={titleId} className="text-lg font-semibold text-foreground">
                  {active.title}
                </h3>
                <p className="mt-0.5 text-sm text-foreground-muted">
                  {tableau.imageKindLabels[active.imageKind]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-[3px] border border-border text-foreground-secondary hover:border-foreground hover:text-foreground"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="relative aspect-[14/9] w-full bg-background-muted">
              <Image
                src={active.image}
                alt={active.title}
                fill
                sizes="96vw"
                className="object-contain"
                priority
              />
            </div>
            <p className="border-t border-border px-5 py-3 text-sm text-foreground-secondary">{active.summary}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
