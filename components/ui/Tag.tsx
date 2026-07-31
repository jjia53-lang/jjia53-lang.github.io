import type { ReactNode } from "react";

type TagTone = "neutral" | "accent" | "primary";

const toneClasses: Record<TagTone, string> = {
  neutral: "bg-background-muted text-foreground-secondary border-border",
  accent: "bg-accent-soft text-deep-blue border-transparent",
  primary: "bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] text-primary border-transparent",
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
        "inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-medium tracking-wide",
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
