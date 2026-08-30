import type { HeroContent } from "@/types/content";

export const hero: HeroContent = {
  displayName: "贾嘉 Alfred",
  headline: "数字化转型与 SAP 咨询顾问",
  subheadline:
    "以结构化分析连接业务、系统与交付，推进跨境 SAP S/4HANA rollout、数智化规划与企业 AI 知识资产落地。",
  availability: "2026 年 12 月毕业 · 2027 年 1 月可入职 · 工作城市不限",
  projectsCta: {
    label: "查看案例 Case Studies",
    href: "#projects",
  },
  resumeCta: {
    label: "下载简历 Resume",
    comingSoonLabel: "即将上线",
    showWhenUnavailable: "coming-soon",
  },
  systemsCoreLabel: "企业系统数字化转型核心示意",
  strengths: ["业务洞察", "结构化分析", "项目治理", "跨团队协同", "自驱成长"],
  evidence: [
    { id: "research", value: "742", label: "业务访谈问题" },
    { id: "initiatives", value: "20", label: "管理与数字化专题" },
    { id: "requirements", value: "56", label: "财务 / 成本需求" },
  ],
};
