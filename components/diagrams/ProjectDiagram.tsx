import type { CSSProperties, ReactNode } from "react";
import type { DiagramKey, DiagramLabels } from "@/types/content";

/**
 * Information diagrams for case studies, built from HTML so text stays
 * readable, translatable and reflows on small screens.
 * Elements carry `data-step` so a surrounding <Reveal steps> can light them up
 * in reading order — the animation follows the flow the diagram describes.
 */
type ProjectDiagramProps = {
  diagram: DiagramKey;
  labels: DiagramLabels;
  variant?: "full" | "card";
  tone?: "light" | "ink";
};

export function ProjectDiagram({ diagram, labels, variant = "full", tone = "light" }: ProjectDiagramProps) {
  const l = (key: string) => labels[key] ?? key;
  const props = { l, tone };
  if (diagram === "fsl-governance") {
    return variant === "card" ? <FslCard {...props} /> : <FslFull {...props} />;
  }
  if (diagram === "jimu-architecture") {
    return variant === "card" ? <JimuCard {...props} /> : <JimuFull {...props} />;
  }
  return variant === "card" ? <E2eCard {...props} /> : <E2eFull {...props} />;
}

type P = { l: (key: string) => string; tone: "light" | "ink" };

function step(index: number) {
  return { "data-step": "", style: { "--step": index } as CSSProperties };
}

/* ---------- primitives ---------- */

const nodeTones = {
  light: {
    default: "border-border-strong bg-surface text-foreground",
    strong: "border-deep-blue bg-deep-blue text-white",
    muted: "border-dashed border-border-strong bg-transparent text-foreground",
    sub: "text-foreground-secondary",
    arrow: "text-foreground-muted",
    chip: "bg-background-muted text-foreground",
  },
  ink: {
    default: "border-white/15 bg-white/[0.04] text-ink-text",
    strong: "border-ink-cyan/60 bg-ink-cyan/15 text-white",
    muted: "border-dashed border-white/25 bg-transparent text-ink-text",
    sub: "text-ink-muted",
    arrow: "text-ink-muted",
    chip: "bg-white/[0.06] text-ink-text",
  },
} as const;

function Node({
  title,
  sub,
  kind = "default",
  tone,
  className = "",
  children,
}: {
  title: string;
  sub?: string;
  kind?: "default" | "strong" | "muted";
  tone: P["tone"];
  className?: string;
  children?: ReactNode;
}) {
  const t = nodeTones[tone];
  return (
    <div className={`rounded-[6px] border px-3 py-2.5 ${t[kind]} ${className}`.trim()}>
      <p className="text-sm font-semibold leading-snug">{title}</p>
      {sub ? <p className={`mt-1 text-xs leading-snug ${kind === "strong" ? "opacity-80" : t.sub}`}>{sub}</p> : null}
      {children}
    </div>
  );
}

/** → when laid out in a row, ↓ when stacked. */
function Arrow({ tone, breakpoint = "md", index }: { tone: P["tone"]; breakpoint?: "md" | "lg"; index: number }) {
  const horizontal = breakpoint === "md" ? "md:flex" : "lg:flex";
  const vertical = breakpoint === "md" ? "md:hidden" : "lg:hidden";
  const color = nodeTones[tone].arrow;
  return (
    <span aria-hidden="true" {...step(index)} className={`flex shrink-0 items-center justify-center ${color}`}>
      <svg width="22" height="12" viewBox="0 0 22 12" fill="none" className={`hidden ${horizontal}`}>
        <path d="M0 6h19M15 1l5 5-5 5" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      <svg width="12" height="16" viewBox="0 0 12 16" fill="none" className={vertical}>
        <path d="M6 0v13M1 9l5 5 5-5" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    </span>
  );
}

function RowLabel({ children, tone }: { children: ReactNode; tone: P["tone"] }) {
  return <p className={`mb-2 text-xs font-semibold ${nodeTones[tone].sub}`}>{children}</p>;
}

/* ---------- FSL governance ---------- */

function FslFull({ l, tone }: P) {
  const t = nodeTones[tone];
  const steps: Array<{ key: string; width: string; node: ReactNode }> = [
    {
      key: "inputs",
      width: "lg:w-[17%]",
      node: (
        <Node title={l("inputs")} kind="muted" tone={tone} className="h-full">
          <ul className={`mt-2 space-y-1 text-xs ${t.sub}`}>
            <li>{l("in1")}</li>
            <li>{l("in2")}</li>
            <li>{l("in3")}</li>
          </ul>
        </Node>
      ),
    },
    { key: "ledger", width: "lg:w-[18%]", node: <Node title={l("ledger")} sub={l("ledgerSub")} tone={tone} className="h-full" /> },
    {
      key: "togaf",
      width: "lg:w-[24%]",
      node: (
        <Node title={l("togaf")} tone={tone} className="h-full">
          <ul className="mt-2 grid grid-cols-2 gap-1 text-xs">
            {["d1", "d2", "d3", "d4"].map((key) => (
              <li key={key} className={`rounded-[4px] px-2 py-1 text-center ${t.chip}`}>
                {l(key)}
              </li>
            ))}
          </ul>
        </Node>
      ),
    },
    { key: "review", width: "lg:w-[17%]", node: <Node title={l("review")} sub={l("reviewSub")} tone={tone} className="h-full" /> },
    {
      key: "out",
      width: "lg:w-[18%]",
      node: (
        <Node title={l("out")} sub={l("outSub")} kind="strong" tone={tone} className="h-full">
          <p className="mt-2 text-2xl font-semibold tabular">23</p>
        </Node>
      ),
    },
  ];
  return (
    <div className="space-y-6">
      <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-2">
        {steps.map((item, index) => (
          <li key={item.key} className="contents">
            {index > 0 ? <Arrow tone={tone} breakpoint="lg" index={index * 2 - 1} /> : null}
            <div className={item.width} {...step(index * 2)}>
              {item.node}
            </div>
          </li>
        ))}
      </ol>

      <div className={`grid gap-4 border-t pt-5 md:grid-cols-2 ${tone === "ink" ? "border-white/10" : "border-border"}`}>
        <div {...step(9)}>
          <RowLabel tone={tone}>{l("snapshots")}</RowLabel>
          <SnapshotRow l={l} tone={tone} />
        </div>
        <div {...step(10)}>
          <RowLabel tone={tone}>{l("cadence")}</RowLabel>
          <ol className="flex flex-wrap items-center gap-1.5 text-xs">
            {["c1", "c2", "c3"].map((key) => (
              <li key={key} className="rounded-[4px] bg-accent-soft px-2 py-1 text-foreground">
                {l(key)}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function SnapshotRow({ l, tone }: P) {
  const t = nodeTones[tone];
  return (
    <ol className="flex flex-wrap items-center gap-1.5 text-xs tabular">
      {["snap1", "snap2", "snap3"].map((key, index) => (
        <li key={key} className="flex items-center gap-1.5">
          {index > 0 ? <span className={t.arrow} aria-hidden="true">›</span> : null}
          <span
            className={
              index === 2
                ? `rounded-[4px] border px-2 py-1 ${t.strong}`
                : `rounded-[4px] border px-2 py-1 ${t.default}`
            }
          >
            {l(key)}
          </span>
        </li>
      ))}
    </ol>
  );
}

function FslCard({ l, tone }: P) {
  const t = nodeTones[tone];
  const steps = [
    { key: "inputs", sub: [l("in1"), l("in2"), l("in3")].join(" / ") },
    { key: "ledger", sub: l("ledgerSub") },
    { key: "togaf", sub: ["d1", "d2", "d3", "d4"].map(l).join(" / ") },
    { key: "review", sub: l("reviewSub") },
  ];
  const rail = tone === "ink" ? "before:bg-white/20" : "before:bg-border-strong";
  const dot = tone === "ink" ? "border-white/40 bg-ink" : "border-border-strong bg-surface";
  return (
    <div className="space-y-4">
      <ol className={`relative space-y-3 before:absolute before:bottom-6 before:left-[0.4375rem] before:top-3 before:w-px ${rail}`}>
        {steps.map((item, index) => (
          <li key={item.key} {...step(index)} className="relative grid grid-cols-[1rem_minmax(0,1fr)] gap-3 text-xs">
            <span className={`relative z-[1] mt-1 h-[0.875rem] w-[0.875rem] rounded-full border ${dot}`} />
            <span>
              <span className={`block text-sm font-semibold ${tone === "ink" ? "text-ink-text" : "text-foreground"}`}>{l(item.key)}</span>
              <span className={t.sub}>{item.sub}</span>
            </span>
          </li>
        ))}
        <li {...step(4)} className="relative grid grid-cols-[1rem_minmax(0,1fr)] gap-3">
          <span className="relative z-[1] mt-2 h-[0.875rem] w-[0.875rem] rounded-full bg-ink-cyan" />
          <span className={`flex items-baseline gap-2 rounded-[6px] border px-3 py-2 ${t.strong}`}>
            <span className="text-xl font-semibold tabular">23</span>
            <span className="text-sm font-semibold">{l("out")}</span>
          </span>
        </li>
      </ol>
      <div {...step(5)}>
        <SnapshotRow l={l} tone={tone} />
      </div>
    </div>
  );
}

/* ---------- JIMU Claw architecture ---------- */

function Lane({
  title,
  steps,
  tone,
  offset,
}: {
  title: string;
  steps: Array<{ title: string; sub?: string; strong?: boolean }>;
  tone: P["tone"];
  offset: number;
}) {
  return (
    <div>
      <RowLabel tone={tone}>{title}</RowLabel>
      <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
        {steps.map((item, index) => (
          <li key={item.title} className="contents">
            {index > 0 ? <Arrow tone={tone} index={offset + index * 2 - 1} /> : null}
            <div className="md:flex-1" {...step(offset + index * 2)}>
              <Node title={item.title} sub={item.sub} kind={item.strong ? "strong" : "default"} tone={tone} className="h-full" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function JimuFull({ l, tone }: P) {
  return (
    <div className="space-y-5">
      <Lane
        tone={tone}
        offset={0}
        title={l("laneA")}
        steps={[
          { title: l("a1"), sub: l("a1sub") },
          { title: l("a2"), sub: l("a2sub") },
          { title: l("a3"), strong: true },
        ]}
      />
      <Lane
        tone={tone}
        offset={2}
        title={l("laneB")}
        steps={[
          { title: l("b1") },
          { title: l("b2"), sub: l("b2sub") },
          { title: l("b3"), sub: l("b3sub"), strong: true },
        ]}
      />
      <div {...step(7)} className="rounded-[6px] border border-accent/50 bg-accent-soft p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-accent-ink">{l("controls")}</p>
          <p className="text-xs text-foreground-secondary">{l("cross")}</p>
        </div>
        <ol className="mt-2 grid gap-1.5 text-sm sm:grid-cols-3">
          {["k1", "k2", "k3"].map((key) => (
            <li key={key} className="rounded-[4px] bg-surface px-2.5 py-1.5 font-medium text-foreground">
              {l(key)}
            </li>
          ))}
        </ol>
      </div>
      <p {...step(8)} className="text-xs font-semibold text-foreground-secondary">
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" aria-hidden="true" />
        {l("status")}
      </p>
    </div>
  );
}

function JimuCard({ l, tone }: P) {
  const t = nodeTones[tone];
  const row = (label: string, items: string[], offset: number) => (
    <div className="space-y-2">
      <p className={`text-xs font-semibold ${t.sub}`}>{label}</p>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        {items.map((item, index) => (
          <li key={item} {...step(offset + index)} className="flex items-center gap-1.5">
            {index > 0 ? <span className={t.arrow} aria-hidden="true">›</span> : null}
            <span className={`rounded-[4px] border px-2 py-1 ${index === items.length - 1 ? t.strong : t.default}`}>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
  return (
    <div className="space-y-4">
      {row(l("laneA"), [l("a1"), l("a2"), l("a3")], 0)}
      {row(l("laneB"), [l("b1"), l("b2"), l("b3")], 3)}
      <p {...step(6)} className={`flex flex-wrap gap-1.5 text-xs ${t.sub}`}>
        {["k1", "k2", "k3"].map((key) => (
          <span key={key} className="rounded-[4px] border border-ink-cyan/40 px-2 py-1">
            {l(key)}
          </span>
        ))}
      </p>
    </div>
  );
}

/* ---------- SAP end-to-end simulation ---------- */

function E2eFull({ l, tone }: P) {
  const t = nodeTones[tone];
  const chain = ["p1", "p2", "p3", "p4", "p5"];
  return (
    <div className="space-y-5">
      <div>
        <RowLabel tone={tone}>{l("chain")}</RowLabel>
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {chain.map((key, index) => (
            <li
              key={key}
              {...step(index)}
              className={`rounded-[6px] border px-3 py-2 text-sm font-semibold ${index === chain.length - 1 ? t.strong : t.default}`}
            >
              {l(key)}
            </li>
          ))}
        </ol>
      </div>
      <div className="grid items-stretch gap-2 md:grid-cols-[1fr_auto_1fr]">
        <div {...step(5)}>
          <Node title={l("entityA")} sub={l("entitySub")} tone={tone} className="h-full" />
        </div>
        <div {...step(6)} className="flex flex-col items-center justify-center rounded-[6px] border border-accent/50 bg-accent-soft px-4 py-2.5 text-center">
          <p className="text-sm font-semibold text-foreground">⇄ {l("ic")}</p>
          <p className="mt-1 text-xs text-foreground-secondary">{l("icSub")}</p>
        </div>
        <div {...step(7)}>
          <Node title={l("entityB")} sub={l("entitySub")} tone={tone} className="h-full" />
        </div>
      </div>
      <div {...step(8)}>
        <Node title={l("close")} kind="muted" tone={tone} />
      </div>
    </div>
  );
}

function E2eCard({ l, tone }: P) {
  const t = nodeTones[tone];
  return (
    <div className="space-y-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        {["p1", "p2", "p3", "p4", "p5"].map((key, index) => (
          <li key={key} {...step(index)} className="flex items-center gap-1.5">
            {index > 0 ? <span className={t.arrow} aria-hidden="true">›</span> : null}
            <span className={`rounded-[4px] border px-2 py-1 ${index === 4 ? t.strong : t.default}`}>{l(key)}</span>
          </li>
        ))}
      </ol>
      <div {...step(5)} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs">
        <span className={`rounded-[4px] border px-2 py-2 text-center ${t.default}`}>{l("entityA")}</span>
        <span className="rounded-[4px] border border-ink-cyan/40 px-2 py-2 text-center text-ink-cyan">⇄ {l("ic")}</span>
        <span className={`rounded-[4px] border px-2 py-2 text-center ${t.default}`}>{l("entityB")}</span>
      </div>
      <p {...step(6)} className={`text-xs ${t.sub}`}>{l("close")}</p>
    </div>
  );
}
