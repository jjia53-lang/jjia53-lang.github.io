import type { MetadataRoute } from "next";
import type { Locale } from "@/types";
import { PROJECT_SLUGS } from "@/content/projects/registry";
import { absoluteUrl, localizedPath } from "@/lib/seo";

export const dynamic = "force-static";

type SitemapPair = {
  path: string;
  changeFrequency: "monthly" | "yearly";
  priority: number;
};

const staticPages: SitemapPair[] = [
  { path: "", changeFrequency: "monthly", priority: 1 },
  { path: "experience", changeFrequency: "monthly", priority: 0.8 },
  { path: "projects", changeFrequency: "monthly", priority: 0.8 },
  { path: "contact", changeFrequency: "yearly", priority: 0.6 },
  ...PROJECT_SLUGS.map((slug) => ({
    path: `projects/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  })),
];

const locales: Locale[] = ["cn", "en"];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticPages.flatMap(({ path, changeFrequency, priority }) =>
    locales.map((locale) => ({
      url: absoluteUrl(localizedPath(locale, path)),
      changeFrequency,
      priority,
      alternates: {
        languages: {
          "zh-CN": absoluteUrl(localizedPath("cn", path)),
          en: absoluteUrl(localizedPath("en", path)),
        },
      },
    })),
  );
}
