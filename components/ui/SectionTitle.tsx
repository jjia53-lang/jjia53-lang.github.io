import type { ReactNode } from "react";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  headingLevel?: "h1" | "h2";
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  headingLevel = "h2",
  align = "left",
  className = "",
  children,
}: SectionTitleProps) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  const Heading = headingLevel;

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`.trim()}>
      {eyebrow ? (
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
          {eyebrow}
        </p>
      ) : null}
      <span
        className={[
          "section-title-accent",
          align === "center" ? "section-title-accent-center" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-hidden="true"
      />
      <Heading className="text-2xl font-semibold tracking-tight text-foreground sm:text-[1.85rem]">
        {title}
      </Heading>
      {description ? (
        <p className="prose-site text-base leading-relaxed text-foreground-secondary">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
