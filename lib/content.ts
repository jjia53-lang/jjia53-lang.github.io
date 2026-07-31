import type { Locale } from "@/types";
import type { MediaAssets, ProjectCaseStudy, SiteContent } from "@/types/content";
import { cnContent } from "@/content/cn";
import { enContent } from "@/content/en";

const contentByLocale: Record<Locale, SiteContent> = {
  cn: cnContent,
  en: enContent,
};

export function getSiteContent(locale: Locale): SiteContent {
  return contentByLocale[locale];
}

/** True when a string asset path is usable in UI. */
export function hasAsset(value: string | null | undefined): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function hasAssets(values: Array<string | null | undefined>): boolean {
  return values.some(hasAsset);
}

/** Resume file for the active locale, if configured. */
export function getResumePdf(
  locale: Locale,
  assets: MediaAssets,
): string | null {
  const path =
    locale === "cn" ? assets.chineseResumePdf : assets.englishResumePdf;
  return hasAsset(path) ? path : null;
}

/** Optional URL — returns null when empty so callers can skip rendering. */
export function optionalUrl(value: string | null | undefined): string | null {
  return hasAsset(value) ? value : null;
}

/** Merge shared asset URLs into project case studies when configured. */
export function enrichProjectCaseStudy(
  caseStudy: ProjectCaseStudy,
  assets: MediaAssets,
): ProjectCaseStudy {
  if (caseStudy.slug !== "jimu-claw") {
    return caseStudy;
  }

  return {
    ...caseStudy,
    demoUrl: optionalUrl(assets.jimuClawDemo),
    githubUrl: optionalUrl(assets.jimuClawGithub),
  };
}
