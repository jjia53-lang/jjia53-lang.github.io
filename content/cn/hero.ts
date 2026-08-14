import type { HeroContent } from "@/types/content";

export const hero: HeroContent = {
  displayName: "贾嘉 Alfred",
  headline: "数字化转型与 SAP 咨询顾问",
  subheadline:
    "威斯康星大学麦迪逊分校经济学本科、数据科学辅修；以付费咨询项目经验支持 SAP S/4HANA 全球 rollout 与数智化规划，覆盖六大业务职能，并将 742 条业务输入提炼为 20 项管理提升与数字化专题。",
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
  strengths: ["业务洞察", "结构化分析", "项目治理", "跨团队协同", "自驱成长"],
  evidence: [
    { id: "research", value: "742", label: "调研问题" },
    { id: "initiatives", value: "20", label: "转型专题" },
    { id: "requirements", value: "56", label: "GR / MDG 需求" },
  ],
};
