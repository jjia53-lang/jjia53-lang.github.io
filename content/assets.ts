import type { MediaAssets } from "@/types/content";

/**
 * Shared asset placeholders.
 * Fill paths under /public when assets are ready, e.g. "/images/headshot.jpg".
 * Keep `null` / `[]` until then — UI must not render broken links.
 */
export const mediaAssets: MediaAssets = {
  professionalHeadshot: "/images/alfred-jia-professional-headshot.jpeg",
  chineseResumePdf: "/resume/Alfred_Jia_Management_Consulting_Resume_CN.pdf",
  englishResumePdf: "/resume/Alfred_Jia_Management_Consulting_Resume_EN.pdf",
  wechatQrCode: null,
  jimuClawDemo: null,
  jimuClawGithub: null,
  jimuClawScreenshots: [],
  jimuClawArchitecture: null,
};
