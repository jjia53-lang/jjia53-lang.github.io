import type { ReactNode } from "react";

type TagTone = "neutral" | "accent" | "primary" | "ink";

const toneClasses: Record<TagTone, string> = {
  neutral: "bg-background-muted text-foreground-secondary border-border",
  accent: "bg-accent-soft text-deep-blue border-transparent",
  primary: "bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] text-primary border-transparent",
  ink: "bg-white/[0.06] text-ink-muted border-white/10",
};

type TagProps = {
  children: ReactNode;
  tone?: TagTone;
  className?: string;
};

export function Tag({ children, tone = "neutral", className = "" }: TagProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-[3px] border px-2 py-0.5 text-xs font-medium leading-5",
        toneClasses[tone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
