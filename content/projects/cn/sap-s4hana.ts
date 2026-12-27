import type { ProjectCaseStudy } from "@/types/content";

export const sapS4hanaCaseStudy: ProjectCaseStudy = {
  slug: "sap-s4hana",
  title: "佛山照明 SAP S/4HANA 升级与数智化规划",
  kind: "client",
  kindLabel: "客户项目 · 团队成果",
  overview:
    "在约 12 人咨询团队、7 大客户职能并行的蓝图规划阶段，我负责 PMO 节奏与信息治理，把持续变化的多来源需求整理成可追踪、可评审的统一视图。",
  snapshot: {
    problem: "多团队需求口径不一、版本持续变化，缺少一份可追踪、可排序的评审输入。",
    role: "PMO 助理：治理节奏、统一台账与版本控制，直接协调 8 名顾问。",
    result: "团队把 742 条访谈发现归并为 20 项举措；我维护的统一视图支撑评审与跟踪。",
  },
  facts: [
    { label: "时间", value: "2026.06 — 2026.09" },
    { label: "我的角色", value: "初级咨询顾问 · PMO 助理（Freelance / Contract，源讯中国 Eviden）" },
    { label: "团队", value: "约 12 人咨询团队；直接协调 8 名顾问" },
    { label: "项目阶段", value: "蓝图规划" },
  ],
  statsTitle: "范围数字（均为需求整理口径，不是业务收益）",
  stats: [
    { value: "742 → 20", label: "访谈发现 → 举措", note: "团队成果" },
    { value: "720", label: "需求整理 V5 快照", note: "2026-07-31；数量随版本变化" },
    { value: "8", label: "直接协调的顾问" },
    { value: "7", label: "并行协作的客户职能" },
  ],
  diagram: {
    key: "fsl-governance",
    title: "需求如何从分散输入变成评审输入",
    caption:
      "示意图：需求先进入统一台账，再按 TOGAF 四域归类、去重和评审；治理节奏保证每个待决事项都有负责人和期限。不含任何客户内部明细。",
    labels: {
      inputs: "分散输入",
      in1: "业务访谈",
      in2: "会议纪要",
      in3: "各团队需求",
      ledger: "统一台账",
      ledgerSub: "负责人 · 依赖 · 期限 · 版本",
      togaf: "TOGAF 四域归类",
      d1: "业务",
      d2: "数据",
      d3: "应用",
      d4: "技术",
      review: "去重与评审",
      reviewSub: "重要性 × 紧迫性",
      out: "举措",
      outSub: "分期规划输入",
      snapshots: "版本快照",
      snap1: "07-31 · V5 · 720 条",
      snap2: "742 条访谈发现",
      snap3: "20 项举措",
      cadence: "治理节奏",
      c1: "每日复盘",
      c2: "周度 · 项目总监",
      c3: "双周 · 客户管理层",
    },
  },
  sections: [
    {
      id: "background",
      title: "背景",
      body:
        "佛山照明推进 SAP S/4HANA 升级与数智化规划。我加入时项目处于蓝图规划阶段：约 12 人的咨询团队与客户 7 大职能并行工作，需求来自多个业务与技术团队，并随访谈和讨论不断更新版本。",
    },
    {
      id: "problem",
      title: "问题",
      items: [
        "访谈信息分散、口径不一，同一需求在不同团队的清单里以不同说法出现。",
        "需求版本持续变化，管理层评审需要一份可追溯、可排序的输入，而不是零散清单。",
        "跨团队依赖与待决事项多，缺少统一的负责人、期限与风险视图。",
      ],
    },
    {
      id: "role",
      title: "我的角色",
      body:
        "PMO 助理。负责治理节奏、台账与版本控制、评审材料，直接协调 8 名顾问；支持各模块负责人完成需求澄清与跨域协同。",
      note:
        "边界：我不是业务方案的最终决策人。742 条访谈发现与 20 项举措是团队累计成果，范围与方案判断由客户和各模块负责人共同完成。",
    },
    {
      id: "method",
      title: "分析方法",
      items: [
        "ROCI（Responsible–Owner–Consulted–Informed）：明确每个议题由谁负责、谁拍板、谁需要被咨询或知会。",
        "TOGAF 4A：把需求放到业务、数据、应用、技术四个架构域，便于去重、找依赖、做溯源。",
        "重要性 × 紧迫性：为评审讨论提供排序依据。",
        "Clean Core：以标准功能为基线，评估扩展与 MES / WMS / PLM 等周边系统的集成边界。",
      ],
    },
    {
      id: "actions",
      title: "关键行动",
      items: [
        "建立并维护甘特图与 Issue / 需求 / 交付物 / 行动台账，记录负责人、依赖、截止时间和版本变化。",
        "组织每日复盘，支持周度项目总监汇报与双周客户管理层沟通，把进度、风险、待决事项和下一步提炼成管理层材料。",
        "按 TOGAF 四域参与结构化蓝图需求，支持去重、优先级讨论与需求溯源。",
        "围绕 Clean Core 支持梳理核心流程及 MES / WMS / PLM 集成需求。",
        "研究 Migration Cockpit、MDG DQM / Consolidation、Rule Mining 与受控文本分类在迁移和会议记录中的用法，形成项目 AI 使用 SOP，并搭建本地知识库校验术语、语义与人员识别。",
      ],
    },
    {
      id: "deliverables",
      title: "我的交付物",
      items: [
        "ROCI 职责矩阵与 PMO 治理台账",
        "日复盘记录、周度与双周管理层汇报材料",
        "按 TOGAF 四域归类的需求视图与溯源记录",
        "Clean Core 与周边系统集成梳理材料",
        "项目 AI 使用 SOP 与本地知识库",
      ],
    },
    {
      id: "result",
      title: "结果",
      body:
        "团队把 742 条访谈发现去重、归类，归并为 20 项举措，作为后续分期规划的输入；我维护的统一视图用于跟踪需求、风险和行动项的负责人与期限。这些数字描述的是需求整理范围，不代表上线结果或业务收益。",
    },
    {
      id: "reflection",
      title: "反思",
      items: [
        "需求数量会随版本变化——7 月底是 720 条。引用任何数字都要带上日期和口径。",
        "PMO 的价值在于让“谁负责、何时完成、依赖谁”清楚可见；结构化本身不能代替业务判断。",
      ],
    },
  ],
  tools: ["ROCI", "TOGAF 4A", "Clean Core", "甘特图", "Issue / RAID 台账", "SAP S/4HANA", "Group Reporting", "MDG"],
  boundary:
    "我负责 PMO 治理、结构化支持、版本控制与评审推进。需求与场景是团队累计成果；方案判断与范围决策由客户和各模块负责人共同完成。",
  confidentiality:
    "仅公开脱敏后的汇总数量、方法与职责边界；不展示内部需求明细、人员名单、系统配置、经营数据、项目截图或文件。",
};
