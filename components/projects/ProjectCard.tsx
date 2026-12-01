import Link from "next/link";
import type { DiagramLabels, ProjectItem } from "@/types/content";
import { KindBadge } from "@/components/ui/KindBadge";
import { ProjectDiagram } from "@/components/diagrams/ProjectDiagram";
import { Reveal } from "@/components/ui/Reveal";

type ProjectRowProps = {
  item: ProjectItem;
  href: string;
  labels: DiagramLabels;
  viewLabel: string;
  roleLabel: string;
  index: number;
  headingLevel?: "h2" | "h3";
  showMeta?: boolean;
};

/**
 * One case per row: a short pitch on one side, the case's own diagram on a
 * navy panel on the other. Rows alternate sides on wide screens. The diagram
 * lights up step by step when it scrolls into view.
 */
export function ProjectRow({
  item,
  href,
  labels,
  viewLabel,
  roleLabel,
  index,
  headingLevel = "h3",
  showMeta = false,
}: ProjectRowProps) {
  const Heading = headingLevel;
  const flip = index % 2 === 1;
  return (
    <article className="group relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
        <KindBadge kind={item.kind} label={item.kindLabel} status={item.status} />
        <Heading className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
          <Link
            href={href}
            transitionTypes={["nav-forward"]}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {item.title}
          </Link>
        </Heading>
        <p className="mt-4 max-w-md text-base leading-relaxed text-foreground-secondary">{item.summary}</p>
        {showMeta ? (
          <p className="mt-4 text-sm text-foreground">
            <span className="font-semibold">{roleLabel}</span>
            {item.role}
            {item.period ? <span className="ml-2 text-foreground-muted">{item.period}</span> : null}
          </p>
        ) : null}
        <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          <span className="underline decoration-primary/30 underline-offset-4 transition-site group-hover:decoration-primary">
            {viewLabel}
          </span>
        </p>
      </div>

      <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`} aria-hidden="true">
        <div className="relative overflow-hidden rounded-[10px] bg-ink p-6 shadow-[0_30px_60px_-40px_rgba(10,26,49,0.7)] ring-1 ring-ink transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:shadow-[0_40px_70px_-40px_rgba(10,26,49,0.85)] group-hover:ring-ink-cyan/50 motion-reduce:transform-none sm:p-8">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "linear-gradient(rgba(143,176,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(143,176,255,0.06) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <Reveal steps className="relative">
            <ProjectDiagram diagram={item.diagram} labels={labels} variant="card" tone="ink" />
          </Reveal>
        </div>
      </div>
    </article>
  );
}
