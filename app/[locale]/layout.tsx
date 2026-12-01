import { ViewTransition, type CSSProperties, type ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/types";
import { fontFamilyMono, fontFamilySans, manrope } from "@/lib/fonts";
import { isLocale, locales } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import "../globals.css";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Alfred Jia Portfolio",
  authors: [{ name: "Alfred Jia", url: SITE_URL }],
  creator: "Alfred Jia",
  publisher: "Alfred Jia",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1a31",
  colorScheme: "light",
};

export const dynamicParams = false;

export function generateStaticParams(): Array<{ locale: Locale }> {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale === "cn" ? "zh-CN" : "en"}
      data-scroll-behavior="smooth"
      className={`h-full antialiased ${manrope.variable}`}
      style={
        {
          "--font-family-sans": fontFamilySans,
          "--font-family-mono": fontFamilyMono,
        } as CSSProperties
      }
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <ViewTransition
          default="page-crossfade"
          enter={{
            "nav-forward": "nav-forward",
            "nav-back": "nav-back",
            default: "page-crossfade",
          }}
          exit={{
            "nav-forward": "nav-forward",
            "nav-back": "nav-back",
            default: "page-crossfade",
          }}
        >
          {children}
        </ViewTransition>
      </body>
    </html>
  );
}
