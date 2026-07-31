import type { ReactNode } from "react";
import type {
  ConsultingToolkitCategory,
  ConsultingToolkitContent,
} from "@/types/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";

type ConsultingToolkitSectionProps = {
  toolkit: ConsultingToolkitContent;
};

export function ConsultingToolkitSection({ toolkit }: ConsultingToolkitSectionProps) {
  if (!toolkit?.categories?.length) return null;

  return (
    <section id="toolkit" className="section-space scroll-mt-24">
      <Reveal>
        <SectionTitle
          eyebrow={toolkit.eyebrow}
          title={toolkit.title}
          description={toolkit.introduction}
          className="mb-10"
        />
      </Reveal>

      {toolkit.lifecycle.length > 0 ? (
        <Reveal>
          <div className="mb-10 border border-border bg-surface p-5 sm:p-6">
            {toolkit.lifecycleTitle ? (
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground-muted">
                {toolkit.lifecycleTitle}
              </p>
            ) : null}
            <ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {toolkit.lifecycle.map((step, index) => (
                <li
                  key={step.id}
                  className="relative flex min-h-14 items-center border-t border-border px-0 py-3 sm:border-t-0 sm:border-l sm:px-3 sm:first:border-l-0"
                >
                  <span className="font-mono text-[10px] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ml-2 text-sm font-medium text-foreground">{step.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      ) : null}

      <div className="divide-y divide-border border-y border-border">
        {toolkit.categories.map((category, index) => (
          <Reveal key={category.id} delay={index * 0.05}>
            <CategoryRow
              category={category}
              expandLabel={toolkit.expandLabel}
              collapseLabel={toolkit.collapseLabel}
              deliverablesLabel={toolkit.deliverablesLabel}
              additionalToolsLabel={toolkit.additionalToolsLabel}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CategoryRow({
  category,
  expandLabel,
  collapseLabel,
  deliverablesLabel,
  additionalToolsLabel,
}: {
  category: ConsultingToolkitCategory;
  expandLabel: string;
  collapseLabel: string;
  deliverablesLabel: string;
  additionalToolsLabel: string;
}) {
  const coreSkills = category.coreSkills ?? [];
  const supportingSkills = category.supportingSkills ?? [];
  const topics = category.topics ?? [];
  const deliverables = category.deliverables ?? [];
  const additionalTools = category.additionalTools ?? [];
  const hasDetails =
    supportingSkills.length > 0 ||
    topics.length > 0 ||
    deliverables.length > 0 ||
    additionalTools.length > 0;

  return (
    <article className="grid gap-4 py-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {category.title}
        </h3>
        {category.proficiencyLabel ? (
          <p className="inline-flex border border-border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-foreground-secondary">
            {category.proficiencyLabel}
          </p>
        ) : null}
      </div>

      <div>
        <p className="text-sm leading-relaxed text-foreground-secondary">
          {category.description}
        </p>

        {coreSkills.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {coreSkills.map((skill) => (
              <li key={skill}>
                <Tag tone="accent">{skill}</Tag>
              </li>
            ))}
          </ul>
        ) : null}

        {hasDetails ? (
          <details className="group mt-4">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center text-sm font-medium text-primary transition-site hover:text-primary-hover">
              <span className="group-open:hidden">{expandLabel}</span>
              <span className="hidden group-open:inline">{collapseLabel}</span>
            </summary>

            <div className="mt-4 space-y-5 border-l border-border pl-4">
              {topics.length > 0 ? (
                <div className="space-y-3">
                  {topics.map((topic) => (
                    <div key={topic.id}>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-foreground">{topic.title}</p>
                        {topic.tags?.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">
                        {topic.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              {supportingSkills.length > 0 ? (
                <SkillBlock>
                  <ul className="flex flex-wrap gap-2">
                    {supportingSkills.map((skill) => (
                      <li key={skill}>
                        <Tag>{skill}</Tag>
                      </li>
                    ))}
                  </ul>
                </SkillBlock>
              ) : null}

              {deliverables.length > 0 ? (
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground-muted">
                    {deliverablesLabel}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {deliverables.map((item) => (
                      <li key={item}>
                        <Tag tone="primary">{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {additionalTools.length > 0 ? (
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground-muted">
                    {additionalToolsLabel}
                  </p>
                  <div className="space-y-2">
                    {additionalTools.map((tool) => (
                      <div key={tool.id}>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-medium text-foreground">{tool.title}</p>
                          {tool.tags?.map((tag) => (
                            <Tag key={tag}>{tag}</Tag>
                          ))}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-foreground-secondary">
                          {tool.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </details>
        ) : null}
      </div>
    </article>
  );
}

function SkillBlock({ children }: { children: ReactNode }) {
  return <div className="space-y-2">{children}</div>;
}
