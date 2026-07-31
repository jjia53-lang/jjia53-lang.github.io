import { Tag } from "@/components/ui/Tag";

export type ExperienceCardProps = {
  organization: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  tags?: string[];
  className?: string;
};

export function ExperienceCard({
  organization,
  role,
  period,
  location,
  summary,
  tags = [],
  className = "",
}: ExperienceCardProps) {
  return (
    <article
      className={[
        "rounded-lg border border-border bg-surface p-5 sm:p-6 transition-site",
        "hover:border-border-strong",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0 space-y-1">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">{role}</h3>
          <p className="text-sm font-medium text-primary">{organization}</p>
        </div>
        <div className="shrink-0 text-sm text-foreground-muted sm:text-right">
          <p>{period}</p>
          {location ? <p className="mt-0.5">{location}</p> : null}
        </div>
      </div>

      <p className="prose-site mt-4 text-sm leading-relaxed text-foreground-secondary sm:text-[0.9375rem]">
        {summary}
      </p>

      {tags.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
