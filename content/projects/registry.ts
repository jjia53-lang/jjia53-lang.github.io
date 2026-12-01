import type { Locale } from "@/types";
import type { ProjectCaseStudy } from "@/types/content";
import { sapS4hanaCaseStudy as sapS4hanaCn } from "@/content/projects/cn/sap-s4hana";
import { jimuClawCaseStudy as jimuClawCn } from "@/content/projects/cn/jimu-claw";
import { sapE2eSimulationCaseStudy as sapE2eCn } from "@/content/projects/cn/sap-e2e-simulation";
import { sapS4hanaCaseStudy as sapS4hanaEn } from "@/content/projects/en/sap-s4hana";
import { jimuClawCaseStudy as jimuClawEn } from "@/content/projects/en/jimu-claw";
import { sapE2eSimulationCaseStudy as sapE2eEn } from "@/content/projects/en/sap-e2e-simulation";

export const PROJECT_SLUGS = [
  "sap-s4hana",
  "jimu-claw",
  "sap-e2e-simulation",
] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

const caseStudiesByLocale: Record<Locale, Record<ProjectSlug, ProjectCaseStudy>> = {
  cn: {
    "sap-s4hana": sapS4hanaCn,
    "jimu-claw": jimuClawCn,
    "sap-e2e-simulation": sapE2eCn,
  },
  en: {
    "sap-s4hana": sapS4hanaEn,
    "jimu-claw": jimuClawEn,
    "sap-e2e-simulation": sapE2eEn,
  },
};

export function isProjectSlug(value: string): value is ProjectSlug {
  return (PROJECT_SLUGS as readonly string[]).includes(value);
}

export function getProjectCaseStudy(
  locale: Locale,
  slug: string,
): ProjectCaseStudy | null {
  if (!isProjectSlug(slug)) return null;
  return caseStudiesByLocale[locale][slug];
}

export function getAllProjectCaseStudies(locale: Locale): ProjectCaseStudy[] {
  return PROJECT_SLUGS.map((slug) => caseStudiesByLocale[locale][slug]);
}

/** Previous / next case for in-page navigation (wraps around). */
export function getAdjacentCaseStudies(
  locale: Locale,
  slug: ProjectSlug,
): { previous: ProjectCaseStudy; next: ProjectCaseStudy } {
  const index = PROJECT_SLUGS.indexOf(slug);
  const count = PROJECT_SLUGS.length;
  return {
    previous: caseStudiesByLocale[locale][PROJECT_SLUGS[(index - 1 + count) % count]],
    next: caseStudiesByLocale[locale][PROJECT_SLUGS[(index + 1) % count]],
  };
}
