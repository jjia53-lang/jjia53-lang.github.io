import type { SiteContent } from "@/types/content";
import { mediaAssets } from "@/content/assets";
import { profile } from "@/content/cn/profile";
import { navigation } from "@/content/cn/navigation";
import { hero } from "@/content/cn/hero";
import { about } from "@/content/cn/about";
import { experience } from "@/content/cn/experience";
import { featuredProjects } from "@/content/cn/featuredProjects";
import { projectsPage } from "@/content/cn/projectsPage";
import { skills } from "@/content/cn/skills";
import { education } from "@/content/cn/education";
import { contact } from "@/content/cn/contact";
import { tableau } from "@/content/cn/tableau";
import { seo } from "@/content/cn/seo";

export const cnContent: SiteContent = {
  locale: "cn",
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
