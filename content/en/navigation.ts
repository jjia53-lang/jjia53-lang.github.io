import type { NavigationContent } from "@/types/content";

export const navigation: NavigationContent = {
  ariaLabel: "Main navigation",
  footerAriaLabel: "Footer navigation",
  footerTagline: "Management consulting · Digital transformation · ERP / SAP · Enterprise AI",
  resumeLabel: "Resume",
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
  skipLink: "Skip to main content",
  languageLabel: "Language",
  items: [
    { id: "projects", href: "/en/#projects", label: "Case studies" },
    { id: "tableau", href: "/en/#tableau", label: "Visualization" },
    { id: "experience", href: "/en/#experience", label: "Experience" },
    { id: "about", href: "/en/#about", label: "About" },
    { id: "skills", href: "/en/#skills", label: "Skills" },
    { id: "contact", href: "/en/#contact", label: "Contact" },
  ],
};
