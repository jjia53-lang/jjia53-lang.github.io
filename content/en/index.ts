import type { SiteContent } from "@/types/content";
import { mediaAssets } from "@/content/assets";
import { profile } from "@/content/en/profile";
import { navigation } from "@/content/en/navigation";
import { hero } from "@/content/en/hero";
import { metrics } from "@/content/en/metrics";
import { about } from "@/content/en/about";
import { experience } from "@/content/en/experience";
import { featuredProjects } from "@/content/en/featuredProjects";
import { projectsPage } from "@/content/en/projectsPage";
import { consultingToolkit } from "@/content/en/consultingToolkit";
import { capabilities } from "@/content/en/capabilities";
import { education } from "@/content/en/education";
import { contact } from "@/content/en/contact";
import { seo } from "@/content/en/seo";

export const enContent: SiteContent = {
  locale: "en",
  profile,
  navigation,
  hero,
  metrics,
  about,
  experience,
  featuredProjects,
  projectsPage,
  consultingToolkit,
  capabilities,
  education,
  contact,
  seo,
  assets: mediaAssets,
};
