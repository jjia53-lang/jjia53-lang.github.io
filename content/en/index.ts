import type { SiteContent } from "@/types/content";
import { mediaAssets } from "@/content/assets";
import { profile } from "@/content/en/profile";
import { navigation } from "@/content/en/navigation";
import { hero } from "@/content/en/hero";
import { about } from "@/content/en/about";
import { experience } from "@/content/en/experience";
import { featuredProjects } from "@/content/en/featuredProjects";
import { projectsPage } from "@/content/en/projectsPage";
import { skills } from "@/content/en/skills";
import { education } from "@/content/en/education";
import { contact } from "@/content/en/contact";
import { tableau } from "@/content/en/tableau";
import { seo } from "@/content/en/seo";

export const enContent: SiteContent = {
  locale: "en",
  profile,
  navigation,
  hero,
  about,
  experience,
  featuredProjects,
  projectsPage,
  skills,
  education,
  contact,
  tableau,
  seo,
  assets: mediaAssets,
};
