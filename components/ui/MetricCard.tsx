type MetricCardProps = {
  label: string;
  value: string;
  hint?: string;
  className?: string;
  subdued?: boolean;
};

export function MetricCard({
  label,
  value,
  hint,
  className = "",
  subdued = false,
}: MetricCardProps) {
  return (
    <article
      className={[
        "business-card rounded-lg border border-border bg-surface p-5 transition-site",
        subdued ? "hover:border-border-strong" : "hover:border-border-strong",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-foreground-muted">
        {label}
      </p>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
        {value}
      </p>
      {hint ? (
        <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">{hint}</p>
      ) : null}
    </article>
  );
}
