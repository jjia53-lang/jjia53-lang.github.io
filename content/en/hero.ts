import type { HeroContent } from "@/types/content";

export const hero: HeroContent = {
  displayName: "Alfred Jia",
  headline: "Digital Transformation & SAP Consultant",
  subheadline:
    "UW–Madison Economics B.S. candidate and Data Science minor with paid consulting experience across global SAP S/4HANA rollout and digital transformation. Worked across six business functions and synthesized 742 inputs into 20 management and digital initiatives.",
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
    "Project governance",
    "Cross-team alignment",
    "Self-directed growth",
  ],
  evidence: [
    { id: "research", value: "742", label: "Research issues" },
    { id: "initiatives", value: "20", label: "Transformation topics" },
    { id: "requirements", value: "56", label: "GR / MDG needs" },
  ],
};
