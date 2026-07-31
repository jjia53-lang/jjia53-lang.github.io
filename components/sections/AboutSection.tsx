import type { AboutContent, CapabilitiesContent, MediaAssets, ProfileContent } from "@/types/content";
import type { Locale } from "@/types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { Reveal } from "@/components/ui/Reveal";

type AboutSectionProps = {
  locale: Locale;
  about: AboutContent;
  profile: ProfileContent;
  capabilities: CapabilitiesContent;
  assets: MediaAssets;
};

export function AboutSection({
  locale,
  about,
  profile,
  capabilities,
  assets,
}: AboutSectionProps) {
  const initials = locale === "cn" ? "AJ" : "AJ";
  const narrative = buildNarrative(locale, capabilities);

  return (
    <section id="about" className="section-space scroll-mt-24">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-[22rem] lg:sticky lg:top-28 lg:max-w-none">
          <PortraitFrame
            src={assets.professionalHeadshot}
            alt={profile.displayName}
            initials={initials}
            label={about.portraitLabel ?? (locale === "cn" ? "肖像" : "Portrait")}
            comingSoon={
              about.portraitComingSoon ?? (locale === "cn" ? "即将更新" : "Coming soon")
            }
            className="max-w-md"
          />
        </Reveal>

        <div className="space-y-8">
          <Reveal>
            <SectionTitle
              eyebrow={about.eyebrow}
              title={about.title}
              description={about.paragraphs[0]}
            />
          </Reveal>

          {about.paragraphs.slice(1).map((paragraph, index) => (
            <Reveal key={paragraph} delay={0.08 * (index + 1)}>
              <p className="prose-site text-base leading-relaxed text-foreground-secondary">
                {paragraph}
              </p>
            </Reveal>
          ))}

          <div className="grid gap-4 border-t border-border pt-8 sm:grid-cols-3">
            {narrative.map((item, index) => (
              <Reveal key={item.id} delay={0.1 + index * 0.08}>
                <article className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                    {item.label}
                  </p>
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function buildNarrative(locale: Locale, capabilities: CapabilitiesContent) {
  const byId = Object.fromEntries(capabilities.items.map((item) => [item.id, item]));
  const labels =
    locale === "cn"
      ? { business: "业务", systems: "系统", delivery: "交付" }
      : { business: "Business", systems: "Systems", delivery: "Delivery" };

  return [
    {
      id: "business",
      label: labels.business,
      title: byId.dx?.title ?? (locale === "cn" ? "数字化转型咨询" : "Digital transformation"),
      description:
        byId.dx?.description ??
        (locale === "cn"
          ? "把转型议题结构化为可推进的工作流。"
          : "Structures transformation topics into actionable workstreams."),
    },
    {
      id: "systems",
      label: labels.systems,
      title: byId.erp?.title ?? "ERP / SAP",
      description:
        byId.erp?.description ??
        (locale === "cn"
          ? "关注企业系统落地与跨模块流程协同。"
          : "Focuses on enterprise system delivery and cross-module process alignment."),
    },
    {
      id: "delivery",
      label: labels.delivery,
      title: byId.tech?.title ?? (locale === "cn" ? "技术咨询" : "Technology consulting"),
      description:
        byId.tech?.description ??
        (locale === "cn"
          ? "以清晰沟通连接业务、产品与技术团队。"
          : "Connects business, product, and engineering with clear communication."),
    },
  ];
}
