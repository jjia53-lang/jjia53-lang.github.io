import Image from "next/image";
import type { SiteContent } from "@/types/content";
import { getResumePdf, hasAsset } from "@/lib/content";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";

type ContactPageViewProps = {
  content: SiteContent;
};

export function ContactPageView({ content }: ContactPageViewProps) {
  const { contact, profile, assets, locale } = content;
  const resumePdf = getResumePdf(locale, assets);

  return (
    <div className="fade-up space-y-10">
      <SectionTitle
        eyebrow={contact.eyebrow}
        title={contact.pageTitle}
        description={contact.pageDescription}
        headingLevel="h1"
      />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
        <aside className="space-y-6">
          <section aria-labelledby="channels-title" className="border border-border bg-surface p-5 sm:p-6">
            <h2 id="channels-title" className="text-sm font-semibold text-foreground-muted">
              {contact.channelsTitle}
            </h2>
            <dl className="mt-4 divide-y divide-border">
              <div className="py-3">
                <dt className="text-xs font-semibold text-foreground-muted">{contact.emailLabel}</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-3">
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="inline-flex min-h-11 items-center break-all font-semibold text-primary hover:underline"
                  >
                    {profile.contact.email}
                  </a>
                  <CopyEmailButton
                    email={profile.contact.email}
                    label={contact.copyEmailLabel}
                    copiedLabel={contact.copiedLabel}
                    className="inline-flex min-h-9 items-center rounded-[3px] border border-border-strong px-2.5 text-xs font-medium text-foreground-secondary hover:border-foreground hover:text-foreground"
                  />
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-xs font-semibold text-foreground-muted">{contact.linkedinLabel}</dt>
                <dd className="mt-1">
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
                  >
                    linkedin.com/in/jiajia9374 <span aria-hidden="true">&nbsp;↗</span>
                  </a>
                </dd>
              </div>
              {resumePdf ? (
                <div className="py-3">
                  <dt className="text-xs font-semibold text-foreground-muted">{contact.resumeLabel}</dt>
                  <dd className="mt-1">
                    <a href={resumePdf} download className="inline-flex min-h-11 items-center break-all font-semibold text-primary hover:underline">
                      {resumePdf.split("/").pop()}
                    </a>
                  </dd>
                </div>
              ) : null}
              {hasAsset(assets.wechatQrCode) ? (
                <div className="py-3">
                  <dt className="text-xs font-semibold text-foreground-muted">{contact.wechatLabel}</dt>
                  <dd className="mt-2">
                    <Image
                      src={assets.wechatQrCode}
                      alt={contact.wechatLabel}
                      width={140}
                      height={140}
                      className="border border-border bg-white"
                    />
                  </dd>
                </div>
              ) : null}
            </dl>
          </section>

          <section aria-labelledby="privacy-title" className="border border-border bg-background-muted/50 p-5 sm:p-6">
            <h2 id="privacy-title" className="text-sm font-semibold text-foreground">
              {contact.privacyNoticeTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">{contact.privacyNotice}</p>
          </section>
        </aside>

        <section aria-labelledby="form-title" className="border border-border bg-surface p-5 sm:p-7">
          <h2 id="form-title" className="text-lg font-semibold tracking-tight text-foreground">
            {contact.formTitle}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">{contact.formDescription}</p>
          <div className="mt-6">
            <ContactForm contact={contact} recipientEmail={profile.contact.email} />
          </div>
        </section>
      </div>
    </div>
  );
}
