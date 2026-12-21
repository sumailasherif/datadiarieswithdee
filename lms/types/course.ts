export type LessonStatus = "completed" | "active" | "upcoming";

export type LessonAnchor = `#l${number}` | "#drill";

export interface CaseStudyBlockData {
  id: string;
  eyebrow?: string;
  title: string;
  lead: string;
  bullets?: string[];
  comparison?: {
    leftLabel: string;
    leftBody: string;
    leftNote?: string;
    rightLabel: string;
    rightBody: string;
    rightNote?: string;
    rightTone?: "warning" | "positive";
  };
  matrix?: Array<{
    term: string;
    example: string;
    guidance: string;
  }>;
  takeaway: string;
}

export interface PillarCardItem {
  id: string;
  heading: string;
  body: string;
  question: string;
}

export interface PillarCardsData {
  id: string;
  sectionTitle?: string;
  intro?: string;
  items: PillarCardItem[];
}

export interface OutcomesChecklistData {
  id: string;
  sectionTitle: string;
  lead?: string;
  items: string[];
  closingNote?: string;
}

export interface LessonBannerData {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: string;
  variant?: "dark-geometric" | "teal-accent";
}

export type QaCommentState = "pass" | "warning" | "failed";

export interface ProjectMetadataStrip {
  weight: string;
  windowLabel: string;
  windowStatus?: "open" | "closed";
  qaReviewTimestamp: string;
}

export interface NutshellSummaryData {
  title?: string;
  metrics: Array<{
    label: string;
    value: string;
  }>;
  overallComment: {
    state: QaCommentState;
    author?: string;
    body: string;
  };
}

export interface MandatoryTaskCheck {
  id: string;
  label: string;
  defaultPassed?: boolean;
}

export interface MandatoryTaskItem {
  id: string;
  index: number;
  title: string;
  badge?: "mandatory" | "advanced";
  description: string;
  checks: MandatoryTaskCheck[];
}

export interface LessonPagerRef {
  id: string;
  anchor: LessonAnchor;
  title: string;
  href?: string;
}

export interface DrillRequestItem {
  id: string;
  label: string;
  timestamp: string;
  quote: string;
  hint: string;
}

export interface CourseVideoEmbed {
  provider: "youtube";
  videoId: string;
  title: string;
  channelTitle: string;
  watchUrl: string;
  embedUrl: string;
  guidingQuestions: string[];
  durationMinutes?: number;
}

export interface VideoEmbedData {
  id: string;
  eyebrow?: string;
  title: string;
  provider?: "youtube";
  videoId?: string;
  channelTitle?: string;
  durationLabel?: string;
  durationMinutes?: number;
  watchQuestionsLead?: string;
  watchQuestions: string[];
  guidingQuestions?: string[];
  embedUrl: string;
  watchUrl?: string;
  fallbackUrl: string;
  fallbackLabel?: string;
  caption: string;
}

export interface ReferenceItem {
  id: string;
  title: string;
  source: string;
  url: string;
  note?: string;
}

export interface ReferencesData {
  id: string;
  title?: string;
  defaultOpen?: boolean;
  items: ReferenceItem[];
}

export type AvatarMotionState = "idle" | "celebrate" | "encouraging";

export interface ModuleCheckpointData {
  id: string;
  title: string;
  subtitle: string;
  headerImageUrl: string;
  footerImageUrl?: string;
  avatarState: AvatarMotionState;
  nextActionLabel: string;
  nextHref: string;
}

export interface CourseLesson {
  id: string;
  anchor: LessonAnchor;
  moduleId: string;
  order: number;
  code: string;
  title: string;
  estimatedMinutes: number;
  xpValue: number;
  status: LessonStatus;
  banner: LessonBannerData;
  projectMeta?: ProjectMetadataStrip;
  nutshell?: NutshellSummaryData;
  tasks?: MandatoryTaskItem[];
  video?: VideoEmbedData;
  hookIntro: string[];
  pullQuote?: string;
  caseStudy: CaseStudyBlockData;
  pillars: PillarCardsData;
  drillRequests?: DrillRequestItem[];
  asideNote?: {
    eyebrow: string;
    body: string;
  };
  outcomes: OutcomesChecklistData;
  reflectionPrompts: string[];
  actionPrompt?: {
    eyebrow: string;
    body: string;
  };
  references?: ReferencesData;
  checkpoint?: ModuleCheckpointData;
  prevLesson?: LessonPagerRef;
  nextLesson?: LessonPagerRef;
}

export interface CourseModuleLessonRef {
  id: string;
  anchor: LessonAnchor;
  code: string;
  title: string;
  estimatedMinutes: number;
  status: LessonStatus;
}

export interface CourseModuleSubGroup {
  id: string;
  title: string;
  defaultOpen?: boolean;
  lessons: CourseModuleLessonRef[];
}

export interface CourseModule {
  id: string;
  code: string;
  title: string;
  href: string;
  isCurrentPage?: boolean;
  isLocked?: boolean;
  lessons: CourseModuleLessonRef[];
  subGroups?: CourseModuleSubGroup[];
  checkpoint?: ModuleCheckpointData;
}

export interface CourseTrackMeta {
  courseId: string;
  trackEyebrow: string;
  courseTitle: string;
  badgeLabel: string;
  portalHref: string;
}

export interface ProgressSnapshot {
  completedLessonIds: string[];
  lastVisitedAnchor: LessonAnchor;
  notesByLessonId: Record<string, string>;
  updatedAt: string;
}

export interface CourseProgressAdapter {
  load(courseId: string, moduleId: string): ProgressSnapshot | null;
  save(courseId: string, moduleId: string, snapshot: ProgressSnapshot): void;
}
