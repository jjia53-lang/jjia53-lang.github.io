import type { CSSProperties } from "react";
import Image from "next/image";
import type { AboutContent, EducationContent, MediaAssets, ProfileContent } from "@/types/content";
import { hasAsset } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";

type AboutSectionProps = {
  about: AboutContent;
  profile: ProfileContent;
  education: EducationContent;
  assets: MediaAssets;
};

export function AboutSection({ about, profile, education, assets }: AboutSectionProps) {
  return (
    <section id="about" aria-labelledby="about-title" className="section-space">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          {hasAsset(assets.professionalHeadshot) ? (
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[15rem] overflow-hidden rounded-[10px] bg-background-muted lg:mx-0 lg:max-w-[19rem]">
              <Image
                src={assets.professionalHeadshot}
                alt={profile.fullName}
                fill
                sizes="(max-width: 1024px) 15rem, 19rem"
                className="object-cover"
              />
            </div>
          ) : null}
          <dl className="mt-8 space-y-4 lg:max-w-[19rem]">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-semibold text-foreground-muted">{fact.label}</dt>
                <dd className="mt-0.5 text-sm leading-relaxed text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-8">
          <SectionTitle id="about-title" title={about.title} />
          <div className="mt-6 space-y-4">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="prose-site text-base leading-[1.85] text-foreground-secondary sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          <h3 className="mt-14 text-sm font-semibold text-foreground-muted">{about.principlesTitle}</h3>
          <Reveal steps>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {about.principles.map((principle, index) => (
                <li
                  key={principle.id}
                  data-step=""
                  style={{ "--step": index } as CSSProperties}
                  className="grid gap-1 py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-8"
                >
                  <p className="text-lg font-semibold leading-snug text-foreground">{principle.title}</p>
                  <div>
                    <p className="text-[0.9375rem] leading-relaxed text-foreground-secondary">{principle.body}</p>
                    <p className="mt-1 text-sm text-accent-ink">{principle.evidence}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <h3 className="mt-14 text-sm font-semibold text-foreground-muted">{education.title}</h3>
          <ul className="mt-4 space-y-5">
            {education.items.map((item) => (
              <li key={item.id} className="grid gap-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
                <div>
                  <p className="text-lg font-semibold text-foreground">{item.school}</p>
                  <p className="mt-0.5 text-[0.9375rem] text-foreground-secondary">
                    {item.degree}
                    <span className="ml-3 text-foreground tabular">{item.gpa}</span>
                  </p>
                  {item.details?.map((detail) => (
                    <p key={detail} className="mt-0.5 text-sm text-foreground-muted">
                      {detail}
                    </p>
                  ))}
                </div>
                <p className="text-sm text-foreground-muted tabular sm:pt-1 sm:text-right">{item.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
