import type { HeroContent } from "@/types/content";

export const hero: HeroContent = {
  displayName: "贾嘉 Alfred",
  headline: "管理咨询与数字化转型候选人",
  subheadline:
    "具备经济学与数据科学基础，以及 SAP S/4HANA 升级、全球 rollout、PMO 治理、集团财务与制造成本实践，能够把分散信息转化为管理议题、方案与行动闭环。",
  projectsCta: {
    label: "查看项目经历",
    href: "#projects",
  },
  resumeCta: {
    label: "下载中文简历（PDF）",
    comingSoonLabel: "即将上线",
    showWhenUnavailable: "coming-soon",
  },
  contactCta: {
    label: "联系我",
    href: "/cn/contact/",
  },
  systemsCoreLabel: "企业系统数字化转型核心示意",
  strengths: ["业务理解", "结构化分析", "项目推进", "跨团队协同", "快速学习"],
  evidence: [
    { id: "research", value: "742", label: "调研问题" },
    { id: "initiatives", value: "20", label: "转型专题" },
    { id: "requirements", value: "56", label: "GR / MDG 需求" },
  ],
};
