import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/types/content";
import { hasAsset } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ContactForm } from "@/components/contact/ContactForm";

type ContactPageViewProps = {
  content: SiteContent;
};

export function ContactPageView({ content }: ContactPageViewProps) {
  const { contact, profile, assets, locale } = content;
  const homeHref = `/${locale}/`;

  return (
    <div className="fade-up space-y-10 sm:space-y-12">
      <div className="space-y-4">
        <Link
          href={homeHref}
          className="inline-flex min-h-11 items-center text-sm text-foreground-muted transition-site hover:text-foreground"
        >
          ← {contact.backToHomeLabel}
        </Link>
        <SectionTitle
          eyebrow={contact.eyebrow}
          title={contact.pageTitle}
          description={contact.pageDescription}
          headingLevel="h1"
        />
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <aside className="space-y-6">
          <section className="border border-border bg-surface p-5 sm:p-6">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-muted">
              {contact.channelsTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground-secondary">
              <li>
                <span className="font-medium text-foreground">{contact.emailLabel}: </span>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex min-h-11 items-center text-primary transition-site hover:underline"
                >
                  {profile.contact.email}
                </a>
              </li>
              <li>
                <span className="font-medium text-foreground">{contact.linkedinLabel}: </span>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-primary transition-site hover:underline"
                >
                  LinkedIn
                </a>
              </li>
            </ul>

            {profile.contact.showWechatQr ? (
              <div className="mt-6 border-t border-border pt-6">
                <p className="mb-3 text-sm font-medium text-foreground">
                  {contact.wechatLabel}
                </p>
                {hasAsset(assets.wechatQrCode) ? (
                  <Image
                    src={assets.wechatQrCode}
                    alt={contact.wechatLabel ?? "WeChat"}
                    width={140}
                    height={140}
                    loading="lazy"
                    className="rounded-md border border-border bg-surface object-cover"
                  />
                ) : (
                  <div className="flex min-h-[8.75rem] w-full max-w-[11rem] items-center justify-center rounded-md border border-dashed border-border bg-background-muted px-4 py-6 text-center">
                    <p className="text-sm leading-relaxed text-foreground-muted">
                      {contact.wechatComingSoon}
                    </p>
                  </div>
                )}
              </div>
            ) : null}
          </section>

          <section className="border border-border bg-background-muted/50 p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-foreground">
              {contact.privacyNoticeTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
              {contact.privacyNotice}
            </p>
          </section>
        </aside>

        <section className="border border-border bg-surface p-5 sm:p-6">
          <div className="mb-6 space-y-2">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              {contact.formTitle}
            </h2>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              {contact.formDescription}
            </p>
          </div>
          <ContactForm
            contact={contact}
            recipientEmail={profile.contact.email}
          />
        </section>
      </div>
    </div>
  );
}
