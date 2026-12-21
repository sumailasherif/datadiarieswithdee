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
  variant?: "dark-geometric" | "teal-accent";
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

export interface CourseModule {
  id: string;
  code: string;
  title: string;
  href: string;
  isCurrentPage?: boolean;
  isLocked?: boolean;
  lessons: CourseModuleLessonRef[];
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
