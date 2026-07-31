import type { HeroContent } from "@/types/content";

export const hero: HeroContent = {
  displayName: "Alfred Jia",
  headline: "Management Consulting & Digital Transformation Candidate",
  subheadline:
    "Economics and data science foundation with experience in SAP S/4HANA transformation, global rollout, PMO governance, group finance, manufacturing cost, and enterprise AI workflows.",
  projectsCta: {
    label: "View Selected Work",
    href: "#projects",
  },
  resumeCta: {
    label: "Download English Resume (PDF)",
    comingSoonLabel: "Coming Soon",
    showWhenUnavailable: "coming-soon",
  },
  contactCta: {
    label: "Contact",
    href: "/en/contact/",
  },
  systemsCoreLabel: "Abstract enterprise systems transformation core",
  strengths: [
    "Business insight",
    "Structured thinking",
    "Delivery focus",
    "Cross-team alignment",
    "Fast learner",
  ],
  evidence: [
    { id: "research", value: "742", label: "Research issues" },
    { id: "initiatives", value: "20", label: "Transformation topics" },
    { id: "requirements", value: "56", label: "GR / MDG needs" },
  ],
};
