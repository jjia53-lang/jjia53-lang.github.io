import type { ReactNode } from "react";

type SectionTitleProps = {
  /** Kept for content compatibility; headings carry the section name themselves. */
  eyebrow?: string;
  title: string;
  description?: string;
  headingLevel?: "h1" | "h2";
  className?: string;
  id?: string;
  children?: ReactNode;
};

export function SectionTitle({
  title,
  description,
  headingLevel = "h2",
  className = "",
  id,
  children,
}: SectionTitleProps) {
  const Heading = headingLevel;
  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${className}`.trim()}>
      <Heading
        id={id}
        className={
          headingLevel === "h1"
            ? "text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-5xl"
            : "text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[2.6rem]"
        }
      >
        {title}
      </Heading>
      {description ? (
        <p className="prose-site text-base leading-relaxed text-foreground-secondary sm:text-[1.0625rem]">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
