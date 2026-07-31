import Link from "next/link";
import type { SiteContent } from "@/types/content";
import { Button } from "@/components/ui/Button";

type ContactSectionProps = {
  content: SiteContent;
};

export function ContactSection({ content }: ContactSectionProps) {
  const { contact, profile, locale } = content;
  const pageHref = `/${locale}/contact/`;

  return (
    <section
      id="contact"
      className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 scroll-mt-24 bg-[#0d1016] text-hero-text"
    >
      <div className="container-site section-space">
        <div className="max-w-3xl space-y-6">
          {contact.eyebrow ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-hero-cobalt">
              {contact.eyebrow}
            </p>
          ) : null}
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {contact.title}
          </h2>
          {contact.description ? (
            <p className="max-w-xl text-base leading-relaxed text-hero-muted">
              {contact.description}
            </p>
          ) : null}
        </div>

        <a
          href={`mailto:${profile.contact.email}`}
          className="mt-10 inline-block break-all text-3xl font-semibold tracking-tight text-hero-text transition-site hover:text-hero-cyan sm:text-4xl lg:text-5xl"
        >
          {profile.contact.email}
        </a>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button
            href={pageHref}
            className="border-transparent bg-hero-cobalt text-hero-text hover:bg-[#4a72ef]"
          >
            {contact.formTitle}
          </Button>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium text-hero-muted transition-site hover:text-hero-text"
          >
            {contact.linkedinLabel}
          </a>
          <Link
            href={pageHref}
            className="inline-flex min-h-11 items-center text-sm font-medium text-hero-muted transition-site hover:text-hero-text"
          >
            {locale === "cn" ? "打开联系页" : "Open contact page"}
            <span aria-hidden="true"> →</span>
          </Link>
        </div>

        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-hero-muted/80">
          {contact.privacyNotice}
        </p>
      </div>
    </section>
  );
}
