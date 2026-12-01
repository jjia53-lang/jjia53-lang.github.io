import type { ProjectCaseStudy } from "@/types/content";

export const sapS4hanaCaseStudy: ProjectCaseStudy = {
  slug: "sap-s4hana",
  title: "Foshan Lighting SAP S/4HANA Upgrade & Digital Roadmap",
  kind: "client",
  kindLabel: "Client program · Team output",
  status: "Ongoing",
  overview:
    "During blueprint planning — a ~12-person consulting team working in parallel with seven client functions — I run PMO cadence and information governance, turning changing requirements from many sources into one traceable, reviewable view.",
  snapshot: {
    problem: "Requirements from many teams used different wording and kept changing; review lacked one traceable, ranked input.",
    role: "PMO assistant: governance cadence, single log and version control; coordinated eight consultants directly.",
    result: "The team narrowed 701 requirements to 23 priority scenarios; the view I maintained supported review and follow-up.",
  },
  facts: [
    { label: "Timeline", value: "Jun 2026 — Present" },
    { label: "My role", value: "Junior Consultant · PMO Assistant (freelance / contract via Eviden China)" },
    { label: "Team", value: "~12 consultants; I coordinate 8 directly" },
    { label: "Phase", value: "Blueprint planning" },
  ],
  statsTitle: "Scope numbers (requirement counts, not business benefits)",
  stats: [
    { value: "701 → 23", label: "Blueprint requirements → priority scenarios", note: "Review scope as of 2026-08-27; team output" },
    { value: "720", label: "Requirements in the V5 snapshot", note: "2026-07-31; counts change by version" },
    { value: "8", label: "Consultants coordinated directly" },
    { value: "7", label: "Client functions working in parallel" },
  ],
  diagram: {
    key: "fsl-governance",
    title: "How scattered input becomes review input",
    caption:
      "Schematic: requirements go into one log, are classified across TOGAF's four domains, deduplicated and reviewed; the governance cadence gives every open item an owner and a deadline. No internal client detail is shown.",
    labels: {
      inputs: "Scattered input",
      in1: "Interviews",
      in2: "Meeting notes",
      in3: "Team requirement lists",
      ledger: "Single log",
      ledgerSub: "Owner · dependency · deadline · version",
      togaf: "TOGAF 4A classification",
      d1: "Business",
      d2: "Data",
      d3: "Application",
      d4: "Technology",
      review: "Dedupe & review",
      reviewSub: "Importance × urgency",
      out: "Priority scenarios",
      outSub: "Input to phased planning",
      snapshots: "Version snapshots",
      snap1: "07-31 · V5 · 720",
      snap2: "08-27 · review scope · 701",
      snap3: "23 priority scenarios",
      cadence: "Governance cadence",
      c1: "Daily review",
      c2: "Weekly · program director",
      c3: "Biweekly · client management",
    },
  },
  sections: [
    {
      id: "background",
      title: "Background",
      body:
        "Foshan Electrical and Lighting (FSL) is upgrading to SAP S/4HANA alongside a digital roadmap. When I joined, the program was in blueprint planning: a ~12-person consulting team worked in parallel with seven client functions, and requirements from many business and technology teams kept changing as interviews and discussions progressed.",
    },
    {
      id: "problem",
      title: "Problem",
      items: [
        "Interview findings were scattered and worded differently, so the same need showed up in several teams' lists.",
        "Requirement versions kept changing; management review needed a traceable, ranked input rather than separate lists.",
        "Cross-team dependencies and open decisions lacked one view of owners, deadlines and risks.",
      ],
    },
    {
      id: "role",
      title: "My role",
      body:
        "PMO assistant. I own governance cadence, trackers and version control, and review materials, coordinating eight consultants directly and supporting workstream leads on requirement clarification and cross-domain alignment.",
      note:
        "Boundary: I am not the final decision maker on business solutions. The 701 requirements and 23 scenarios are cumulative team output; scope and solution decisions are made by the client and workstream leads.",
    },
    {
      id: "method",
      title: "Method",
      items: [
        "ROCI (Responsible–Owner–Consulted–Informed): make clear who works on each item, who decides, and who is consulted or informed.",
        "TOGAF 4A: place each requirement in the business, data, application or technology domain to deduplicate, find dependencies and trace origins.",
        "Importance × urgency: give review discussions a ranking basis.",
        "Clean Core: treat standard functionality as the baseline when assessing extensions and integration with MES, WMS, PLM and other systems.",
      ],
    },
    {
      id: "actions",
      title: "Key actions",
      items: [
        "Built and maintain the Gantt plan and issue / requirement / deliverable / action logs with owners, dependencies, deadlines and version changes.",
        "Run daily reviews and support weekly program-director and biweekly client-management meetings, turning progress, risks, pending decisions and next steps into executive materials.",
        "Help structure blueprint requirements across TOGAF's four domains for deduplication, prioritization and traceability.",
        "Support mapping of core processes and MES / WMS / PLM integration needs under Clean Core.",
        "Researched Migration Cockpit, MDG DQM / Consolidation, Rule Mining and controlled text classification for migration and meeting records; wrote the project AI-use SOP and built a local knowledge base to check terminology, meaning and speaker identification.",
      ],
    },
    {
      id: "deliverables",
      title: "My deliverables",
      items: [
        "ROCI matrix and PMO governance trackers",
        "Daily review notes and weekly / biweekly management materials",
        "Requirement view classified across TOGAF's four domains, with traceability",
        "Clean Core and surrounding-system integration notes",
        "Project AI-use SOP and local knowledge base",
      ],
    },
    {
      id: "result",
      title: "Result",
      body:
        "Before the August 27, 2026 blueprint review, the team deduplicated and classified 701 accumulated requirements into 23 priority scenarios as input to phased planning; the shared view I maintain tracks owners and deadlines for requirements, risks and actions. The program is ongoing — these numbers describe requirement scope, not go-live results or business benefits.",
    },
    {
      id: "reflection",
      title: "Reflection",
      items: [
        "Requirement counts move with every version — 720 at the end of July, 701 in the late-August review scope. Any number I quote needs a date and a definition.",
        "PMO work is valuable when it makes “who owns it, by when, depending on whom” visible; structure on its own never replaces business judgment.",
      ],
    },
  ],
  tools: ["ROCI", "TOGAF 4A", "Clean Core", "Gantt", "Issue / RAID logs", "SAP S/4HANA", "Group Reporting", "MDG"],
  boundary:
    "I own PMO governance, structuring support, version control and review follow-through. Requirements and scenarios are cumulative team output; solution and scope decisions are shared by the client and workstream leads.",
  confidentiality:
    "Only anonymized totals, methods and role boundaries are published. No internal requirement details, names, system configuration, business data, screenshots or files.",
};
