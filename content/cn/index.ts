import type { SiteContent } from "@/types/content";
import { mediaAssets } from "@/content/assets";
import { profile } from "@/content/cn/profile";
import { navigation } from "@/content/cn/navigation";
import { hero } from "@/content/cn/hero";
import { metrics } from "@/content/cn/metrics";
import { about } from "@/content/cn/about";
import { experience } from "@/content/cn/experience";
import { featuredProjects } from "@/content/cn/featuredProjects";
import { projectsPage } from "@/content/cn/projectsPage";
import { consultingToolkit } from "@/content/cn/consultingToolkit";
import { capabilities } from "@/content/cn/capabilities";
import { education } from "@/content/cn/education";
import { contact } from "@/content/cn/contact";
import { seo } from "@/content/cn/seo";

export const cnContent: SiteContent = {
  locale: "cn",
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
