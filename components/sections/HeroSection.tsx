import type { CSSProperties } from "react";
import type { HeroContent, MediaAssets, ProfileContent } from "@/types/content";
import type { Locale } from "@/types";
import { getResumePdf } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { HeroStack } from "@/components/hero/HeroStack";

type HeroSectionProps = {
  locale: Locale;
  hero: HeroContent;
  profile: ProfileContent;
  assets: MediaAssets;
};

const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

export function HeroSection({ locale, hero, profile, assets }: HeroSectionProps) {
  const resumePdf = getResumePdf(locale, assets);

  return (
    <section id="hero" aria-labelledby="hero-title" className="on-ink relative overflow-hidden bg-ink text-ink-text">
      {/* Faint blueprint grid — the only background decoration. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(143,176,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(143,176,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 70% at 70% 40%, black, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 70% 40%, black, transparent 75%)",
        }}
      />
      <div className="container-site relative grid items-center lg:min-h-[min(100svh,52rem)] gap-10 pb-14 pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-6 lg:pb-16 lg:pt-32">
        <div className="max-w-[40rem]">
          <h1 id="hero-title">
            <span className="hero-in block text-base font-semibold text-ink-cyan" style={d(0)}>
              {profile.fullName}
            </span>
            <span
              className="hero-in mt-5 block text-[2.15rem] font-semibold leading-[1.15] tracking-[-0.025em] text-white [text-wrap:balance] sm:text-5xl lg:text-[3.25rem]"
              style={d(120)}
            >
              {hero.statement}
            </span>
          </h1>
          <p className="hero-in mt-6 max-w-[34rem] text-base leading-relaxed text-ink-muted sm:text-lg" style={d(260)}>
            {hero.summary}
          </p>

          <div className="hero-in mt-9 flex flex-wrap gap-3" style={d(380)}>
            <Button href={`/${locale}/#projects`} variant="ink-primary">
              {hero.projectsCta}
            </Button>
            <Button href={`/${locale}/#contact`} variant="ink-secondary">
              {hero.emailCta}
            </Button>
            {resumePdf ? (
              <Button href={resumePdf} variant="ink-secondary" download prefetch={false}>
                {hero.resumeCta}
              </Button>
            ) : null}
          </div>

          <div className="hero-in mt-6 space-y-1 text-sm" style={d(480)}>
            <p className="flex flex-wrap items-center gap-x-5">
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex min-h-11 items-center text-ink-text underline decoration-white/30 underline-offset-4 transition-site hover:decoration-ink-cyan"
              >
                {profile.contact.email}
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-ink-muted underline decoration-white/20 underline-offset-4 transition-site hover:text-ink-text"
              >
                LinkedIn
                <span className="sr-only">{locale === "cn" ? "（在新窗口打开）" : " (opens in a new tab)"}</span>
              </a>
            </p>
            <p className="text-ink-muted">{hero.availability}</p>
          </div>
        </div>

        <div className="hidden lg:block">
          <HeroStack title={hero.focusMap.title} layers={hero.focusMap.layers} />
        </div>
      </div>

      <div className="relative border-t border-ink-line bg-ink-raised/40">
        <dl className="container-site grid sm:grid-cols-3">
          {hero.proofPoints.map((point) => (
            <div
              key={point.id}
              className="flex flex-col py-6 sm:py-8 sm:pr-8 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-ink-line sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-t-0 sm:[&:not(:first-child)]:pl-8"
            >
              <dt className="order-2 mt-2 text-sm font-medium text-ink-text">{point.label}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-[-0.03em] text-white tabular sm:text-[2.75rem]">
                <CountUp value={point.value} />
              </dd>
              <dd className="order-3 mt-1 text-[0.8125rem] leading-snug text-ink-muted">{point.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
