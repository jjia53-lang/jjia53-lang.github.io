import type { NavigationContent } from "@/types/content";

export const navigation: NavigationContent = {
  ariaLabel: "Primary",
  footerAriaLabel: "Footer",
  footerTagline: "Management Consulting · Digital Transformation · SAP",
  footerRights: "All rights reserved.",
  resumeLabel: "Resume",
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
  items: [
    { id: "about", href: "/en/#about", label: "About" },
    { id: "education", href: "/en/#education", label: "Education" },
    { id: "experience", href: "/en/experience/", label: "Experience" },
    { id: "projects", href: "/en/projects/", label: "Projects" },
    { id: "toolkit", href: "/en/#toolkit", label: "Capabilities" },
    { id: "contact", href: "/en/contact/", label: "Contact" },
  ],
};
