import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactPageView } from "@/components/contact/ContactPageView";
import { getSiteContent } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { resolveLocale, type LocalePageProps } from "@/lib/routes";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const content = getSiteContent(locale);

  return createPageMetadata({
    locale,
    title: `${content.contact.pageTitle} | ${content.profile.displayName}`,
    description: content.contact.pageDescription,
    path: "contact",
  });
}

export default async function ContactPage({ params }: LocalePageProps) {
  const locale = await resolveLocale(params);
  const content = getSiteContent(locale);

  return (
    <SiteShell content={content}>
      <ContactPageView content={content} />
    </SiteShell>
  );
}
