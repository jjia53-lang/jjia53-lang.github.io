import type { Locale } from "@/types";

/** Shared media / asset paths. Use `null` or `[]` when not ready. */
export type MediaAssets = {
  professionalHeadshot: string | null;
  chineseResumePdf: string | null;
  englishResumePdf: string | null;
  wechatQrCode: string | null;
  jimuClawDemo: string | null;
  jimuClawGithub: string | null;
  jimuClawScreenshots: string[];
  jimuClawArchitecture: string | null;
};

export type ProfileContent = {
  displayName: string;
  passportGivenName: string;
  passportFamilyName: string;
  positioning: string;
  priorityDirections: string[];
  secondaryDirections: string[];
  earliestStartDate: string;
  locationPreference: string;
  workAuthorization?: string;
  contact: {
    email: string;
    linkedin: string;
    showWechatQr: boolean;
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
  footerRights: string;
};

export type HeroCta = {
  label: string;
  href: string;
};

export type HeroResumeCta = {
  label: string;
  /** Shown when the resume file is unavailable and showWhenUnavailable is "coming-soon" */
  comingSoonLabel: string;
  showWhenUnavailable: "coming-soon" | "hidden";
};

export type HeroEvidenceMetric = {
  id: string;
  value: string;
  label: string;
};

export type HeroContent = {
  displayName: string;
  headline: string;
  subheadline: string;
  availability: string;
  projectsCta: HeroCta;
  resumeCta: HeroResumeCta;
  /** Small evidence metrics shown in the midnight hero */
  evidence?: HeroEvidenceMetric[];
  /** Aria label for the interactive systems core */
  systemsCoreLabel?: string;
  /** Personal strengths displayed around the rotating hero nodes */
  strengths?: string[];
};

export type MetricItem = {
  id: string;
  label: string;
  value: string;
  hint?: string;
};

export type MetricsContent = {
  eyebrow?: string;
  title?: string;
  items: MetricItem[];
};

export type AboutContent = {
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  portraitLabel?: string;
  portraitComingSoon?: string;
};

export type ExperienceItem = {
  id: string;
  organization: string;
  /** Public client name when confidentiality applies */
  clientName?: string;
  role: string;
  project?: string;
  period: string;
  location?: string;
  /** Project background / context */
  background: string;
  /** My role summary */
  roleSummary: string;
  /** Key work, outcomes, methods — shown on detail page; homepage shows subset */
  highlights: string[];
  tags?: string[];
};

export type ExperienceContent = {
  eyebrow?: string;
  title: string;
  description?: string;
  items: ExperienceItem[];
  viewAllLabel: string;
  viewAllHref: string;
  expandLabel: string;
  collapseLabel: string;
  homepagePreviewCount: number;
};

export type ProjectItem = {
  id: string;
  slug: string;
  title: string;
  description: string;
  meta?: string;
  status?: string;
  tags?: string[];
  href?: string | null;
  demoUrl?: string | null;
  githubUrl?: string | null;
  /** Cover image under /public — used with next/image */
  coverImage?: string | null;
  coverAlt?: string;
  /** Prefer text/CSS-led card over cover reuse */
  coverTreatment?: "image" | "diagram";
};

export type FeaturedProjectsContent = {
  eyebrow?: string;
  title: string;
  description?: string;
  viewAllLabel: string;
  viewAllHref: string;
  viewCaseStudyLabel: string;
  items: ProjectItem[];
};

export type ProjectDeliverableImage = {
  id: string;
  label: string;
  src: string | null;
  alt: string;
  placeholderLabel: string;
};

export type ProjectCaseStudySection = {
  title: string;
  items?: string[];
  body?: string;
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  status?: string;
  overview: string;
  businessContext?: ProjectCaseStudySection;
  myRole?: ProjectCaseStudySection;
  keyActivities?: ProjectCaseStudySection;
  quantifiedOutcomes?: ProjectCaseStudySection;
  deliverables?: ProjectCaseStudySection;
  capabilitiesDemonstrated?: ProjectCaseStudySection;
  confidentialityNotice: string;
  /** Recruiter-friendly C-R-A-R-E structure for a sub-90-second read. */
  readingTime?: string;
  context?: ProjectCaseStudySection;
  role?: ProjectCaseStudySection;
  action?: ProjectCaseStudySection;
  result?: ProjectCaseStudySection;
  evidence?: ProjectCaseStudySection;
  personalBoundary?: string;
  /** Structured metrics for SAP project */
  stats?: Array<{ label: string; value: string }>;
  deliverableImages?: ProjectDeliverableImage[];
  /** Cover shown at top of case study */
  coverImage?: string | null;
  coverAlt?: string;
  /** JIMU Claw fields */
  positioning?: string;
  coreFeatures?: string[];
  technologies?: string[];
  demoUrl?: string | null;
  githubUrl?: string | null;
  demoLabel?: string;
  githubLabel?: string;
};

export type ProjectsPageContent = {
  title: string;
  description?: string;
};

export type ConsultingToolkitLifecycleStep = {
  id: string;
  label: string;
};

export type ConsultingToolkitTopic = {
  id: string;
  title: string;
  description: string;
  tags?: string[];
};

export type ConsultingToolkitCategory = {
  id: string;
  title: string;
  description: string;
  /** Restrained proficiency wording, e.g. Applied in project settings */
  proficiencyLabel?: string;
  /** Shown by default (5–8 items) */
  coreSkills: string[];
  /** Shown in expand panel */
  supportingSkills?: string[];
  /** Named methods / frameworks with short explanations */
  topics?: ConsultingToolkitTopic[];
  /** Named deliverables / artifacts */
  deliverables?: string[];
  /** Secondary tools (e.g. CapCut) — not core consulting weight */
  additionalTools?: ConsultingToolkitTopic[];
};

export type ConsultingToolkitContent = {
  eyebrow?: string;
  title: string;
  introduction: string;
  expandLabel: string;
  collapseLabel: string;
  lifecycleTitle?: string;
  deliverablesLabel: string;
  additionalToolsLabel: string;
  lifecycle: ConsultingToolkitLifecycleStep[];
  categories: ConsultingToolkitCategory[];
};

export type CapabilityItem = {
  id: string;
  title: string;
  description: string;
};

export type CapabilitiesContent = {
  eyebrow?: string;
  title: string;
  description?: string;
  items: CapabilityItem[];
};

export type EducationItem = {
  id: string;
  school: string;
  period: string;
  degree: string;
  major: string;
  minor?: string;
  gpa: string;
  details?: string[];
};

export type EducationContent = {
  eyebrow?: string;
  title: string;
  description?: string;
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
  eyebrow?: string;
  title: string;
  description?: string;
  emailLabel: string;
  linkedinLabel: string;
  wechatLabel?: string;
  wechatComingSoon: string;
  pageTitle: string;
  pageDescription: string;
  channelsTitle: string;
  formTitle: string;
  formDescription: string;
  /** Shown when no remote form provider is configured */
  noServiceNotice: string;
  privacyNoticeTitle: string;
  privacyNotice: string;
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

export type SiteContent = {
  locale: Locale;
  profile: ProfileContent;
  navigation: NavigationContent;
  hero: HeroContent;
  metrics: MetricsContent;
  about: AboutContent;
  experience: ExperienceContent;
  featuredProjects: FeaturedProjectsContent;
  projectsPage: ProjectsPageContent;
  consultingToolkit: ConsultingToolkitContent;
  capabilities: CapabilitiesContent;
  education: EducationContent;
  contact: ContactContent;
  seo: SeoContent;
  assets: MediaAssets;
};
