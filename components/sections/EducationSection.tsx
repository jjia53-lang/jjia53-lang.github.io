import type { EducationContent } from "@/types/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

type EducationSectionProps = {
  education: EducationContent;
};

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="education" className="section-space scroll-mt-24">
      <Reveal>
        <SectionTitle
          eyebrow={education.eyebrow}
          title={education.title}
          description={education.description}
          className="mb-10"
        />
      </Reveal>

      <div className="space-y-8">
        {education.items.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.08}>
            <article className="grid gap-5 border-t border-border-strong pt-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10">
              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {item.school}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-deep-blue">
                    {item.degree} · {item.major}
                  </p>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-foreground-secondary">
                  {item.minor ? <span>{item.minor}</span> : null}
                  <span>GPA {item.gpa}</span>
                </div>

                {item.details && item.details.length > 0 ? (
                  <ul className="space-y-2">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex gap-3 text-sm leading-relaxed text-foreground-secondary">
                        <span className="mt-2 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <p className="font-mono text-[11px] tracking-[0.12em] text-foreground-muted sm:pt-1 sm:text-right">
                {item.period}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
