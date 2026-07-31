import type { Metadata } from "next";
import type { Locale } from "@/types";

export const SITE_URL = "https://alfredjia.com";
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
  image,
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
                alt: title,
              },
            ],
          }
        : {}),
    },
  };
}
