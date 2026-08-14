import type { EducationContent } from "@/types/content";

export const education: EducationContent = {
  eyebrow: "Education",
  title: "Education",
  description:
    "Economics training and data science methods supporting consulting analysis, enterprise systems, and data governance work.",
  items: [
    {
      id: "uw-madison",
      school: "University of Wisconsin–Madison",
      period: "Sep 2025 — Dec 2026",
      degree: "Bachelor of Science (B.S.)",
      major: "Economics",
      minor: "Data Science minor",
      gpa: "3.9 / 4.0",
      details: [
        "Expected graduation: December 2026",
        "Focus: corporate strategy and organization, imperfect competition, data governance, and analytical tools",
      ],
    },
    {
      id: "uc-riverside",
      school: "University of California, Riverside",
      period: "Sep 2023 — Jun 2025",
      degree: "B.S. coursework (transferred)",
      major: "Business Economics",
      gpa: "3.8 / 4.0",
    },
  ],
};
