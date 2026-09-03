import type { HeroContent } from "@/types/content";

export const hero: HeroContent = {
  displayName: "Alfred Jia",
  headline: "Digital Transformation & SAP Consultant",
  subheadline:
    "I connect business, systems, and delivery through structured analysis—supporting global SAP S/4HANA rollouts, digital transformation planning, and enterprise AI knowledge workflows.",
  availability: "Graduating Dec 2026 · Available Jan 2027 · F-1 OPT eligible",
  projectsCta: {
    label: "View Case Studies",
    href: "#projects",
  },
  resumeCta: {
    label: "Download Resume",
    comingSoonLabel: "Coming Soon",
    showWhenUnavailable: "coming-soon",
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
    { id: "research", value: "701", label: "Blueprint requirements" },
    { id: "initiatives", value: "23", label: "High-value scenarios" },
    { id: "requirements", value: "4", label: "TOGAF domains" },
  ],
};
