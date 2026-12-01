import type { Metadata } from "next";
import type { Locale } from "@/types";

/**
 * Canonical origin used for canonical links, Open Graph URLs and the sitemap.
 * The site is served from GitHub Pages; set NEXT_PUBLIC_SITE_URL at build time
 * if a custom domain (with a CNAME) is configured later.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://jjia53-lang.github.io").replace(/\/+$/, "");
export const SITE_NAME = "Alfred Jia";

function normalizePath(path: string): string {
  if (!path || path === "/") return "";
  return `/${path.replace(/^\/+|\/+$/g, "")}`;
}

export function localizedPath(locale: Locale, path = ""): string {
  return `/${locale}${normalizePath(path)}/`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export function localizedAlternates(locale: Locale, path = "") {
  return {
    canonical: localizedPath(locale, path),
    languages: {
      "zh-CN": localizedPath("cn", path),
      en: localizedPath("en", path),
      "x-default": localizedPath("cn", path),
    },
  };
}

type CreateMetadataOptions = {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string | null;
};

export function createPageMetadata({
  locale,
  title,
  description,
  path = "",
  keywords,
  image = "/og.jpg",
}: CreateMetadataOptions): Metadata {
  const canonicalPath = localizedPath(locale, path);
  const imageUrl = image ? absoluteUrl(image) : undefined;

  return {
    title,
    description,
    keywords,
    alternates: localizedAlternates(locale, path),
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalPath,
      locale: locale === "cn" ? "zh_CN" : "en_US",
      alternateLocale: locale === "cn" ? ["en_US"] : ["zh_CN"],
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                width: 1200,
                height: 630,
                alt: title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}
