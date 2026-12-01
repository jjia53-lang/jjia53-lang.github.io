import type { Locale } from "@/types";

/** Shared media / asset paths. Use `null` or `[]` when not ready. */
export type MediaAssets = {
  professionalHeadshot: string | null;
  chineseResumePdf: string | null;
  englishResumePdf: string | null;
  /** Leave null until a real QR image exists — nothing is rendered for null. */
  wechatQrCode: string | null;
  jimuClawDemo: string | null;
  jimuClawGithub: string | null;
};

export type ProfileContent = {
  displayName: string;
  fullName: string;
  positioning: string;
  priorityDirections: string[];
  earliestStartDate: string;
  locationPreference: string;
  contact: {
    email: string;
    linkedin: string;
  };
};

export type NavigationItem = {
  id: string;
  href: string;
  label: string;
};

export type NavigationContent = {
  ariaLabel: string;
  items: NavigationItem[];
  resumeLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  footerAriaLabel: string;
  footerTagline: string;
  skipLink: string;
  languageLabel: string;
};

export type ProofPoint = {
  id: string;
  value: string;
  label: string;
  /** Short context so a number is never read without its scope. */
  note: string;
};

export type FocusLayer = {
  id: string;
  label: string;
  items: string[];
};

export type HeroContent = {
  eyebrow: string;
  displayName: string;
  statement: string;
  summary: string;
  availability: string;
  projectsCta: string;
  resumeCta: string;
  emailCta: string;
  proofPoints: ProofPoint[];
  /** Concrete map of what I work on — shown as the hero visual. */
  focusMap: {
    title: string;
    layers: FocusLayer[];
    deliveryLabel: string;
    deliveryItems: string[];
  };
};

export type WorkingPrinciple = {
  id: string;
  title: string;
  body: string;
  /** Where this habit is visible in real work. */
  evidence: string;
};

export type QuickFact = {
  label: string;
  value: string;
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  principlesTitle: string;
  principles: WorkingPrinciple[];
  facts: QuickFact[];
  evidenceLabel: string;
};

export type EvidenceStat = {
  value: string;
  label: string;
};

export type ExperienceItem = {
  id: string;
  organization: string;
  role: string;
  /** e.g. "Freelance / Contract" */
  employment?: string;
  project?: string;
  period: string;
  location?: string;
  /** One sentence used on the homepage. */
  summary: string;
  background: string;
  highlights: string[];
  evidence?: EvidenceStat[];
  tags?: string[];
  /** Optional case-study link (e.g. /cn/projects/sap-s4hana/) */
  caseHref?: string;
};

export type ExperienceContent = {
  eyebrow: string;
  title: string;
  description: string;
  pageTitle: string;
  pageDescription: string;
  items: ExperienceItem[];
  viewAllLabel: string;
  viewAllHref: string;
  caseLinkLabel: string;
  backgroundLabel: string;
  contributionsLabel: string;
};

/**
 * Project kinds are shown on every card and case page so readers can tell
 * client work, personal prototypes and simulations apart.
 */
export type ProjectKind = "client" | "prototype" | "simulation";

export type ProjectItem = {
  slug: string;
  title: string;
  kind: ProjectKind;
  kindLabel: string;
  status?: string;
  period?: string;
  role: string;
  summary: string;
  tags: string[];
  /** Diagram rendered on the card (no decorative imagery). */
  diagram: DiagramKey;
};

export type FeaturedProjectsContent = {
  eyebrow: string;
  title: string;
  description: string;
  viewAllLabel: string;
  viewAllHref: string;
  viewCaseStudyLabel: string;
  roleLabel: string;
  items: ProjectItem[];
};

export type DiagramKey = "fsl-governance" | "jimu-architecture" | "sap-e2e";

export type CaseSection = {
  id: string;
  title: string;
  body?: string;
  items?: string[];
  /** Optional highlighted note shown after the section (e.g. contribution boundary). */
  note?: string;
};

export type CaseStat = {
  value: string;
  label: string;
  note?: string;
};

export type DiagramLabels = Record<string, string>;

/** One-screen skim summary at the top of a case study. */
export type CaseSnapshot = {
  problem: string;
  role: string;
  result: string;
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  kind: ProjectKind;
  kindLabel: string;
  status?: string;
  overview: string;
  /** Skim strip: problem → my role → result. */
  snapshot: CaseSnapshot;
  facts: QuickFact[];
  stats?: CaseStat[];
  statsTitle?: string;
  diagram: {
    key: DiagramKey;
    title: string;
    caption: string;
    labels: DiagramLabels;
  };
  sections: CaseSection[];
  tools?: string[];
  boundary: string;
  confidentiality: string;
  demoUrl?: string | null;
  githubUrl?: string | null;
};

export type ProjectsPageContent = {
  title: string;
  description: string;
  backLabel: string;
  caseNavLabel: string;
  tocLabel: string;
  toolsLabel: string;
  nextLabel: string;
  previousLabel: string;
  ctaTitle: string;
  ctaBody: string;
  demoLabel: string;
  /** In-page canned demo (e.g. JIMU RAG preview) */
  offlineDemoLabel: string;
  githubLabel: string;
  boundaryTitle: string;
  confidentialityTitle: string;
  portfolioTitle: string;
  portfolioDescription: string;
  snapshotTitle: string;
  snapshotProblemLabel: string;
  snapshotRoleLabel: string;
  snapshotResultLabel: string;
};

export type SkillLevel = "practice" | "prototype" | "working";

export type SkillItem = {
  id: string;
  name: string;
  level: SkillLevel;
  /** Where the skill was actually used. */
  evidence: string;
  /** Internal links to case studies / experience. */
  links?: Array<{ label: string; href: string }>;
};

export type SkillGroup = {
  id: string;
  title: string;
  items: SkillItem[];
};

export type SkillsContent = {
  eyebrow: string;
  title: string;
  description: string;
  levelLabels: Record<SkillLevel, string>;
  levelLegend: string;
  groups: SkillGroup[];
  samplesLabel: string;
};

/**
 * Work samples for the future portfolio (SAP, Python, SQL, R, Tableau, Excel,
 * PowerPoint …). Only items with `published: true` are rendered.
 */
export type PortfolioItem = {
  id: string;
  published: boolean;
  /** Matches SkillItem.id, so a sample appears next to the skill it proves. */
  skillIds: string[];
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  format: string;
  /** External or /public link, e.g. "/portfolio/excel-model.pdf" */
  href: string;
  /** Optional preview image under /public */
  image?: string | null;
};

export type EducationItem = {
  id: string;
  school: string;
  period: string;
  degree: string;
  gpa: string;
  details?: string[];
};

export type EducationContent = {
  eyebrow: string;
  title: string;
  items: EducationItem[];
};

export type ContactFormLabels = {
  name: string;
  email: string;
  company: string;
  roleOrOpportunity: string;
  message: string;
  submit: string;
  submitting: string;
  requiredHint: string;
};

export type ContactContent = {
  eyebrow: string;
  title: string;
  description: string;
  emailLabel: string;
  linkedinLabel: string;
  resumeLabel: string;
  wechatLabel: string;
  pageTitle: string;
  pageDescription: string;
  channelsTitle: string;
  formTitle: string;
  formDescription: string;
  /** CTA on the homepage contact band linking to /contact/ */
  openFormLabel: string;
  /** Shown when no remote form provider is configured */
  noServiceNotice: string;
  privacyNoticeTitle: string;
  privacyNotice: string;
  copyEmailLabel: string;
  copiedLabel: string;
  form: ContactFormLabels;
  validation: {
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
  };
  status: {
    mailtoOpened: string;
    submitSuccess: string;
    submitError: string;
    honeypotBlocked: string;
  };
  backToHomeLabel: string;
};

export type SeoContent = {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string | null;
};

export type TableauDashboard = {
  id: string;
  title: string;
  summary: string;
  /** What the viewer can do / what the view shows */
  highlights: string[];
  image: string;
  /** Authentic Tableau export vs data-faithful static preview */
  imageKind: "tableau-export" | "data-preview";
};

export type TableauContent = {
  eyebrow: string;
  title: string;
  description: string;
  courseLabel: string;
  toolsLabel: string;
  downloadLabel: string;
  downloadHref: string;
  imageKindLabels: Record<TableauDashboard["imageKind"], string>;
  openImageLabel: string;
  dashboards: TableauDashboard[];
};

export type SiteContent = {
  locale: Locale;
  profile: ProfileContent;
  navigation: NavigationContent;
  hero: HeroContent;
  about: AboutContent;
  experience: ExperienceContent;
  featuredProjects: FeaturedProjectsContent;
  projectsPage: ProjectsPageContent;
  skills: SkillsContent;
  education: EducationContent;
  contact: ContactContent;
  tableau: TableauContent;
  seo: SeoContent;
  assets: MediaAssets;
};
