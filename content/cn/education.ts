import type { EducationContent } from "@/types/content";

export const education: EducationContent = {
  eyebrow: "教育",
  title: "教育背景",
  description: "经济学训练与数据科学方法，为咨询分析、企业系统与数据治理实践提供基础。",
  items: [
    {
      id: "uw-madison",
      school: "威斯康星大学麦迪逊分校",
      period: "2025.09 — 2026.12",
      degree: "理学学士（BS）",
      major: "经济学",
      minor: "辅修 Data Science",
      gpa: "3.9 / 4.0",
      details: ["预计 2026 年 12 月毕业", "学习重点：企业战略与组织、不完全竞争、数据治理与分析工具"],
    },
    {
      id: "uc-riverside",
      school: "加利福尼亚大学河滨分校",
      period: "2023.09 — 2025.06",
      degree: "本科课程（转学）",
      major: "商业经济学",
      gpa: "3.8 / 4.0",
    },
  ],
};
