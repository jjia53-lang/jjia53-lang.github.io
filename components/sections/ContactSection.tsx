import type { SiteContent } from "@/types/content";
import { getResumePdf, hasAsset } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import Image from "next/image";

type ContactSectionProps = {
  content: SiteContent;
};

export function ContactSection({ content }: ContactSectionProps) {
  const { contact, profile, locale, assets } = content;
  const resumePdf = getResumePdf(locale, assets);
  const wechatQr = hasAsset(assets.wechatQrCode) ? assets.wechatQrCode : null;

  return (
    <section id="contact" aria-labelledby="contact-title" className="on-ink bg-ink text-ink-text">
      <div className="container-site section-space">
        <h2 id="contact-title" className="max-w-3xl text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
          {contact.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">{contact.description}</p>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a
                href={`mailto:${profile.contact.email}`}
                className="break-all text-2xl font-semibold tracking-tight text-white underline decoration-white/25 underline-offset-[6px] transition-site hover:decoration-ink-cyan sm:text-4xl"
              >
                {profile.contact.email}
              </a>
              <CopyEmailButton
                email={profile.contact.email}
                label={contact.copyEmailLabel}
                copiedLabel={contact.copiedLabel}
                className="inline-flex min-h-11 w-fit items-center rounded-[3px] border border-white/35 bg-white/5 px-4 text-sm font-semibold text-white transition-site hover:border-ink-cyan hover:bg-white/10"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={`/${locale}/contact/`} variant="ink-primary">
                {contact.openFormLabel}
              </Button>
              {resumePdf ? (
                <Button href={resumePdf} variant="ink-secondary" download prefetch={false}>
                  {contact.resumeLabel}
                </Button>
              ) : null}
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-ink-muted transition-site hover:text-white"
              >
                {contact.linkedinLabel} <span aria-hidden="true">&nbsp;↗</span>
              </a>
            </div>
          </div>

          {wechatQr ? (
            <figure className="shrink-0 rounded-[8px] border border-ink-line bg-ink-raised/50 p-4">
              <Image
                src={wechatQr}
                alt={contact.wechatLabel}
                width={120}
                height={120}
                className="bg-white"
              />
              <figcaption className="mt-2 text-center text-xs text-ink-muted">{contact.wechatLabel}</figcaption>
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}
