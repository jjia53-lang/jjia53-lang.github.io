import Link from "next/link";
import { Tag } from "@/components/ui/Tag";

export type ProjectCardProps = {
  title: string;
  description: string;
  meta?: string;
  tags?: string[];
  href?: string;
  className?: string;
};

export function ProjectCard({
  title,
  description,
  meta,
  tags = [],
  href,
  className = "",
}: ProjectCardProps) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">{title}</h3>
        {meta ? (
          <span className="shrink-0 text-xs font-medium uppercase tracking-[0.08em] text-foreground-muted">
            {meta}
          </span>
        ) : null}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-foreground-secondary">{description}</p>

      {tags.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag}>
              <Tag tone="accent">{tag}</Tag>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );

  const classes = [
    "business-card block rounded-lg border border-border bg-surface p-5 sm:p-6 transition-site",
    "hover:border-border-strong",
    href ? "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes}>
        {body}
      </Link>
    );
  }

  return <article className={classes}>{body}</article>;
}
