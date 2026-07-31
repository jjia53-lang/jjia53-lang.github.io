import type { ConsultingToolkitContent } from "@/types/content";

export const consultingToolkit: ConsultingToolkitContent = {
  eyebrow: "Methods & Tools",
  title: "Consulting Toolkit & Transformation Frameworks",
  introduction:
    "I combine structured problem solving, business process analysis, project governance, and executive communication with ERP, data governance, and enterprise architecture methods to support digital transformation from diagnosis and solution design through implementation.",
  expandLabel: "View details",
  collapseLabel: "Hide details",
  lifecycleTitle: "Transformation lifecycle",
  deliverablesLabel: "Deliverables & governance artifacts",
  additionalToolsLabel: "Additional tools",
  lifecycle: [
    { id: "frame", label: "Problem Framing" },
    { id: "diagnose", label: "Current-State Diagnosis" },
    { id: "design", label: "Architecture & Solution Design" },
    { id: "govern", label: "Roadmap & Governance" },
    { id: "implement", label: "Implementation & Testing" },
    { id: "track", label: "Performance Tracking" },
  ],
  categories: [
    {
      id: "strategy",
      title: "Strategy & Structured Problem Solving",
      description:
        "Break down complex business problems into testable hypotheses, prioritized issues, capability gaps, and actionable transformation roadmaps.",
      proficiencyLabel: "Applied in project settings",
      coreSkills: [
        "Problem definition & problem statement",
        "Issue Tree",
        "MECE structuring",
        "Hypothesis-driven analysis",
        "Root Cause Analysis",
        "Stakeholder Analysis",
        "Gap Analysis",
        "Roadmap Design",
      ],
      supportingSkills: [
        "Business Capability Analysis",
        "Current State / Target State Analysis",
        "Prioritization Matrix",
        "Executive Communication",
        "Value Chain Analysis",
        "Change Impact Analysis",
        "Change Management Awareness",
        "Transformation Roadmap",
        "Benefits Tracking",
        "KPI Framework",
        "Executive Storytelling",
        "Data-driven Decision Support",
      ],
    },
    {
      id: "architecture",
      title: "Enterprise Architecture & Transformation Principles",
      description:
        "Use enterprise architecture, SAP transformation principles, and implementation-path perspectives to relate business capabilities, system boundaries, data flows, and transformation sequencing.",
      proficiencyLabel: "Familiar with · project exposure",
      coreSkills: [
        "TOGAF 4A / Enterprise Architecture",
        "Business Capability Mapping",
        "Target Operating Model",
        "End-to-End Process Thinking",
        "SAP Clean Core",
        "Greenfield / Fit-to-Standard",
      ],
      topics: [
        {
          id: "togaf",
          title: "TOGAF 4A / Enterprise Architecture",
          description:
            "Familiar with the TOGAF architecture domains and the use of business, data, application, and technology architecture perspectives in transformation planning.",
          tags: ["Enterprise architecture", "Transformation planning"],
        },
        {
          id: "capability",
          title: "Business Capability Mapping",
          description:
            "Map strategy and business objectives to core capabilities to identify capability gaps, system support relationships, and investment priorities.",
        },
        {
          id: "tom",
          title: "Target Operating Model",
          description:
            "Analyze target operating models across organization, process, people, data, systems, and governance mechanisms.",
        },
        {
          id: "e2e",
          title: "End-to-End Process Thinking",
          description:
            "Analyze end-to-end processes rather than single departments or modules to identify cross-functional breaks, ownership boundaries, and data handoffs.",
        },
        {
          id: "clean-core",
          title: "SAP Clean Core",
          description:
            "Understand the SAP Clean Core principle of protecting the digital core through standardization, controlled extensions, and decoupled integrations.",
          tags: ["SAP transformation"],
        },
        {
          id: "transformation-path",
          title: "Greenfield / Fit-to-Standard",
          description:
            "Applied Greenfield and Fit-to-Standard concepts in a global ERP rollout, supporting alignment across global templates, regional localization, business scenarios, and testing scope.",
          tags: ["Implementation approach"],
        },
      ],
      supportingSkills: [
        "Operating Model Analysis",
        "Governance Model",
        "Process Diagnosis",
      ],
    },
    {
      id: "governance",
      title: "Project Governance & Process Design",
      description:
        "Support delivery governance through plans, milestones, dependencies, risks, actions, and deliverables, while using process models to clarify ownership, handoffs, and target-state workflows.",
      proficiencyLabel: "Applied in project settings",
      coreSkills: [
        "Project Planning",
        "Gantt Chart",
        "RAID / Issue / Risk Tracking",
        "ROCI",
        "Swimlane Diagram",
        "As-Is / To-Be Process Design",
        "UAT Planning and Tracking",
        "Executive Status Reporting",
      ],
      supportingSkills: [
        "Work Breakdown Structure",
        "Milestone Management",
        "Dependency Tracking",
        "Action Tracking",
        "Deliverable Tracking",
        "Workshop Facilitation",
        "Meeting Governance",
        "Business Process Modeling",
        "Process Hierarchy",
        "BPMN Awareness",
        "RAID Management",
      ],
      deliverables: [
        "Gantt chart",
        "Swimlane diagram",
        "Business process diagram",
        "Issue List",
        "Risk Register",
        "ROCI",
        "UAT Tracker",
        "Management Dashboard",
        "Executive Steering Materials",
      ],
    },
    {
      id: "data",
      title: "Data Governance, Analytics & Enterprise AI",
      description:
        "Use Python, SQL, and Excel for preparation, reconciliation, and analysis, while applying MDG, RAG, and AI content-validation methods to master data, knowledge, and enterprise-data governance.",
      proficiencyLabel: "Working knowledge for business analysis & data governance support",
      coreSkills: [
        "Python · Pandas",
        "SQL query & reconciliation",
        "Data Quality Checks",
        "Master Data Governance",
        "Metric Definition",
        "RAG Knowledge Retrieval",
        "AI Content Validation",
        "Management Reporting",
      ],
      supportingSkills: [
        "Data cleaning & merging",
        "Exploratory Data Analysis",
        "Basic automated data prep",
        "Join / Aggregation",
        "Business metric extraction",
        "Data Standardization",
        "Data Ownership",
        "Data Lineage Awareness",
        "Reconciliation",
        "Data Issue Tracking",
        "Trend Analysis",
        "Drill-down Analysis",
        "Executive Data Presentation",
      ],
    },
    {
      id: "erp",
      title: "ERP, SAP & Consulting Deliverables",
      description:
        "Focus on SAP FICO as a primary capability, complemented by Group Reporting, MDG, and multi-module project exposure, with consulting tools for communication, process mapping, and documentation.",
      proficiencyLabel: "Project exposure · working knowledge",
      coreSkills: [
        "SAP FICO",
        "SAP Group Reporting",
        "SAP MDG",
        "SAP S/4HANA Transformation",
        "Global ERP Rollout",
        "PowerPoint",
        "Excel",
        "Visio",
        "Word",
      ],
      topics: [
        {
          id: "sap-fico",
          title: "SAP FICO",
          description:
            "Primary SAP capability covering finance scenario mapping, requirements translation, and delivery collaboration.",
          tags: ["Primary"],
        },
        {
          id: "sap-gr-mdg",
          title: "SAP Group Reporting / MDG",
          description:
            "Self-study and project practice supporting requirements analysis and closure for group reporting and master-data governance.",
          tags: ["Project practice"],
        },
        {
          id: "sap-exposure",
          title: "Project exposure modules",
          description:
            "Project exposure to SAP MM, SD, PP, QM, and EWM, as well as UAT, master data, and systems integration. Not positioned as independent module implementation expertise.",
          tags: ["Project exposure"],
        },
        {
          id: "ppt",
          title: "PowerPoint",
          description:
            "Storyline design, executive presentation, slide structuring, and data storytelling for leadership communication.",
        },
        {
          id: "excel",
          title: "Excel",
          description:
            "Data cleaning, pivot tables, KPI tracking, reconciliation, project trackers, and basic modeling.",
        },
        {
          id: "word",
          title: "Word",
          description:
            "Consulting reports, meeting minutes, requirements documentation, blueprint documentation, and governance materials.",
        },
        {
          id: "visio",
          title: "Visio",
          description:
            "Process mapping, swimlane diagrams, system architecture diagrams, and integration diagrams for diagnosis and delivery communication.",
        },
        {
          id: "cursor",
          title: "Cursor",
          description:
            "AI-assisted prototyping, static website development, and rapid internal tool experimentation.",
        },
        {
          id: "enterprise-ai",
          title: "Dify / WeKnora / DB-GPT",
          description:
            "Used to prototype RAG retrieval, process Q&A, NL2SQL, and enterprise AI workflows.",
        },
      ],
      supportingSkills: [
        "SAP MM / SD / PP / QM / EWM",
        "SAP Group Reporting",
        "SAP MDG",
        "UAT",
        "Master Data",
        "Systems Integration",
      ],
      additionalTools: [],
    },
  ],
};
