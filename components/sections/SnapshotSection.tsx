import type { MetricsContent } from "@/types/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

type SnapshotSectionProps = {
  metrics: MetricsContent;
};

const PRIMARY_IDS = new Set(["sap", "global", "bridge"]);

export function SnapshotSection({ metrics }: SnapshotSectionProps) {
  const primary = metrics.items.filter((item) => PRIMARY_IDS.has(item.id));
  const secondary = metrics.items.filter((item) => !PRIMARY_IDS.has(item.id));

  return (
    <section id="snapshot" className="section-space scroll-mt-24" aria-labelledby="snapshot-title">
      {metrics.title ? (
        <Reveal>
          <SectionTitle
            eyebrow={metrics.eyebrow}
            title={metrics.title}
            className="mb-10"
          />
        </Reveal>
      ) : null}
      <span id="snapshot-title" className="sr-only">
        {metrics.title}
      </span>

      <div className="grid gap-6 lg:grid-cols-3">
        {primary.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.08}>
            <article className="flex h-full flex-col border-t border-foreground pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                {item.label}
              </p>
              <p className="mt-4 text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
                <AnimatedCounter value={item.value} />
              </p>
              {item.hint ? (
                <p className="mt-3 text-sm leading-relaxed text-foreground-secondary">
                  {item.hint}
                </p>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>

      {secondary.length > 0 ? (
        <div className="mt-10 grid gap-4 border-t border-border pt-8 sm:grid-cols-3">
          {secondary.map((item, index) => (
            <Reveal key={item.id} delay={0.12 + index * 0.05}>
              <article className="space-y-1.5">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-foreground-muted">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-foreground">{item.value}</p>
                {item.hint ? (
                  <p className="text-sm leading-relaxed text-foreground-secondary">{item.hint}</p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      ) : null}
    </section>
  );
}
