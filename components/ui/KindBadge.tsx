import type { ProjectKind } from "@/types/content";

const kindStyles: Record<ProjectKind, { dot: string; text: string }> = {
  client: { dot: "bg-primary", text: "text-primary" },
  prototype: { dot: "bg-accent", text: "text-accent-ink" },
  simulation: { dot: "bg-foreground-muted", text: "text-foreground-secondary" },
};

type KindBadgeProps = {
  kind: ProjectKind;
  label: string;
  status?: string;
  className?: string;
};

/** Labels a project as client work, a personal prototype or a simulation. */
export function KindBadge({ kind, label, status, className = "" }: KindBadgeProps) {
  const style = kindStyles[kind];
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] font-semibold ${className}`.trim()}>
      <span className={`inline-flex items-center gap-2 ${style.text}`}>
        <span className={`h-2 w-2 rounded-full ${style.dot}`} aria-hidden="true" />
        {label}
      </span>
      {status ? (
        <span className="rounded-[3px] border border-border-strong px-1.5 py-px text-xs font-medium text-foreground-secondary">
          {status}
        </span>
      ) : null}
    </p>
  );
}
