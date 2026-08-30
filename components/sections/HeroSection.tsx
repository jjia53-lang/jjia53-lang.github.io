import type { HeroContent, MediaAssets } from "@/types/content";
import type { Locale } from "@/types";
import { getResumePdf } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { HeroSystemsCore } from "@/components/hero/HeroSystemsCore";

type HeroSectionProps = {
  locale: Locale;
  hero: HeroContent;
  assets: MediaAssets;
  linkedinUrl: string;
};

export function HeroSection({
  locale,
  hero,
  assets,
  linkedinUrl,
}: HeroSectionProps) {
  const resumePdf = getResumePdf(locale, assets);
  const evidence = hero.evidence ?? [];

  return (
    <section
      id="hero"
      className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden bg-hero-bg text-hero-text"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 70% 40%, rgba(35,87,217,0.22), transparent 60%), radial-gradient(ellipse 45% 40% at 20% 80%, rgba(84,214,198,0.1), transparent 55%), linear-gradient(180deg, #080a0f 0%, #10141c 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container-site relative grid min-h-[min(92vh,820px)] items-center gap-10 py-24 sm:py-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:py-32">
        <div className="space-y-6">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-hero-cobalt">
              {locale === "cn"
                ? "业务 × 系统 × 交付"
                : "Business × Systems × Delivery"}
            </p>
            <h1 className="max-w-xl text-[2.35rem] font-semibold leading-[1.12] tracking-tight text-hero-text sm:text-5xl lg:text-[3.35rem]">
              {hero.displayName}
            </h1>
            <p className="max-w-xl text-lg font-medium text-hero-cyan sm:text-xl">
              {hero.headline}
            </p>
          </div>

          <p className="prose-site max-w-xl text-sm leading-relaxed text-hero-muted sm:text-base">
            {hero.subheadline}
          </p>

          <p className="inline-flex max-w-full items-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] leading-relaxed tracking-[0.08em] text-hero-text sm:text-xs">
            <span className="mr-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hero-cyan" aria-hidden="true" />
            {hero.availability}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            {resumePdf ? (
              <Button
                href={resumePdf}
                download
                prefetch={false}
                className="border-transparent bg-hero-cobalt text-hero-text hover:bg-[#4a72ef] active:bg-[#3d63d8]"
              >
                {hero.resumeCta.label}
              </Button>
            ) : hero.resumeCta.showWhenUnavailable === "coming-soon" ? (
              <Button
                variant="secondary"
                disabled
                className="border-white/15 bg-transparent text-hero-muted"
              >
                {hero.resumeCta.label} · {hero.resumeCta.comingSoonLabel}
              </Button>
            ) : null}

            <Button
              href={hero.projectsCta.href}
              variant="secondary"
              className="border-white/20 bg-transparent text-hero-text hover:border-white/35 hover:bg-white/5"
            >
              {hero.projectsCta.label}
            </Button>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center px-1 text-sm font-medium text-hero-muted transition-site hover:text-hero-cyan"
              aria-label={
                locale === "cn"
                  ? "在新窗口打开 Alfred Jia 的 LinkedIn"
                  : "Open Alfred Jia's LinkedIn in a new window"
              }
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>

          {evidence.length > 0 ? (
            <dl className="grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:gap-5">
              {evidence.map((item) => (
                <div key={item.id}>
                  <dd className="text-2xl font-semibold tracking-tight text-hero-text sm:text-3xl">
                    {item.value}
                  </dd>
                  <dt className="mt-1 max-w-[9rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-hero-muted sm:text-[10px] sm:tracking-[0.16em]">
                    {item.label}
                  </dt>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <div className="flex justify-center lg:justify-end">
          <HeroSystemsCore
            label={hero.systemsCoreLabel ?? "Enterprise systems core"}
            nodeLabels={
              hero.strengths ??
              (locale === "cn"
                ? ["业务理解", "结构化分析", "项目推进", "跨团队协同", "快速学习"]
                : [
                    "Business insight",
                    "Structured thinking",
                    "Delivery focus",
                    "Cross-team alignment",
                    "Fast learner",
                  ])
            }
          />
        </div>
      </div>
    </section>
  );
}
