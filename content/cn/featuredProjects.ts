import type { FeaturedProjectsContent } from "@/types/content";

export const featuredProjects: FeaturedProjectsContent = {
  eyebrow: "项目",
  title: "精选项目",
  description: "咨询交付与产品探索案例，详情见独立案例页。",
  viewAllLabel: "查看全部项目",
  viewAllHref: "/cn/projects/",
  viewCaseStudyLabel: "查看案例",
  items: [
    {
      id: "sap-s4hana",
      slug: "sap-s4hana",
      title: "佛山照明 SAP S/4HANA 升级与数智化规划",
      description:
        "参与将 701 条蓝图需求结构化并沉淀为 23 项高价值场景，以 PMO 治理支持跨团队评审与跟进。",
      meta: "咨询案例",
      tags: [
        "TOGAF 4A",
        "Clean Core",
        "PMO",
        "SAP S/4HANA",
      ],
      href: "/cn/projects/sap-s4hana/",
      coverImage: "/projects/sap-transformation-cover.png",
      coverAlt: "SAP S/4HANA 数字化转型项目封面示意",
      coverTreatment: "image",
    },
    {
      id: "jimu-claw",
      slug: "jimu-claw",
      title: "JIMU Claw / 积木 Claw",
      description:
        "个人 AI 产品原型：验证 RAG 与 NL2SQL 两条路径，以 3 个控制点约束上下文、提示词与输出（开发中）。",
      meta: "产品",
      status: "开发中",
      tags: ["RAG", "NL2SQL", "知识治理"],
      href: "/cn/projects/jimu-claw/",
      coverImage: "/projects/jimu-claw-cover.png",
      coverAlt: "JIMU Claw 企业 AI 知识库产品封面示意",
      coverTreatment: "image",
    },
    {
      id: "sap-e2e-simulation",
      slug: "sap-e2e-simulation",
      title: "SAP 端到端业务仿真",
      description:
        "以快消企业为案例，设计双公司架构与采购、生产、销售、库存、财务端到端流程。",
      meta: "仿真案例",
      tags: ["SAP", "流程设计", "财务"],
      href: "/cn/projects/sap-e2e-simulation/",
      coverImage: "/projects/sap-e2e-cover.png",
      coverTreatment: "image",
      coverAlt: "SAP 端到端业务流程仿真封面示意",
    },
  ],
};
