import type { MediaAssets } from "@/types/content";

/**
 * Shared asset paths under /public.
 * Keep `null` until a real file exists — the UI renders nothing for null,
 * so no placeholder ever reaches the published site.
 */
export const mediaAssets: MediaAssets = {
  professionalHeadshot: "/images/alfred-jia-professional-headshot.jpg",
  chineseResumePdf: "/resume/Alfred_Jia_Management_Consulting_Resume_CN.pdf",
  englishResumePdf: "/resume/Alfred_Jia_Management_Consulting_Resume_EN.pdf",
  wechatQrCode: "/images/wechat-qr.jpg",
  /** Public demo URL once ready — wired into the JIMU case study automatically */
  jimuClawDemo: null,
  /** Public GitHub URL once ready — wired into the JIMU case study automatically */
  jimuClawGithub: null,
};
