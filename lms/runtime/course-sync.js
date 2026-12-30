/* ==========================================================================
   Data Diaries With Dee — Multi-Course Progress & Sequential Unlock Sync
   Powers ALL courses (Course 01, 02, 03, 04, Cyber) with per-course synced
   localStorage stores, sequential module unlocking, and shared Savanna UI helpers.
   ========================================================================== */

export const LEGACY_M1_KEY = "ddd_lms_progress_v2:course-03:course-03-module-01";

export const COURSES_CATALOG = {
  "course-01": {
    courseId: "course-01",
    codeLabel: "Course 01",
    trackEyebrow: "Course 01 · Executive Operations Track",
    courseTitle: "The Assistant They Can't Replace",
    badgeLabel: "Free Course",
    portalHref: "/courses",
    capstoneHref: "/course-01-capstone",
    themeLabel: "Warm Amber",
    references: [
      {
        title: "Emberlern Executive Operations Playbook · Course 01 Overview",
        source: "The Data Diaries With Dee",
        url: "/course-01",
        note: "Full syllabus, deliverables, and week-by-week operating rhythm for Executive Operations.",
      },
      {
        title: "Getting Things Done & Executive Inbox Triage Principles",
        source: "Operations Reference",
        url: "https://hbr.org/topic/subject/time-management",
        note: "Practical frameworks for protecting executive attention, calendar blocks, and clear decision handoffs.",
      },
    ],
    modules: [
      { id: "course-01-module-01", code: "Module 01", title: "What A Client Is Actually Buying", href: "/course-01-module-01", xp: 550 },
      { id: "course-01-module-02", code: "Module 02", title: "Running Someone Else's Inbox", href: "/course-01-module-02", xp: 600 },
      { id: "course-01-module-03", code: "Module 03", title: "Holding Someone Else's Diary", href: "/course-01-module-03", xp: 600 },
      { id: "course-01-module-04", code: "Module 04", title: "Files, Documents and Shared Knowledge", href: "/course-01-module-04", xp: 600 },
      { id: "course-01-module-05", code: "Module 05", title: "Meetings, and What Happens After Them", href: "/course-01-module-05", xp: 600 },
      { id: "course-01-module-06", code: "Module 06", title: "Reliable Research and Data", href: "/course-01-module-06", xp: 600 },
      { id: "course-01-module-07", code: "Module 07", title: "Working with AI Tools", href: "/course-01-module-07", xp: 600 },
      { id: "course-01-module-08", code: "Module 08", title: "Communication and Discretion", href: "/course-01-module-08", xp: 600 },
      { id: "course-01-module-09", code: "Module 09", title: "Running Your Own Business", href: "/course-01-module-09", xp: 600 },
      { id: "course-01-module-10", code: "Module 10", title: "Finding Your First Three Clients", href: "/course-01-module-10", xp: 600 },
      { id: "course-01-capstone", code: "Capstone", title: "One Busy Week with a New Client", href: "/course-01-capstone", xp: 800 },
    ],
  },
  "course-02": {
    courseId: "course-02",
    codeLabel: "Course 02",
    trackEyebrow: "Course 02 · Customer Operations Track",
    courseTitle: "The Ticket That Doesn't Come Back",
    badgeLabel: "Free Course",
    portalHref: "/courses",
    capstoneHref: "/course-02-capstone",
    themeLabel: "Royal Cobalt",
    references: [
      {
        title: "Customer Operations Track · Course 02 Overview",
        source: "The Data Diaries With Dee",
        url: "/course-02",
        note: "Complete module map for queue triage, de-escalation, refund policies, and knowledge-base systems.",
      },
      {
        title: "Help Scout Customer Service & De-Escalation Guides",
        source: "Customer Operations Reference",
        url: "https://www.helpscout.com/helpu/",
        note: "Industry playbooks for first-contact resolution, empathetic written tone, and self-service documentation.",
      },
    ],
    modules: [
      // Module 01 keeps its old Course 04 address. See SHARED_MODULE_ID.
      { id: "course-04-module-01", code: "Module 01", title: "What a Support Rep Is Paid to Do", href: "/course-04-module-01", xp: 550 },
      { id: "course-02-module-02", code: "Module 02", title: "The Ticket Queue", href: "/course-02-module-02", xp: 600 },
      { id: "course-02-module-03", code: "Module 03", title: "The Angry Customer", href: "/course-02-module-03", xp: 600 },
      { id: "course-02-module-04", code: "Module 04", title: "Choosing and Using Support Channels", href: "/course-02-module-04", xp: 600 },
      { id: "course-02-module-05", code: "Module 05", title: "Refunds, Returns and Policy Decisions", href: "/course-02-module-05", xp: 600 },
      { id: "course-02-module-06", code: "Module 06", title: "The Knowledge Base", href: "/course-02-module-06", xp: 600 },
      { id: "course-02-module-07", code: "Module 07", title: "Working with AI Support Tools", href: "/course-02-module-07", xp: 600 },
      { id: "course-02-module-08", code: "Module 08", title: "Support Metrics and Honest Reporting", href: "/course-02-module-08", xp: 600 },
      { id: "course-02-module-09", code: "Module 09", title: "Running Your Own Business", href: "/course-02-module-09", xp: 600 },
      { id: "course-02-module-10", code: "Module 10", title: "Finding Your First Three Clients", href: "/course-02-module-10", xp: 600 },
      { id: "course-02-capstone", code: "Capstone", title: "The Backlog", href: "/course-02-capstone", xp: 800 },
    ],
  },
  "course-03": {
    courseId: "course-03",
    codeLabel: "Course 03",
    trackEyebrow: "Course 03 · Data Analytics Track",
    courseTitle: "How to Be a Top-Notch Data Analyst",
    badgeLabel: "Free Course",
    portalHref: "/courses",
    capstoneHref: "/course-03-capstone",
    themeLabel: "Savanna Crimson",
    references: [
      {
        title: "Designing Resilient Systems — March Webinar Edition",
        source: "The Data Diaries With Dee · YouTube",
        url: "https://www.youtube.com/watch?v=XnAmpBkjkg8",
        note: "Companion session on building dependable analytical systems and separating observation from diagnosis.",
      },
      {
        title: "What Are the 4 Types of Data Analytics?",
        source: "IBM Think · Analytics Foundations",
        url: "https://www.ibm.com/think/topics/data-analytics",
        note: "Descriptive, diagnostic, predictive, and prescriptive analytics mapped to real stakeholder questions.",
      },
    ],
    modules: [
      { id: "course-03-module-01", code: "Module 01", title: "What the Job Actually Is", href: "/course-03-module-01", xp: 550 },
      { id: "course-03-module-02", code: "Module 02", title: "Excel That Holds Up Under Pressure", href: "/course-03-module-02", xp: 600 },
      { id: "course-03-module-03", code: "Module 03", title: "SQL for Answering Questions", href: "/course-03-module-03", xp: 700 },
      { id: "course-03-module-04", code: "Module 04", title: "Cleaning Data, and Knowing When to Trust It", href: "/course-03-module-04", xp: 600 },
      { id: "course-03-module-05", code: "Module 05", title: "The Statistics You Actually Use", href: "/course-03-module-05", xp: 600 },
      { id: "course-03-module-06", code: "Module 06", title: "Power BI: From Dataset to Decision Surface", href: "/course-03-module-06", xp: 700 },
      { id: "course-03-module-07", code: "Module 07", title: "Python Where It Beats the Alternatives", href: "/course-03-module-07", xp: 700 },
      { id: "course-03-module-08", code: "Module 08", title: "Working with AI Without Losing the Plot", href: "/course-03-module-08", xp: 600 },
      { id: "course-03-module-09", code: "Module 09", title: "Communicating the Answer", href: "/course-03-module-09", xp: 600 },
      { id: "course-03-module-10", code: "Module 10", title: "The Analyst's Operating System", href: "/course-03-module-10", xp: 550 },
      { id: "course-03-capstone", code: "Capstone", title: "Six Days Before The Board Meeting", href: "/course-03-capstone", xp: 800 },
    ],
  },
  "course-04": {
    courseId: "course-04",
    codeLabel: "Course 04",
    trackEyebrow: "Course 04 · Customer Support Foundations",
    courseTitle: "The Ticket That Doesn't Come Back (Core)",
    badgeLabel: "Free Course",
    portalHref: "/courses",
    capstoneHref: "/course-04-capstone",
    themeLabel: "Forest Teal",
    references: [
      {
        title: "Customer Support Foundations · Course 04 Overview",
        source: "The Data Diaries With Dee",
        url: "/course-04",
        note: "Core customer retention principles, ticket ownership, and capstone backlog review.",
      },
      {
        title: "Customer Support Metrics That Matter",
        source: "Support Foundations Reference",
        url: "https://www.helpscout.com/blog/customer-service-metrics/",
        note: "How to balance speed (FRT) with durability (reopen rate and customer retention).",
      },
    ],
    modules: [
      { id: "course-04-module-01", code: "Module 01", title: "Nobody hires a rep to close tickets. They hire one to keep customers.", href: "/course-04-module-01", xp: 550 },
      { id: "course-04-capstone", code: "Capstone", title: "The Backlog", href: "/course-04-capstone", xp: 800 },
    ],
  },
  "course-cyber": {
    courseId: "course-cyber",
    codeLabel: "Cyber Track",
    trackEyebrow: "Cyber Security · Foundations Track",
    courseTitle: "Cyber Security Fundamentals",
    badgeLabel: "Free Course",
    portalHref: "/courses",
    capstoneHref: "/course-cyber-capstone",
    themeLabel: "Electric Violet",
    references: [
      {
        title: "Cyber Security Fundamentals · Track Overview",
        source: "The Data Diaries With Dee",
        url: "/course-cyber",
        note: "What each of the eight modules covers, with every lesson and drill.",
      },
      {
        title: "NIST Cybersecurity Framework (CSF) 2.0",
        source: "NIST · Security Standards",
        url: "https://www.nist.gov/cyberframework",
        note: "Foundational governance, identify, protect, detect, respond, and recover functions for modern teams.",
      },
      {
        title: "Report a cyber incident in Ghana",
        source: "Cyber Security Authority",
        url: "https://www.csa.gov.gh/report.php",
        note: "The official report form and contacts. You can also call or text 292.",
      },
      {
        title: "Guidelines on the Data Protection Act, 2012 (Act 843)",
        source: "Data Protection Commission, Ghana",
        url: "https://dataprotection.org.gh/compliance/",
        note: "What organisations that hold personal data are asked to do.",
      },
    ],
    modules: [
      { id: "course-cyber-module-01", code: "Module 01", title: "Why attackers want what you have", href: "/course-cyber-module-01", xp: 550 },
      { id: "course-cyber-module-02", code: "Module 02", title: "Passwords, passkeys and two-step login", href: "/course-cyber-module-02", xp: 600 },
      { id: "course-cyber-module-03", code: "Module 03", title: "Phishing and social engineering", href: "/course-cyber-module-03", xp: 600 },
      { id: "course-cyber-module-04", code: "Module 04", title: "Phones, laptops and Wi-Fi", href: "/course-cyber-module-04", xp: 600 },
      { id: "course-cyber-module-05", code: "Module 05", title: "Mobile money, banking and online fraud", href: "/course-cyber-module-05", xp: 600 },
      { id: "course-cyber-module-06", code: "Module 06", title: "Protecting data and privacy", href: "/course-cyber-module-06", xp: 600 },
      { id: "course-cyber-module-07", code: "Module 07", title: "When something goes wrong", href: "/course-cyber-module-07", xp: 600 },
      { id: "course-cyber-module-08", code: "Module 08", title: "Securing a small business", href: "/course-cyber-module-08", xp: 600 },
      { id: "course-cyber-capstone", code: "Capstone", title: "Security check-up for a small business", href: "/course-cyber-capstone", xp: 800 },
    ],
  },
  "course-writing": {
    courseId: "course-writing",
    codeLabel: "Writing Track",
    trackEyebrow: "Technical Writing · Short Course",
    courseTitle: "Technical Writing for Data Learners",
    badgeLabel: "Free Course",
    portalHref: "/courses",
    capstoneHref: "/course-writing-capstone",
    themeLabel: "Slate",
    references: [
      {
        title: "Technical Writing for Data Learners · Course Overview",
        source: "The Data Diaries With Dee",
        url: "/course-writing",
        note: "What the five lessons, the practice task and the capstone cover.",
      },
      {
        title: "Technical Writing courses",
        source: "Google for Developers",
        url: "https://developers.google.com/tech-writing",
        note: "Free courses with exercises, for when you want more practice.",
      },
      {
        title: "Plain language guide",
        source: "Digital.gov",
        url: "https://digital.gov/guides/plain-language",
        note: "Advice on writing for your reader, from the United States government.",
      },
      {
        title: "Markdown basic syntax",
        source: "Markdown Guide",
        url: "https://www.markdownguide.org/basic-syntax/",
        note: "Every basic Markdown mark, with an example of each.",
      },
    ],
    modules: [
      { id: "course-writing-module-01", code: "Module 01", title: "Technical writing for data learners", href: "/course-writing-module-01", xp: 550 },
      { id: "course-writing-capstone", code: "Capstone", title: "Your first tutorial or data summary", href: "/course-writing-capstone", xp: 800 },
    ],
  },
  "course-health": {
    courseId: "course-health",
    codeLabel: "Health Track",
    trackEyebrow: "AI in Health · Beginner Track",
    courseTitle: "AI in Health",
    badgeLabel: "Free Course",
    portalHref: "/courses",
    capstoneHref: "/course-health-capstone",
    themeLabel: "Emberlern",
    references: [
      {
        title: "AI in Health · Course Overview",
        source: "The Data Diaries With Dee",
        url: "/course-health",
        note: "What each of the five modules covers, with every lesson and task.",
      },
      {
        title: "Ethics and governance of artificial intelligence for health",
        source: "World Health Organization",
        url: "https://www.who.int/publications/i/item/9789240029200",
        note: "The 2021 guidance with the six principles from Lesson 5.2.",
      },
      {
        title: "Guidance on large multi-modal models",
        source: "World Health Organization",
        url: "https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models",
        note: "The risks of chat tools and other generative AI in health.",
      },
      {
        title: "Data Protection Commission",
        source: "Data Protection Commission, Ghana",
        url: "https://dpc.gov.gh/",
        note: "The body that supervises the Data Protection Act, 2012 (Act 843).",
      },
    ],
    modules: [
      { id: "course-health-module-01", code: "Module 01", title: "AI basics and sensible uses", href: "/course-health-module-01", xp: 550 },
      { id: "course-health-module-02", code: "Module 02", title: "Health data and privacy", href: "/course-health-module-02", xp: 600 },
      { id: "course-health-module-03", code: "Module 03", title: "Reading AI outputs critically", href: "/course-health-module-03", xp: 600 },
      { id: "course-health-module-04", code: "Module 04", title: "Fairness and local relevance", href: "/course-health-module-04", xp: 600 },
      { id: "course-health-module-05", code: "Module 05", title: "Law, governance and accountability", href: "/course-health-module-05", xp: 600 },
      { id: "course-health-capstone", code: "Capstone", title: "A safer AI use plan", href: "/course-health-capstone", xp: 800 },
    ],
  },
  "course-ai": {
    courseId: "course-ai",
    codeLabel: "AI Operations Track",
    trackEyebrow: "AI for Business Operations · Practical Track",
    courseTitle: "AI for Business Operations",
    badgeLabel: "Free Course",
    portalHref: "/courses",
    capstoneHref: "/course-ai-capstone",
    themeLabel: "Emberlern",
    references: [
      {
        title: "AI for Business Operations · Course Overview",
        source: "The Data Diaries With Dee",
        url: "/course-ai",
        note: "What each of the eight modules covers, with every lesson and task.",
      },
      {
        title: "The Root Causes of Failure for Artificial Intelligence Projects",
        source: "RAND Corporation",
        url: "https://www.rand.org/pubs/research_reports/RRA2680-1.html",
        note: "The 2024 study behind Lesson 1.1.",
      },
      {
        title: "AI Risk Management Framework",
        source: "NIST · Standards",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        note: "A voluntary framework for managing the risks of AI.",
      },
      {
        title: "Data Protection Commission",
        source: "Data Protection Commission, Ghana",
        url: "https://dpc.gov.gh/",
        note: "The body that supervises the Data Protection Act, 2012 (Act 843).",
      },
    ],
    modules: [
      { id: "course-ai-module-01", code: "Module 01", title: "Pick the right process", href: "/course-ai-module-01", xp: 550 },
      { id: "course-ai-module-02", code: "Module 02", title: "Map how the work really happens", href: "/course-ai-module-02", xp: 600 },
      { id: "course-ai-module-03", code: "Module 03", title: "Take a baseline", href: "/course-ai-module-03", xp: 600 },
      { id: "course-ai-module-04", code: "Module 04", title: "What AI can and cannot do", href: "/course-ai-module-04", xp: 600 },
      { id: "course-ai-module-05", code: "Module 05", title: "Put the human where the risk is", href: "/course-ai-module-05", xp: 600 },
      { id: "course-ai-module-06", code: "Module 06", title: "Data, privacy and rules", href: "/course-ai-module-06", xp: 600 },
      { id: "course-ai-module-07", code: "Module 07", title: "Run a small pilot", href: "/course-ai-module-07", xp: 600 },
      { id: "course-ai-module-08", code: "Module 08", title: "Prove the saving and keep it", href: "/course-ai-module-08", xp: 600 },
      { id: "course-ai-capstone", code: "Capstone", title: "One process, start to finish", href: "/course-ai-capstone", xp: 800 },
    ],
  },
};

// Backwards-compatible exports for Course 03 Module 01 runtime
export const COURSE_03_STORAGE_KEY = "ddd_lms_course_v2:course-03";
export const COURSE_03_TRACK = COURSES_CATALOG["course-03"];
export const COURSE_03_SEQUENCE = COURSES_CATALOG["course-03"].modules;

export function detectCourseIdFromModuleId(moduleId) {
  if (moduleId === SHARED_MODULE_ID) return "course-02";
  const m = String(moduleId || "").match(/^(course-(?:01|02|03|04|cyber|writing|health|ai))/);
  return m ? m[1] : "course-03";
}

export function getCourseConfig(courseId = "course-03") {
  return COURSES_CATALOG[courseId] || COURSES_CATALOG["course-03"];
}

export function applyCourseTheme(courseId = "course-03") {
  if (typeof document === "undefined" || !document.body) return;
  const resolved = COURSES_CATALOG[courseId] ? courseId : "course-03";
  document.body.classList.add("savanna-lms");
  document.body.setAttribute("data-course", resolved);
}

/* Every course opens with a Welcome module at /<courseId>-welcome (words in lms/content/welcome.js).
   It comes before Module 01 but is not one of the course's modules, so it never changes the module
   count, the points or the certificate. */
export const welcomeIdOf = (courseId) => `${courseId}-welcome`;
export const isWelcomeModule = (moduleId) => /-welcome$/.test(String(moduleId || ""));

export function getWelcomeMeta(courseId = "course-03") {
  const id = welcomeIdOf(courseId);
  return { id, code: "Welcome", title: "Start Here", href: `/${id}`, xp: 0, isWelcome: true };
}

const getSequence = (courseId) => [getWelcomeMeta(courseId), ...getCourseConfig(courseId).modules];

/* Module 01 of Course 02 sits at an old Course 04 address. It belongs to Course 02, so learners see one
   course of ten modules. Course 04's own pages forward to Course 02 (vercel.json). */
const SHARED_WITH = { "course-02": "course-04", "course-04": "course-02" };
const SHARED_MODULE_ID = "course-04-module-01";

function readTwinStore(courseId) {
  const twin = SHARED_WITH[courseId];
  if (!twin) return null;
  try {
    return JSON.parse(window.localStorage.getItem(getStorageKey(twin)));
  } catch {
    return null; // nothing saved yet
  }
}

function readSharedCompletions(courseId) {
  const twin = SHARED_WITH[courseId];
  const raw = readTwinStore(courseId);
  const done = Array.isArray(raw?.completedModules) ? raw.completedModules : [];
  return [
    ...(done.includes(welcomeIdOf(twin)) ? [welcomeIdOf(courseId)] : []),
    ...(done.includes(SHARED_MODULE_ID) ? [SHARED_MODULE_ID] : []),
  ];
}

/* THE SWITCH FOR ALL LOCKS. true = learners open modules in order, must pass the Knowledge Checks,
   and need a free account after module 3. false = every module and lesson is open to everyone.
   auth.js reads the same switch, because this file always runs first. */
export const LOCKS_ON = false;
if (typeof window !== "undefined") window.DD_LOCKS_OFF = !LOCKS_ON;

/* The demo pass (auth.js) opens every module and keeps its own progress, apart from real progress. */
export function isDemo() {
  try {
    return !!JSON.parse(window.localStorage.getItem("ddd_demo_pass"))?.name;
  } catch {
    return false;
  }
}

export function getStorageKey(courseId = "course-03") {
  return `ddd_lms_course_v2:${isDemo() ? "demo:" : ""}${courseId}`;
}

export function getModuleIndex(moduleId, courseId = detectCourseIdFromModuleId(moduleId)) {
  return getSequence(courseId).findIndex((m) => m.id === moduleId);
}

export function getModuleMeta(moduleId, courseId = detectCourseIdFromModuleId(moduleId)) {
  return getSequence(courseId).find((m) => m.id === moduleId) || getCourseConfig(courseId).modules[0];
}

export function getAdjacentModules(moduleId, courseId = detectCourseIdFromModuleId(moduleId)) {
  const seq = getSequence(courseId);
  const idx = seq.findIndex((m) => m.id === moduleId);
  return {
    index: idx,
    prevModule: idx > 0 ? seq[idx - 1] : null,
    nextModule: idx >= 0 && idx < seq.length - 1 ? seq[idx + 1] : null,
  };
}

function defaultStore(courseId = "course-03") {
  return {
    unlockedModules: [],
    completedModules: readSharedCompletions(courseId),
    completedLessonsByModule: {},
    notesByLessonId: {},
    lastVisitedByModule: {},
    submissionsByModule: {},
    quizResults: {},
    updatedAt: new Date().toISOString(),
  };
}

/* Lessons, notes and quiz results saved for Module 01 while it still belonged to Course 04. */
function addOldSharedLessons(store, courseId) {
  const old = courseId === "course-02" ? readTwinStore(courseId) : null;
  if (!old) return store;
  const lessons = old.completedLessonsByModule?.[SHARED_MODULE_ID];
  if (Array.isArray(lessons) && !store.completedLessonsByModule[SHARED_MODULE_ID]) store.completedLessonsByModule[SHARED_MODULE_ID] = lessons;
  store.notesByLessonId = { ...old.notesByLessonId, ...store.notesByLessonId };
  store.quizResults = { ...old.quizResults, ...store.quizResults };
  return store;
}

export function loadCourseStore(courseId = "course-03") {
  return addOldSharedLessons(readCourseStore(courseId), courseId);
}

function readCourseStore(courseId) {
  const key = getStorageKey(courseId);
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      const unlocked = Array.isArray(parsed.unlockedModules) ? parsed.unlockedModules : [];
      return {
        unlockedModules: [...new Set(unlocked)],
        completedModules: [
          ...new Set([...(Array.isArray(parsed.completedModules) ? parsed.completedModules : []), ...readSharedCompletions(courseId)]),
        ],
        completedLessonsByModule:
          parsed.completedLessonsByModule && typeof parsed.completedLessonsByModule === "object"
            ? parsed.completedLessonsByModule
            : {},
        notesByLessonId:
          parsed.notesByLessonId && typeof parsed.notesByLessonId === "object" ? parsed.notesByLessonId : {},
        lastVisitedByModule:
          parsed.lastVisitedByModule && typeof parsed.lastVisitedByModule === "object"
            ? parsed.lastVisitedByModule
            : {},
        submissionsByModule:
          parsed.submissionsByModule && typeof parsed.submissionsByModule === "object"
            ? parsed.submissionsByModule
            : {},
        taskChecksByLessonId:
          parsed.taskChecksByLessonId && typeof parsed.taskChecksByLessonId === "object"
            ? parsed.taskChecksByLessonId
            : {},
        quizResults: parsed.quizResults && typeof parsed.quizResults === "object" ? parsed.quizResults : {},
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
    }

    if (courseId === "course-03" && !isDemo()) {
      const legacyRaw = window.localStorage.getItem(LEGACY_M1_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        const store = defaultStore(courseId);
        if (Array.isArray(legacy.completedLessonIds)) {
          store.completedLessonsByModule["course-03-module-01"] = legacy.completedLessonIds;
        }
        if (legacy.notesByLessonId && typeof legacy.notesByLessonId === "object") {
          store.notesByLessonId = legacy.notesByLessonId;
        }
        if (typeof legacy.lastVisitedAnchor === "string") {
          store.lastVisitedByModule["course-03-module-01"] = legacy.lastVisitedAnchor;
        }
        saveCourseStore(store, courseId);
        return store;
      }
    }
  } catch {
    // fallback to default store
  }
  return defaultStore(courseId);
}

export function saveCourseStore(store, courseId = "course-03") {
  try {
    window.localStorage.setItem(
      getStorageKey(courseId),
      JSON.stringify({
        ...store,
        updatedAt: new Date().toISOString(),
      }),
    );
  } catch {
    // ignore storage errors
  }
}

export function isModuleUnlocked(store, moduleId, courseId = detectCourseIdFromModuleId(moduleId)) {
  if (!LOCKS_ON || isDemo()) return true;
  if (isWelcomeModule(moduleId)) return true;
  if (store.unlockedModules.includes(moduleId)) return true;
  // Anyone who started the course before the Welcome module existed keeps their place.
  // For the shared Module 01, starting either course counts.
  if (getCourseConfig(courseId).modules[0]?.id === moduleId && (hasStartedCourse(store) || hasStartedCourse(readTwinStore(courseId)))) return true;
  const { prevModule } = getAdjacentModules(moduleId, courseId);
  return !!(prevModule && store.completedModules.includes(prevModule.id));
}

/* True once any lesson or module after the Welcome has been done. */
export function hasStartedCourse(store) {
  return (
    (store?.completedModules || []).some((id) => !isWelcomeModule(id)) ||
    Object.entries(store?.completedLessonsByModule || {}).some(([id, ids]) => !isWelcomeModule(id) && ids?.length > 0)
  );
}

export function isModuleCompleted(store, moduleId) {
  return store.completedModules.includes(moduleId);
}

export function markModuleCompletedAndUnlockNext(
  store,
  moduleId,
  allLessonIdsInModule = [],
  courseId = detectCourseIdFromModuleId(moduleId),
) {
  if (!store.completedModules.includes(moduleId)) {
    store.completedModules.push(moduleId);
  }
  if (allLessonIdsInModule.length > 0) {
    const prev = Array.isArray(store.completedLessonsByModule[moduleId])
      ? store.completedLessonsByModule[moduleId]
      : [];
    store.completedLessonsByModule[moduleId] = [...new Set([...prev, ...allLessonIdsInModule])];
  }
  const { nextModule } = getAdjacentModules(moduleId, courseId);
  if (nextModule && !store.unlockedModules.includes(nextModule.id)) {
    store.unlockedModules.push(nextModule.id);
  }
  saveCourseStore(store, courseId);
  return { store, unlockedNext: nextModule };
}


/* auth.js may load after this file, so look for it now, then at each stage of page loading. */
export const getAccount = () =>
  new Promise((resolve) => {
    const start = (isLastTry) => {
      if (window.DD) window.DD.ready.then(resolve);
      else if (isLastTry) resolve(null);
    };
    document.addEventListener("DOMContentLoaded", () => start(false), { once: true });
    if (document.readyState !== "complete") window.addEventListener("load", () => start(true), { once: true });
    start(document.readyState === "complete");
  });

/* True when this browser holds a sign-in, before the accounts service has answered. */
export function mayBeSignedIn() {
  try {
    return Object.keys(window.localStorage).some((key) => /^sb-.+-auth-token$/.test(key));
  } catch {
    return false;
  }
}

/* The name a module has in the account's progress table, see auth.js. */
const accountUnitOf = (moduleId) => moduleId.match(/(module-\d+|capstone|welcome)$/)?.[1];

/* Adds the modules saved to the learner's account to this browser, so they open on every device.
   It only ever adds. `getStore` gives the page's store; `redraw` runs when something changed.
   Gives "failed" when the account did not answer. */
export async function addAccountProgress(courseId, getStore, redraw) {
  const account = await getAccount();
  if (!account?.client || !account.user) return;
  const result = await account.myProgress().then((r) => r, (error) => ({ error }));
  if (result.error) return "failed";
  const { COURSE_ALIASES: aliases = {} } = account.config;
  const nameOf = (course) => aliases[course] || course;
  const course = nameOf(courseId.replace("course-", ""));
  const units = new Set(result.data.filter((row) => nameOf(row.course) === course).map((row) => row.unit));
  const store = getStore();
  const added = getSequence(courseId)
    .map((mod) => mod.id)
    .filter((id) => units.has(accountUnitOf(id)) && !store.completedModules.includes(id));
  if (!added.length) return;
  store.completedModules.push(...added);
  saveCourseStore(store, courseId);
  redraw();
}

export function getCourseSummary(store, courseId = "course-03") {
  const cfg = getCourseConfig(courseId);
  const seq = cfg.modules;
  const totalModules = seq.length;
  const completedModulesCount = seq.filter((m) => store.completedModules.includes(m.id)).length;
  const coursePercent = totalModules ? Math.round((completedModulesCount / totalModules) * 100) : 0;
  const totalCourseXp = seq.reduce((sum, m) => sum + m.xp, 0);
  const earnedCourseXp = seq.reduce((sum, m) => {
    if (store.completedModules.includes(m.id)) return sum + m.xp;
    const doneLessons = Array.isArray(store.completedLessonsByModule[m.id])
      ? store.completedLessonsByModule[m.id].length
      : 0;
    return sum + Math.min(m.xp - 50, doneLessons * 100);
  }, 0);
  return {
    totalModules,
    completedModulesCount,
    coursePercent,
    totalCourseXp,
    earnedCourseXp,
  };
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildRailItems(courseId = "course-03") {
  const cfg = getCourseConfig(courseId);
  const firstHref = cfg.modules[0] ? `${cfg.modules[0].href}#drill` : "/courses";
  return [
    {
      id: "home",
      label: "Home",
      href: "/index.html",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>',
    },
    {
      id: "learning",
      label: "Access my learning",
      shortLabel: "Learning",
      href: "/account",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 8l10-5 10 5-10 5-10-5z"/><path d="M6 10.5V16c0 1.8 2.7 3 6 3s6-1.2 6-3v-5.5"/></svg>',
    },
    {
      id: "planning",
      label: "My Planning",
      shortLabel: "Planning",
      href: firstHref,
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    },
    {
      id: "projects",
      label: "Projects",
      href: cfg.capstoneHref || "/courses",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 7h6l2 2h10v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/></svg>',
    },
    {
      id: "courses",
      label: "My courses",
      shortLabel: "Courses",
      href: "/courses",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    },
    {
      id: "concepts",
      label: "Concepts",
      href: "#l1",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg>',
    },
    {
      id: "sandboxes",
      label: "Sandboxes",
      href: "/account",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    },
  ];
}

export function renderAppIconRail(activeId = "courses", courseId = "course-03") {
  const items = buildRailItems(courseId);
  return `
    <nav class="lms-app-rail" aria-label="Primary LMS navigation">
      ${items
        .map((item) => {
          const isActive = item.id === activeId;
          return `
            <a class="lms-rail-item" href="${item.href}" title="${escapeHtml(item.label)}" data-active="${isActive ? "true" : "false"}" ${isActive ? 'aria-current="page"' : ""}>
              ${item.icon}
              <span>${escapeHtml(item.shortLabel || item.label)}</span>
            </a>`;
        })
        .join("")}
    </nav>
  `;
}

export function renderMobileRailLinks(activeId = "courses", courseId = "course-03") {
  const items = buildRailItems(courseId);
  return `
    <div class="lms-mobile-rail-links" aria-label="Quick navigation">
      ${items
        .map((item) => {
          const isActive = item.id === activeId;
          return `<a class="lms-mobile-rail-link" href="${item.href}" data-active="${isActive ? "true" : "false"}">${escapeHtml(item.label)}</a>`;
        })
        .join("")}
    </div>
  `;
}

export function getAvatarInitials() {
  const email = window.DD && window.DD.user && window.DD.user.email;
  if (email && typeof email === "string") {
    return email.slice(0, 2).toUpperCase();
  }
  return "DD";
}

/* The top of every lesson: where you are and how long it takes, the title, then one short intro. */
export function renderLessonHeader({ place, title, intro = "", jumpLabel, targetId }) {
  return `
    <header class="lms-editorial-header">
      <div class="lms-lesson-place">
        <span>${place.filter(Boolean).map(escapeHtml).join(" · ")}</span>
        <a class="lms-lesson-jump" href="#${escapeHtml(targetId)}">${escapeHtml(jumpLabel)} <span aria-hidden="true">↓</span></a>
      </div>
      <h1 class="lms-editorial-h1">${escapeHtml(title)}</h1>
      ${intro ? `<p class="lms-lesson-intro">${escapeHtml(intro)}</p>` : ""}
    </header>
  `;
}

export function renderReminderCard(leadLabel, highlightedBody) {
  const formatted = escapeHtml(highlightedBody)
    .replace(/\[\[([^\]]+)\]\]/g, '<mark>$1</mark>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return `
    <div class="lms-reminder-wrap">
      <aside class="lms-reminder-card" role="note" aria-label="${escapeHtml(leadLabel)}">
        <p><strong class="lms-reminder-lead">${escapeHtml(leadLabel)} </strong>${formatted}</p>
      </aside>
    </div>
  `;
}

export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function makeModuleVideo({
  videoId,
  title,
  channelTitle,
  eyebrow,
  watchQuestions,
  durationLabel = "Module Companion Video",
}) {
  return {
    provider: "youtube",
    videoId,
    eyebrow,
    title,
    channelTitle,
    durationLabel,
    watchQuestionsLead: "Before you press play, keep these three watch questions in mind:",
    watchQuestions,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
    fallbackUrl: `https://www.youtube.com/watch?v=${videoId}`,
    fallbackLabel: "Watch on YouTube (low-bandwidth fallback) ↗",
    guidingQuestions: watchQuestions,
    caption: `Video: ${title} by ${channelTitle}. Having trouble loading the embedded player?`,
  };
}

export const COURSE_VIDEO_CONFIG = {
  "course-01": {
    defaultVideo: makeModuleVideo({
      videoId: "LA3uRIdasGE",
      eyebrow: "Guided Video · Executive Operations",
      title: "Executive Assistant Training: 5 Things You Need to Do at a New EA Job",
      channelTitle: "Mandy Emery",
      watchQuestions: [
        "What systems prevent recurring fires and inbox chaos before they reach the executive?",
        "How does separating routine triage from high-judgment decisions protect client trust?",
        "Which single habit from this session can you apply immediately to this module's workflow?",
      ],
    }),
    byModule: {
      "course-01-module-01": makeModuleVideo({
        videoId: "LA3uRIdasGE",
        eyebrow: "Guided Video · Module 01 · Executive Operations",
        title: "Executive Assistant Training: 5 Things You Need to Do at a New EA Job",
        channelTitle: "Mandy Emery",
        watchQuestions: [
          "What makes an executive feel immediate relief in the first two weeks of working with an assistant?",
          "Which proactive habits separate a strategic partner from a reactive task-taker?",
          "What is one expectation you would clarify on day one with a new client?",
        ],
      }),
      "course-01-module-02": makeModuleVideo({
        videoId: "U8LKXbUxf-M",
        eyebrow: "Guided Video · Module 02 · Inbox Triage",
        title: "Achieve INBOX ZERO on Outlook (in 10 Minutes)",
        channelTitle: "Jeff Su",
        watchQuestions: [
          "How does sorting emails into clear action buckets keep urgent messages from getting buried?",
          "Which messages should be handled, delegated, or archived without interrupting the executive?",
          "How would you adapt this triage workflow to a client receiving 150+ emails a day?",
        ],
      }),
      "course-01-module-03": makeModuleVideo({
        videoId: "_6yrybeVljk",
        eyebrow: "Guided Video · Module 03 · Calendar Management",
        title: "Calendar Management Secrets Every Executive Assistant Needs to Know",
        channelTitle: "Mandy Emery",
        watchQuestions: [
          "How do buffer blocks and focus windows protect an executive's energy across a busy week?",
          "What details should be confirmed before sending a calendar invite across time zones?",
          "Where do double-bookings and scheduling friction usually creep into a shared diary?",
        ],
      }),
      "course-01-module-04": makeModuleVideo({
        videoId: "T6Mfl1OywM8",
        eyebrow: "Guided Video · Module 04 · The Second Brain",
        title: "Organize Your ENTIRE Digital Life in Seconds (The PARA Method)",
        channelTitle: "Tiago Forte",
        watchQuestions: [
          "Why does organizing by active Projects and Areas beat organizing by broad topic folders?",
          "What client preferences, SOPs, and recurring contacts belong in a searchable second brain?",
          "How can you structure notes so any answer is retrievable in under 30 seconds?",
        ],
      }),
      "course-01-module-05": makeModuleVideo({
        videoId: "cST_Q5VpLRw",
        eyebrow: "Guided Video · Module 05 · Meetings & Follow-Through",
        title: "How to Write Meeting Minutes Like a Pro",
        channelTitle: "Emelie Lindström - Productivity & Work Skills",
        watchQuestions: [
          "What separates decision-and-action minutes from a wall-of-text transcript nobody reads?",
          "Why must every action item carry a single owner and a concrete due date?",
          "How quickly should a post-meeting recap land so momentum does not fade?",
        ],
      }),
      "course-01-module-06": makeModuleVideo({
        videoId: "SE-wnHBtP1s",
        eyebrow: "Guided Video · Module 06 · Research & Briefings",
        title: "How to Write an Executive Summary (Step by Step)",
        channelTitle: "HubSpot Marketing",
        watchQuestions: [
          "Why should the headline recommendation appear at the top of a brief instead of the bottom?",
          "How do you verify sources and flag assumptions before handing research to a decision-maker?",
          "What can you cut from a five-page draft to make a one-page executive brief stronger?",
        ],
      }),
      "course-01-module-07": makeModuleVideo({
        videoId: "3l1PdJlazio",
        eyebrow: "Guided Video · Module 07 · AI Workflows",
        title: "Using ChatGPT as an Executive Assistant for Research & Travel Itineraries",
        channelTitle: "Boldly Premium Executive Assistants",
        watchQuestions: [
          "Which parts of research and itinerary drafting are safe to delegate to AI as a first pass?",
          "What factual details must a human assistant always double-check before sending to a client?",
          "How do you write prompts that match your executive's tone and constraints?",
        ],
      }),
      "course-01-module-08": makeModuleVideo({
        videoId: "QtQQx8a5ptw",
        eyebrow: "Guided Video · Module 08 · Communication & Discretion",
        title: "Clearer Executive Phrases That Sound Confident and Decisive",
        channelTitle: "AURIX",
        watchQuestions: [
          "How does concise, direct phrasing build credibility when writing on an executive's behalf?",
          "Where do hedging phrases create ambiguity or extra back-and-forth emails?",
          "How do you protect confidentiality while still keeping stakeholders informed?",
        ],
      }),
      "course-01-module-09": makeModuleVideo({
        videoId: "oAw312XkaTE",
        eyebrow: "Guided Video · Module 09 · Freelance Operations",
        title: "Freelancers: Price It, Propose It, Launch It in 90 Days",
        channelTitle: "DenaliNation",
        watchQuestions: [
          "Why does clear scope and retainer packaging beat ad-hoc hourly billing?",
          "What onboarding checklist prevents scope creep before week one begins?",
          "Which operational boundary protects both your calendar and your client's results?",
        ],
      }),
      "course-01-module-10": makeModuleVideo({
        videoId: "S0xn_hYeOxE",
        eyebrow: "Guided Video · Module 10 · Client Acquisition",
        title: "4 Secrets to Getting Your First Virtual Assistant Clients",
        channelTitle: "Erin Booth | Your VA Coach",
        watchQuestions: [
          "How do you position specific operational outcomes instead of a generic list of admin tasks?",
          "What proof artifacts (sample briefs, inbox SOPs, calendar audits) win trust fast?",
          "Which outreach channel fits your first three target clients best?",
        ],
      }),
      "course-01-capstone": makeModuleVideo({
        videoId: "tLLyi50M5KM",
        eyebrow: "Guided Video · Capstone · High-Pressure Triage",
        title: "Beginner's Guide to the Eisenhower Matrix",
        channelTitle: "Todoist",
        watchQuestions: [
          "How do you separate truly urgent-and-important crises from loud distractions during an unreasonable week?",
          "Which tasks should be rescheduled, delegated, or pushed back with a crisp status update?",
          "How will you document your trade-offs clearly in your Capstone submission?",
        ],
      }),
    },
    byLesson: {},
  },
  "course-02": {
    defaultVideo: makeModuleVideo({
      videoId: "oWtXMMQmPuk",
      eyebrow: "Guided Video · Customer Operations",
      title: "How to Prioritize & Triage Incident Tickets",
      channelTitle: "Technophilia",
      watchQuestions: [
        "How do resilient triage rules stop critical customer issues from sitting behind low-impact tickets?",
        "What signal shows a team is patching symptoms instead of fixing the root cause?",
        "How can you turn one insight from this session into a clearer ticket or policy response?",
      ],
    }),
    byModule: {
      "course-02-module-02": makeModuleVideo({
        videoId: "oWtXMMQmPuk",
        eyebrow: "Guided Video · Module 02 · The Ticket Queue",
        title: "How to Prioritize & Triage Incident Tickets",
        channelTitle: "Technophilia",
        watchQuestions: [
          "Why does impact-plus-urgency triage beat working a queue strictly first-in, first-out?",
          "Which tags and priority signals keep handoffs clean between tier-1 and tier-2 support?",
          "What single triage rule would speed up your own queue review?",
        ],
      }),
      "course-02-module-03": makeModuleVideo({
        videoId: "1e7OH-veEUY",
        eyebrow: "Guided Video · Module 03 · De-escalation",
        title: "57 Phrases to De-escalate Any Angry Customer",
        channelTitle: "Myra Golden",
        watchQuestions: [
          "Which acknowledgment phrases lower emotional temperature before you offer a fix?",
          "What common defensive phrases accidentally escalate a frustrated customer?",
          "How do you pivot from empathy into a concrete next step with a clear timeline?",
        ],
      }),
      "course-02-module-04": makeModuleVideo({
        videoId: "OzfKEo7QPtg",
        eyebrow: "Guided Video · Module 04 · Omnichannel Support",
        title: "Omnichannel Customer Service: What It Is and Why You Need It",
        channelTitle: "Text",
        watchQuestions: [
          "How does response tone and length change across live chat, email, phone, and social DMs?",
          "Why do customers hate repeating their context when switching between channels?",
          "What internal note makes cross-channel handoffs effortless?",
        ],
      }),
      "course-02-module-05": makeModuleVideo({
        videoId: "yVGkxd-tmAE",
        eyebrow: "Guided Video · Module 05 · Refund & Policy Boundaries",
        title: "8 Ways to Say No to Customers With Examples",
        channelTitle: "Provide Support Live Chat",
        watchQuestions: [
          "How do you deliver a firm policy 'no' without sounding robotic or hiding behind 'company policy'?",
          "What alternative option or goodwill gesture preserves the relationship after a declined refund?",
          "Where should you state the boundary clearly so expectations stay realistic?",
        ],
      }),
      "course-02-module-06": makeModuleVideo({
        videoId: "JBH8g-Xexxs",
        eyebrow: "Guided Video · Module 06 · Knowledge Base",
        title: "What's the Best Way to Build a Knowledge Base for Customer Support",
        channelTitle: "Etech",
        watchQuestions: [
          "Which repeat ticket themes deserve a self-serve help article first?",
          "How do clear headings, step numbers, and screenshots cut ticket deflection time?",
          "What review cadence keeps knowledge base articles from going stale?",
        ],
      }),
      "course-02-module-07": makeModuleVideo({
        videoId: "_3-ZOKKo7II",
        eyebrow: "Guided Video · Module 07 · AI in Support",
        title: "Putting AI to Work for Customer Service",
        channelTitle: "IBM Technology",
        watchQuestions: [
          "Where does AI accelerate summarization and draft replies without hurting customer trust?",
          "Which sensitive or high-stakes tickets must always stay human-led?",
          "How do you QA an AI-drafted reply before clicking send?",
        ],
      }),
      "course-02-module-08": makeModuleVideo({
        videoId: "8oMGkZPbTxg",
        eyebrow: "Guided Video · Module 08 · Support Metrics",
        title: "First Response Time | Beginner's Guide to KPIs & Metrics",
        channelTitle: "Gorgias",
        watchQuestions: [
          "Why can chasing a fast First Response Time alone mask a rising reopen rate?",
          "How do CSAT, resolution time, and repeat-contact rate balance each other out?",
          "Which metric would you inspect first if ticket volume suddenly spikes?",
        ],
      }),
      "course-02-module-09": makeModuleVideo({
        videoId: "sxcMbK3TxGk",
        eyebrow: "Guided Video · Module 09 · Remote Support Operations",
        title: "How to Get Started in Remote Customer Support",
        channelTitle: "The Klaudster",
        watchQuestions: [
          "What daily habits and shift handoff notes make a remote support specialist dependable?",
          "How do you document repeatable wins so clients see your operational value?",
          "Which tool stack skills matter most when working independently across time zones?",
        ],
      }),
      "course-02-module-10": makeModuleVideo({
        videoId: "rT8T8_G-iZs",
        eyebrow: "Guided Video · Module 10 · Landing Support Roles",
        title: "Tips to Get Remote Customer Service Roles From Home",
        channelTitle: "PaidFromSurveys",
        watchQuestions: [
          "How do sample ticket replies and a mini knowledge base set your application apart?",
          "What operational questions should you ask a hiring manager about their ticket queue?",
          "How can you showcase de-escalation and metric ownership in a short portfolio?",
        ],
      }),
      "course-02-capstone": makeModuleVideo({
        videoId: "R9VrOlWkJT8",
        eyebrow: "Guided Video · Capstone · Root-Cause Backlog Ops",
        title: "5 Whys vs. Fishbone Diagram: Complete Incident Investigation Method",
        channelTitle: "EHS Vault",
        watchQuestions: [
          "How does grouping backlog tickets by root cause prevent the same surge next month?",
          "When is a 5-Whys drill enough, and when do you need a broader fishbone breakdown?",
          "What single upstream fix would eliminate the largest share of your Capstone backlog?",
        ],
      }),
    },
    byLesson: {},
  },
  "course-03": {
    defaultVideo: makeModuleVideo({
      videoId: "ywZXpfdqg1o",
      eyebrow: "Guided Video · Data Analytics",
      title: "What Does a Data Analyst Actually Do?",
      channelTitle: "Alex The Analyst",
      watchQuestions: [
        "How does the day-to-day reality of an analyst differ from just building charts?",
        "Where does framing the business question sit before touching Excel, SQL, or BI tools?",
        "Which habit from this session maps directly onto Sahara Mart's weekly reporting?",
      ],
    }),
    byModule: {
      "course-03-module-01": makeModuleVideo({
        videoId: "ywZXpfdqg1o",
        eyebrow: "Guided Video · Module 01 · The Analyst's Role",
        title: "What Does a Data Analyst Actually Do?",
        channelTitle: "Alex The Analyst",
        watchQuestions: [
          "How does the day-to-day reality of an analyst differ from just writing queries?",
          "Why is clarifying the business decision the highest-leverage step before opening a tool?",
          "Which skill gap surprised you most between learning tools and solving business problems?",
        ],
      }),
      "course-03-module-02": makeModuleVideo({
        videoId: "dvbLrwD2SpA",
        eyebrow: "Guided Video · Module 02 · Excel Under Pressure",
        title: "Pivot Table Excel | Step-by-Step Tutorial",
        channelTitle: "Kevin Stratvert",
        watchQuestions: [
          "Why do structured Excel Tables and Pivot Tables survive column changes better than fragile manual ranges?",
          "How can you spot a broken sum or hidden filter before sending a workbook to operations?",
          "Which Pivot Table slice would answer Chidi's branch comparison fastest?",
        ],
      }),
      "course-03-module-03": makeModuleVideo({
        videoId: "lXQzD09BOH0",
        eyebrow: "Guided Video · Module 03 · SQL for Answering Questions",
        title: "Joins in MySQL | Intermediate MySQL",
        channelTitle: "Alex The Analyst",
        watchQuestions: [
          "How can an accidental INNER JOIN or fan-out join silently inflate or drop revenue totals?",
          "When should you reach for a LEFT JOIN to catch missing branch or product records?",
          "What row-count sanity check should you run before and after every join?",
        ],
      }),
      "course-03-module-04": makeModuleVideo({
        videoId: "_jmiEGZ6PIY",
        eyebrow: "Guided Video · Module 04 · Cleaning & Trusting Data",
        title: "Cleaning Data in Excel | Practical Walkthrough",
        channelTitle: "Alex The Analyst",
        watchQuestions: [
          "Which silent data quality issues (duplicates, whitespace, inconsistent dates) skew totals most?",
          "Why should you always preserve a raw, untouched copy of the source dataset before cleaning?",
          "How do you document cleaning assumptions so finance can audit your numbers?",
        ],
      }),
      "course-03-module-05": makeModuleVideo({
        videoId: "K9teElePNkk",
        eyebrow: "Guided Video · Module 05 · Practical Statistics",
        title: "Statistics — A Full Lecture to Learn Data Science",
        channelTitle: "numiqo",
        watchQuestions: [
          "When does a median tell a more honest business story than a mean?",
          "How do variance, outliers, and sample size guard against overreacting to normal weekly noise?",
          "Where in Sahara Mart's branch numbers could an average hide a real problem?",
        ],
      }),
      "course-03-module-06": makeModuleVideo({
        videoId: "VaOhNqNtGGE",
        eyebrow: "Guided Video · Module 06 · Power BI Decision Surfaces",
        title: "Power BI Tutorial for Beginners",
        channelTitle: "Kevin Stratvert",
        watchQuestions: [
          "How do clean data models and relationships keep Power BI visuals accurate when sliced?",
          "What distinguishes an executive decision surface from a cluttered wall of charts?",
          "Which three KPIs deserve top-left placement on a branch operations dashboard?",
        ],
      }),
      "course-03-module-07": makeModuleVideo({
        videoId: "2uvysYbKdjM",
        eyebrow: "Guided Video · Module 07 · Python & Pandas",
        title: "Complete Python Pandas Data Science Tutorial",
        channelTitle: "Keith Galli",
        watchQuestions: [
          "When does a repeatable Python/Pandas script clearly beat manual spreadsheet work?",
          "How do vectorized transformations and groupby summaries keep analysis reproducible?",
          "Which recurring Sahara Mart reporting task would benefit most from a clean script?",
        ],
      }),
      "course-03-module-08": makeModuleVideo({
        videoId: "FKLr3ft8ea0",
        eyebrow: "Guided Video · Module 08 · AI for Data Analysts",
        title: "Master Data Analysis with ChatGPT (in 12 Minutes)",
        channelTitle: "Jeff Su",
        watchQuestions: [
          "Where does AI speed up formula writing, SQL debugging, and exploratory checks safely?",
          "What verification steps keep hallucinated numbers out of an executive report?",
          "How should you handle sensitive company data before prompting an external AI tool?",
        ],
      }),
      "course-03-module-09": makeModuleVideo({
        videoId: "8EMW7io4rSI",
        eyebrow: "Guided Video · Module 09 · Communicating the Answer",
        title: "Storytelling with Data | Cole Nussbaumer Knaflic",
        channelTitle: "Talks at Google",
        watchQuestions: [
          "How does decluttering a chart and highlighting one focal series make the takeaway instant?",
          "Why should your slide title state the insight instead of just naming the metric?",
          "What single chart change would make a busy operations leader act faster?",
        ],
      }),
      "course-03-module-10": makeModuleVideo({
        videoId: "VZDg4_2JoAg",
        eyebrow: "Guided Video · Module 10 · The Analyst's Operating System",
        title: "Day in the Life of a Remote Data Analyst | Workflow",
        channelTitle: "Agatha",
        watchQuestions: [
          "How do experienced analysts balance ad-hoc requests with deep, scheduled project work?",
          "What lightweight documentation habit makes your queries reusable three months later?",
          "Which daily review routine will you adopt as your own analyst operating system?",
        ],
      }),
      "course-03-capstone": makeModuleVideo({
        videoId: "V-s8c6jMRN0",
        eyebrow: "Guided Video · Capstone · End-to-End Analytics Project",
        title: "Power BI & SQL End-to-End Data Analyst Portfolio Project",
        channelTitle: "Data Tutorials",
        watchQuestions: [
          "How do SQL validation, KPI design, and executive visuals connect into one cohesive story?",
          "What checks confirm that dashboard totals match your underlying SQL queries exactly?",
          "How will you structure your board-ready recommendation for the Six Days Capstone?",
        ],
      }),
    },
    byLesson: {
      "course-03-module-01-l2": makeModuleVideo({
        videoId: "XnAmpBkjkg8",
        eyebrow: "Guided Video · Watch & Note · The Data Diaries With Dee",
        title: "Designing Resilient Analytical Thinking · March Webinar Edition",
        channelTitle: "The Data Diaries With Dee",
        durationLabel: "Lesson 1.2 Media",
        watchQuestions: [
          "Where does the speaker separate observing what happened (baseline reality) from diagnosing why it broke?",
          "What signal tells you a team is jumping to a forecast or fix before verifying the underlying metric?",
          "How would you translate one resilience principle from this session into Chidi's Yaba branch check?",
        ],
      }),
    },
  },
  "course-04": {
    defaultVideo: makeModuleVideo({
      videoId: "fmhe6gnCq2w",
      eyebrow: "Guided Video · Customer Support Foundations",
      title: "How to Empathize in Customer Service | Scripts & Mock Calls",
      channelTitle: "Kwestyon",
      watchQuestions: [
        "Why does genuine empathy plus ownership retain customers better than closing tickets fast?",
        "Where do handoffs break down when support teams rely on memory instead of clear checklists?",
        "What one phrasing shift from this session would improve your next customer reply?",
      ],
    }),
    byModule: {
      "course-04-module-01": makeModuleVideo({
        videoId: "fmhe6gnCq2w",
        eyebrow: "Guided Video · Module 01 · Keeping Customers",
        title: "How to Empathize in Customer Service | Scripts & Mock Calls",
        channelTitle: "Kwestyon",
        watchQuestions: [
          "How do you validate a customer's frustration in one sentence before jumping to troubleshooting?",
          "What separates scripted politeness from genuine ownership of the outcome?",
          "Which closing check confirms the customer's issue is actually solved?",
        ],
      }),
      "course-04-capstone": makeModuleVideo({
        videoId: "5cmG0EZXFYs",
        eyebrow: "Guided Video · Capstone · Clearing the Backlog",
        title: "Ticket Management Under Pressure: Saving a Client Demo",
        channelTitle: "Asc_global_ai",
        watchQuestions: [
          "How do you communicate transparently with multiple stakeholders while triaging an active backlog?",
          "Which quick wins clear queue pressure fastest without sacrificing resolution quality?",
          "What post-incident note stops the same ticket wave from returning next week?",
        ],
      }),
    },
    byLesson: {},
  },
  "course-cyber": {
    defaultVideo: makeModuleVideo({
      videoId: "5xWnmUEi1Qw",
      eyebrow: "Guided Video · Cyber Security Fundamentals",
      title: "The Hacker's Roadmap — Cybersecurity Foundations",
      channelTitle: "NetworkChuck",
      watchQuestions: [
        "How does understanding an attacker's incentives help you prioritize which assets to defend first?",
        "Which everyday misconfigurations make organizations predictable targets?",
        "What foundational security checkpoint would you verify first in your own environment?",
      ],
    }),
    byModule: {
      "course-cyber-module-01": makeModuleVideo({
        videoId: "5xWnmUEi1Qw",
        eyebrow: "Guided Video · Module 01 · Why Attackers Want What You Have",
        title: "The Hacker's Roadmap — Cybersecurity Foundations",
        channelTitle: "NetworkChuck",
        watchQuestions: [
          "What assets (credentials, payment data, operational uptime) attract opportunistic vs. targeted attackers?",
          "Why do foundational networking and access controls stop the majority of common intrusions?",
          "What single security habit from this walkthrough applies immediately to your threat model?",
        ],
      }),
      "course-cyber-module-02": makeModuleVideo({
        videoId: "2xdV-xut7EQ",
        eyebrow: "Guided Video · Module 02 · Passwords, passkeys and two-step login",
        title: "Understand passkeys in 4 minutes",
        channelTitle: "Chrome for Developers",
        watchQuestions: [
          "What does a passkey replace, and what do you use to approve a login?",
          "Why can a fake website not steal a passkey?",
          "Which of your accounts would you like to protect with a passkey first?",
        ],
      }),
      "course-cyber-module-03": makeModuleVideo({
        videoId: "FMR1y5jLuVk",
        eyebrow: "Guided Video · Module 03 · Phishing and social engineering",
        title: "Phishing & Social Engineering: How to Stay Safe Online",
        channelTitle: "Pan-Atlantic University",
        watchQuestions: [
          "Which warning signs have you already seen in a message to you?",
          "Why do attackers prefer to trick a person instead of breaking a system?",
          "Which check will you do before you open the next unexpected link?",
        ],
      }),
      "course-cyber-module-04": makeModuleVideo({
        videoId: "ugRqQ9zTMvM",
        eyebrow: "Guided Video · Module 04 · Phones, laptops and Wi-Fi",
        title: "How to Stay Safe on Public Wi-Fi",
        channelTitle: "CSNP",
        watchQuestions: [
          "Which of these tips do you already follow?",
          "What would you do on your own mobile data instead of public Wi-Fi?",
          "Which setting will you change on your phone today?",
        ],
      }),
      "course-cyber-module-05": makeModuleVideo({
        videoId: "KO8Ewpe8AzY",
        eyebrow: "Guided Video · Module 05 · Mobile money, banking and online fraud",
        title: "MoMo at 15 Live Session: Protecting Yourself From Fraud",
        channelTitle: "MTN Ghana",
        watchQuestions: [
          "This is a long session, so watch any ten minutes. Which scam do they describe?",
          "What do they say you should never share?",
          "Which tip would you pass on to a relative who uses mobile money?",
        ],
      }),
      "course-cyber-module-06": makeModuleVideo({
        videoId: "rFO6NyLIP7M",
        eyebrow: "Guided Video · Module 06 · Protecting data and privacy",
        title: "Data Backup: The 3-2-1 Rule",
        channelTitle: "ExplainingComputers",
        watchQuestions: [
          "What do the numbers three, two and one mean?",
          "Which part of the rule is missing from your own backups?",
          "Where could you keep a copy that is away from your home or office?",
        ],
      }),
      "course-cyber-module-07": makeModuleVideo({
        videoId: "DR4iGzBN6wg",
        eyebrow: "Guided Video · Module 07 · When something goes wrong",
        title: "Incident Response Process Explained",
        channelTitle: "CYBRIXEN",
        watchQuestions: [
          "Which step comes before recovery, and why?",
          "What could go wrong if you restore everything too early?",
          "Which step would a very small business be most likely to forget?",
        ],
      }),
      "course-cyber-module-08": makeModuleVideo({
        videoId: "ZlbdmF_TmhE",
        eyebrow: "Guided Video · Module 08 · Securing a small business",
        title: "Small Business Guide",
        channelTitle: "WM Regional Cyber Crime Unit",
        watchQuestions: [
          "Which advice costs nothing?",
          "Which step would help a shop or food business that you know?",
          "What would you ask the owner to do first?",
        ],
      }),
      "course-cyber-capstone": makeModuleVideo({
        videoId: "iAx4PgYoWD4",
        eyebrow: "Guided Video · Capstone · Threat Detection & Incident Response",
        title: "SOC Analyst Training: Threat Detection & Incident Response Masterclass",
        channelTitle: "InfosecTrain",
        watchQuestions: [
          "How do detection, triage, containment, and recovery fit together during a live incident?",
          "What log evidence separates a false positive from a real compromise?",
          "How will you structure your containment and lessons-learned report for the Cyber Capstone?",
        ],
      }),
    },
    byLesson: {},
  },
  "course-writing": {
    defaultVideo: makeModuleVideo({
      videoId: "hKKeqDERssg",
      eyebrow: "Guided Video · Technical Writing",
      title: "Every Engineer is also a Writer",
      channelTitle: "Google Open Online Education",
      watchQuestions: [
        "Why does someone who writes code or works with data also need to write clearly?",
        "Who reads the things that you write at work or school?",
        "What is one thing you could explain better this week?",
      ],
    }),
    byModule: {
      "course-writing-module-01": makeModuleVideo({
        videoId: "hKKeqDERssg",
        eyebrow: "Guided Video · Module 01 · Why Writing Matters",
        title: "Every Engineer is also a Writer",
        channelTitle: "Google Open Online Education",
        watchQuestions: [
          "Why does someone who writes code or works with data also need to write clearly?",
          "Who reads the things that you write at work or school?",
          "What is one thing you could explain better this week?",
        ],
      }),
      "course-writing-capstone": makeModuleVideo({
        videoId: "vT5pcc30Ffw",
        eyebrow: "Guided Video · Capstone · Watch Any Ten Minutes",
        title: "Technical Writing Course for Beginners",
        channelTitle: "freeCodeCamp.org",
        watchQuestions: [
          "Choose any ten minutes. Which piece of advice could you use in your capstone?",
          "Which advice have you already followed?",
          "What will you check again before you submit?",
        ],
      }),
    },
    byLesson: {},
  },
  "course-health": {
    defaultVideo: makeModuleVideo({
      videoId: "cfqtFvWOfg0",
      eyebrow: "Guided Video · AI in Health",
      title: "Why Large Language Models Hallucinate",
      channelTitle: "IBM Technology",
      watchQuestions: [
        "Why can a chat tool sound certain and still be wrong?",
        "Which ways of reducing mistakes could you use yourself?",
        "What would you still check by hand?",
      ],
    }),
    byModule: {
      "course-health-module-01": makeModuleVideo({
        videoId: "cfqtFvWOfg0",
        eyebrow: "Guided Video · Module 01 · Why AI Gets Things Wrong",
        title: "Why Large Language Models Hallucinate",
        channelTitle: "IBM Technology",
        watchQuestions: [
          "Why can a chat tool sound certain and still be wrong?",
          "Which ways of reducing mistakes could you use yourself?",
          "What would you still check by hand?",
        ],
      }),
      "course-health-module-02": makeModuleVideo({
        videoId: "dfAZbuAQxi8",
        eyebrow: "Guided Video · Module 02 · What Not to Share",
        title: "ChatGPT Privacy: What Not to Share and When to Double-Check",
        channelTitle: "OpenAI",
        watchQuestions: [
          "Which information should stay out of a chat tool?",
          "Which of these examples could appear in a clinic?",
          "What would you add for health data?",
        ],
      }),
      "course-health-module-03": makeModuleVideo({
        videoId: "ky0gP4_HWnA",
        eyebrow: "Guided Video · Module 03 · AI for Health",
        title: "Harnessing Artificial Intelligence for Health",
        channelTitle: "World Health Organization (WHO)",
        watchQuestions: [
          "Which possible benefits does the video name?",
          "Which claims would you want to check?",
          "Who needs to be involved before a tool is used?",
        ],
      }),
      "course-health-module-04": makeModuleVideo({
        videoId: "KU8r-YaGChw",
        eyebrow: "Guided Video · Module 04 · Algorithmic Bias",
        title: "What Is Algorithmic Bias?",
        channelTitle: "TEDMED",
        watchQuestions: [
          "Where can bias enter a tool?",
          "Who could be harmed without anyone noticing?",
          "Which groups would you compare in your own district?",
        ],
      }),
      "course-health-module-05": makeModuleVideo({
        videoId: "lYfRXj6i9N8",
        eyebrow: "Guided Video · Module 05 · Ethics and Governance",
        title: "Dr Tedros video message on Ethics and governance of AI for health",
        channelTitle: "World Health Organization (WHO)",
        watchQuestions: [
          "Which principle seems most important to you, and why?",
          "What does the speaker say about people and control?",
          "How would you turn one idea into a question for a meeting?",
        ],
      }),
      "course-health-capstone": makeModuleVideo({
        videoId: "yh-3WU1FKrk",
        eyebrow: "Guided Video · Capstone · Responsible AI",
        title: "What is Responsible AI? A Guide to AI Governance",
        channelTitle: "IBM Technology",
        watchQuestions: [
          "Which ideas belong in your one-page plan?",
          "Who is responsible when a tool makes a mistake?",
          "What will you review after a month?",
        ],
      }),
    },
    byLesson: {},
  },
  "course-ai": {
    defaultVideo: makeModuleVideo({
      videoId: "otghPRgJD3I",
      eyebrow: "Guided Video · AI for Business Operations",
      title: "Why Most AI Projects Fail",
      channelTitle: "Bernard Marr",
      watchQuestions: [
        "Which reasons did you already meet in Lesson 1.1?",
        "Which one is most likely in a small business?",
        "What would you do first to avoid it?",
      ],
    }),
    byModule: {
      "course-ai-module-01": makeModuleVideo({
        videoId: "otghPRgJD3I",
        eyebrow: "Guided Video · Module 01 · Why Projects Fail",
        title: "Why Most AI Projects Fail",
        channelTitle: "Bernard Marr",
        watchQuestions: [
          "Which reasons did you already meet in Lesson 1.1?",
          "Which one is most likely in a small business?",
          "What would you do first to avoid it?",
        ],
      }),
      "course-ai-module-02": makeModuleVideo({
        videoId: "Y7g8vWv11Vk",
        eyebrow: "Guided Video · Module 02 · Process Mapping",
        title: "Process Mapping",
        channelTitle: "LeanOhio",
        watchQuestions: [
          "Who should be in the room when you draw a map?",
          "What does the map show that a description hides?",
          "What will you add to your own map?",
        ],
      }),
      "course-ai-module-03": makeModuleVideo({
        videoId: "hNvYgnSLst4",
        eyebrow: "Guided Video · Module 03 · Choosing Measures",
        title: "Choosing Measures That Matter: Measurement for Improvement, Part 1",
        channelTitle: "Population Health Improvement Partners",
        watchQuestions: [
          "Which measures would you choose for your process?",
          "Which one protects quality?",
          "How could you collect it in a few seconds?",
        ],
      }),
      "course-ai-module-04": makeModuleVideo({
        videoId: "QAKtNOWsaHI",
        eyebrow: "Guided Video · Module 04 · Writing Instructions",
        title: "How to write an AI prompt",
        channelTitle: "Google",
        watchQuestions: [
          "Which parts match the six parts in Lesson 4.4?",
          "What is missing for a business task?",
          "Which line will you add to your own instruction?",
        ],
      }),
      "course-ai-module-05": makeModuleVideo({
        videoId: "GYZKgXfeh-A",
        eyebrow: "Guided Video · Module 05 · The Human in the Loop",
        title: "What is human in the loop?",
        channelTitle: "Local Government Association",
        watchQuestions: [
          "Where should a person stay in control?",
          "What makes a human check real?",
          "Which step in your process needs one?",
        ],
      }),
      "course-ai-module-06": makeModuleVideo({
        videoId: "Z71DBzHrd-Q",
        eyebrow: "Guided Video · Module 06 · What Not to Share",
        title: "What NOT to Share with AI: 5 Things to Keep Private When Using LLMs",
        channelTitle: "Security Journey",
        watchQuestions: [
          "Which of the five things does your team handle?",
          "Which rule belongs on your one-page policy?",
          "What could people use instead?",
        ],
      }),
      "course-ai-module-07": makeModuleVideo({
        videoId: "q8F81DlbwEM",
        eyebrow: "Guided Video · Module 07 · Running a Pilot",
        title: "6 Steps for a Successful Pilot Project",
        channelTitle: "Coffee in the Cloud",
        watchQuestions: [
          "Which steps are already in your plan?",
          "How will you decide whether the pilot worked?",
          "Who needs to be involved from the beginning?",
        ],
      }),
      "course-ai-module-08": makeModuleVideo({
        videoId: "Z4gc471xmf0",
        eyebrow: "Guided Video · Module 08 · Measuring the Result",
        title: "The REAL Way to Measure AI ROI (Hint: It's Not Usage)",
        channelTitle: "AI4teams",
        watchQuestions: [
          "Why is counting the number of users not enough?",
          "Which number would your owner care about?",
          "What would you subtract from the saving?",
        ],
      }),
      "course-ai-capstone": makeModuleVideo({
        videoId: "6qn5aBtTmMw",
        eyebrow: "Guided Video · Capstone · Choosing a Process",
        title: "How to Decide Which Business Processes to Automate",
        channelTitle: "Kesslernity",
        watchQuestions: [
          "How does this method compare with the five questions in Lesson 1.3?",
          "Which advice would you give to the owner in your capstone?",
          "What does the video leave out about risk?",
        ],
      }),
    },
    byLesson: {},
  },
};

export async function fetchCourseVideos(topicQuery, apiKey, maxResults = 4) {
  const params = new URLSearchParams({
    part: "snippet",
    type: "video",
    maxResults: String(maxResults),
    videoEmbeddable: "true",
    videoSyndicated: "true",
    safeSearch: "strict",
    q: topicQuery,
    key: apiKey,
  });

  const res = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`);
  if (!res.ok) {
    throw new Error(`YouTube search failed: ${res.status}`);
  }

  const data = await res.json();
  return (data.items || [])
    .map((item) => {
      const videoId = item && item.id && item.id.videoId;
      if (!videoId) return null;
      return {
        provider: "youtube",
        videoId,
        title: (item.snippet && item.snippet.title) || "Untitled Lesson Video",
        channelTitle: (item.snippet && item.snippet.channelTitle) || "Course Resource",
        watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
        embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`,
        guidingQuestions: [],
      };
    })
    .filter(Boolean);
}

export function extractYouTubeVideoId(urlOrId) {
  const raw = String(urlOrId || "").trim();
  if (!raw) return "";
  if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
  const match = raw.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

export function resolveLessonVideo({
  courseId = "course-03",
  moduleId = "",
  lessonId = "",
  lessonCode = "",
  lessonTitle = "",
  order = 1,
  isDrill = false,
  htmlVideoId = "",
  htmlVideoTitle = "",
} = {}) {
  const courseEntry = COURSE_VIDEO_CONFIG[moduleId === SHARED_MODULE_ID ? "course-04" : courseId] || COURSE_VIDEO_CONFIG["course-03"];
  const base = courseEntry.defaultVideo;

  const customYtId = extractYouTubeVideoId(htmlVideoId);
  if (customYtId) {
    const questions = Array.isArray(base.watchQuestions) ? base.watchQuestions : [];
    return {
      ...base,
      id: `video-${lessonId || moduleId || courseId}`,
      provider: "youtube",
      videoId: customYtId,
      channelTitle: "The Data Diaries With Dee",
      title: htmlVideoTitle || `${lessonCode ? `${lessonCode}: ` : ""}${lessonTitle || base.title}`,
      durationLabel: lessonCode ? `${lessonCode} Media` : base.durationLabel,
      watchUrl: `https://www.youtube.com/watch?v=${customYtId}`,
      embedUrl: `https://www.youtube.com/embed/${customYtId}?rel=0&modestbranding=1`,
      fallbackUrl: `https://www.youtube.com/watch?v=${customYtId}`,
      guidingQuestions: questions,
    };
  }

  if (courseEntry.byLesson && courseEntry.byLesson[lessonId]) {
    const merged = {
      ...base,
      id: `video-${lessonId}`,
      ...courseEntry.byLesson[lessonId],
    };
    const ytId = merged.videoId || extractYouTubeVideoId(merged.embedUrl || merged.watchUrl || merged.fallbackUrl);
    return {
      provider: "youtube",
      videoId: ytId,
      channelTitle: merged.channelTitle || "The Data Diaries With Dee",
      watchUrl: merged.watchUrl || merged.fallbackUrl || (ytId ? `https://www.youtube.com/watch?v=${ytId}` : ""),
      guidingQuestions: merged.guidingQuestions || merged.watchQuestions || [],
      ...merged,
    };
  }

  if (!isDrill && order === 1) {
    const modOverride = (courseEntry.byModule && courseEntry.byModule[moduleId]) || {};
    const merged = {
      ...base,
      ...modOverride,
      id: `video-${lessonId || moduleId || courseId}`,
      durationLabel: modOverride.durationLabel || (lessonCode ? `${lessonCode} Media` : base.durationLabel),
    };
    const ytId = merged.videoId || extractYouTubeVideoId(merged.embedUrl || merged.watchUrl || merged.fallbackUrl);
    return {
      provider: "youtube",
      videoId: ytId,
      channelTitle: merged.channelTitle || "The Data Diaries With Dee",
      watchUrl: merged.watchUrl || merged.fallbackUrl || (ytId ? `https://www.youtube.com/watch?v=${ytId}` : ""),
      guidingQuestions: merged.guidingQuestions || merged.watchQuestions || [],
      ...merged,
    };
  }

  return null;
}

export function renderVideoEmbedCard(video) {
  if (!video || !video.embedUrl) return "";
  const formatInline = (text) =>
    escapeHtml(text)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");

  const questions =
    Array.isArray(video.guidingQuestions) && video.guidingQuestions.length
      ? video.guidingQuestions
      : Array.isArray(video.watchQuestions)
        ? video.watchQuestions
        : [];

  const questionsHtml = questions.length
    ? `<div class="lms-video-prompts">
         <p class="lms-video-prompts-lead">${escapeHtml(video.watchQuestionsLead || "As you watch, keep these questions in mind:")}</p>
         <ul class="lms-video-prompts-list">
           ${questions.map((q) => `<li>${formatInline(q)}</li>`).join("")}
         </ul>
       </div>`
    : "";

  const cardId = video.id || (video.videoId ? `video-${video.videoId}` : "lms-lesson-video");
  const eyebrow =
    video.eyebrow || (video.channelTitle ? `Guided Video · ${video.channelTitle}` : "Guided Video");
  const watchUrl = video.watchUrl || video.fallbackUrl || "";
  const caption =
    video.caption ||
    (video.channelTitle
      ? `Video by ${video.channelTitle}. Having trouble loading the embedded player?`
      : "Having trouble loading the embedded player?");

  return `
    <section class="lms-video-card" id="${escapeHtml(cardId)}" aria-labelledby="${escapeHtml(cardId)}-title">
      <div class="lms-video-header">
        <div class="lms-video-header-meta">
          ${eyebrow ? `<span class="lms-video-eyebrow">${escapeHtml(eyebrow)}</span>` : ""}
          <h2 class="lms-video-title" id="${escapeHtml(cardId)}-title">${escapeHtml(video.title)}</h2>
        </div>
      </div>
      ${questionsHtml}
      <div class="lms-video-frame aspect-video rounded-lg overflow-hidden">
        <iframe
          src="${escapeHtml(video.embedUrl)}"
          title="${escapeHtml(video.title)}"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
      <div class="lms-video-caption">
        <p class="lms-video-caption-text">${escapeHtml(caption)}</p>
        ${
          watchUrl
            ? `<a
                 class="lms-video-fallback-link"
                 href="${escapeHtml(watchUrl)}"
                 target="_blank"
                 rel="noopener noreferrer"
               >${escapeHtml(video.fallbackLabel || "Watch on YouTube (low-bandwidth fallback) ↗")}</a>`
            : ""
        }
      </div>
    </section>
  `;
}

export function renderReferencesAccordion({
  lessonId,
  title = "References",
  items = [],
  isOpen = false,
}) {
  if (!Array.isArray(items) || !items.length) return "";
  const panelId = `references-panel-${lessonId}`;
  return `
    <section class="lms-references-drawer" data-open="${isOpen ? "true" : "false"}" aria-label="${escapeHtml(title)}">
      <button
        type="button"
        class="lms-references-trigger"
        data-toggle-references="${escapeHtml(lessonId)}"
        aria-expanded="${isOpen ? "true" : "false"}"
        aria-controls="${escapeHtml(panelId)}"
      >
        <span class="lms-references-trigger-left">
          <span class="lms-references-title">${escapeHtml(title)}</span>
          <span class="lms-references-count lms-tabular">${items.length} ${items.length === 1 ? "source" : "sources"}</span>
        </span>
        <span class="lms-references-icon" aria-hidden="true">${isOpen ? "−" : "+"}</span>
      </button>
      <div id="${escapeHtml(panelId)}" class="lms-references-panel" ${isOpen ? "" : "hidden"}>
        <ol class="lms-references-list">
          ${items
            .map((item) => {
              const isExternal = /^https?:\/\//i.test(item.url || "");
              return `
                <li class="lms-reference-item">
                  <div class="lms-reference-head">
                    <a
                      class="lms-reference-link"
                      href="${escapeHtml(item.url || "#")}"
                      ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}
                    >${escapeHtml(item.title)} ${isExternal ? "↗" : "→"}</a>
                    ${item.source ? `<span class="lms-reference-source">· ${escapeHtml(item.source)}</span>` : ""}
                  </div>
                  ${item.note ? `<p class="lms-reference-note">${escapeHtml(item.note)}</p>` : ""}
                </li>
              `;
            })
            .join("")}
        </ol>
      </div>
    </section>
  `;
}

function buildCheckpointPatternSvg({ bgStart, bgEnd, accent, accentSoft }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 220" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="960" height="220" fill="url(#g)"/>
    <g fill="none" stroke="${accent}" stroke-opacity="0.24" stroke-width="1.5">
      <circle cx="810" cy="40" r="140"/>
      <circle cx="810" cy="40" r="96"/>
      <circle cx="810" cy="40" r="52"/>
      <circle cx="140" cy="195" r="110"/>
      <circle cx="140" cy="195" r="68"/>
    </g>
    <g stroke="${accentSoft}" stroke-opacity="0.18" stroke-width="1.2">
      <path d="M520 220 L740 0 M580 220 L800 0 M640 220 L860 0 M700 220 L920 0"/>
    </g>
    <g fill="${accentSoft}" fill-opacity="0.22">
      <circle cx="320" cy="64" r="3"/>
      <circle cx="350" cy="64" r="3"/>
      <circle cx="380" cy="64" r="3"/>
      <circle cx="320" cy="94" r="3"/>
      <circle cx="350" cy="94" r="3"/>
      <circle cx="380" cy="94" r="3"/>
    </g>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(/\s+/g, " ").trim())}`;
}

export const COURSE_CHECKPOINT_MEDIA = {
  "course-01": {
    headerImageUrl: buildCheckpointPatternSvg({
      bgStart: "#202943",
      bgEnd: "#202943",
      accent: "#d9a58d",
      accentSoft: "#e5e1da",
    }),
  },
  "course-02": {
    headerImageUrl: buildCheckpointPatternSvg({
      bgStart: "#202943",
      bgEnd: "#202943",
      accent: "#d9a58d",
      accentSoft: "#e5e1da",
    }),
  },
  "course-03": {
    headerImageUrl: buildCheckpointPatternSvg({
      bgStart: "#202943",
      bgEnd: "#202943",
      accent: "#d9a58d",
      accentSoft: "#e5e1da",
    }),
  },
  "course-04": {
    headerImageUrl: buildCheckpointPatternSvg({
      bgStart: "#202943",
      bgEnd: "#202943",
      accent: "#d9a58d",
      accentSoft: "#e5e1da",
    }),
  },
  "course-cyber": {
    headerImageUrl: buildCheckpointPatternSvg({
      bgStart: "#202943",
      bgEnd: "#202943",
      accent: "#d9a58d",
      accentSoft: "#e5e1da",
    }),
  },
  "course-writing": {
    headerImageUrl: buildCheckpointPatternSvg({
      bgStart: "#202943",
      bgEnd: "#202943",
      accent: "#d9a58d",
      accentSoft: "#e5e1da",
    }),
  },
  "course-health": {
    headerImageUrl: buildCheckpointPatternSvg({
      bgStart: "#202943",
      bgEnd: "#202943",
      accent: "#d9a58d",
      accentSoft: "#e5e1da",
    }),
  },
  "course-ai": {
    headerImageUrl: buildCheckpointPatternSvg({
      bgStart: "#202943",
      bgEnd: "#202943",
      accent: "#d9a58d",
      accentSoft: "#e5e1da",
    }),
  },
};

export function buildModuleCheckpointData({
  courseId = "course-03",
  moduleId = "",
  modMeta,
  nextModule = null,
  modCompleted = false,
  modPercent = 0,
  portalHref = "/courses",
}) {
  const media = COURSE_CHECKPOINT_MEDIA[courseId] || COURSE_CHECKPOINT_MEDIA["course-03"];
  const code = (modMeta && modMeta.code) || "Module";
  const avatarState = modCompleted ? "celebrate" : modPercent > 0 ? "encouraging" : "idle";

  const title = modCompleted
    ? nextModule
      ? `${code} complete. ${nextModule.code} is next.`
      : `${code} completed. You have finished the course.`
    : modPercent > 0
      ? `You're ${modPercent}% Through ${code}`
      : `${code} Checkpoint Ahead`;

  const subtitle = modCompleted
    ? nextModule
      ? `Strong work finishing ${code}. Your progress is synced and ${nextModule.code}: ${nextModule.title} is ready.`
      : `You completed every milestone in this track. Head back to the portal to view your overall progress.`
    : nextModule
      ? `Complete this milestone and click Mark as complete. Next is ${nextModule.code}: ${nextModule.title}.`
      : `Finish your final deliverable and mark this capstone complete to wrap up the track.`;

  const nextActionLabel = modCompleted
    ? nextModule
      ? `Continue to ${nextModule.code} →`
      : "Return to Portal →"
    : nextModule
      ? `✓ Complete ${code}`
      : `✓ Complete ${code}`;

  const nextHref = modCompleted
    ? nextModule
      ? nextModule.href
      : portalHref
    : "#checkpoint-complete";

  return {
    id: `checkpoint-${moduleId || courseId}`,
    title,
    subtitle,
    headerImageUrl: media.headerImageUrl,
    footerImageUrl: media.footerImageUrl,
    avatarState,
    nextActionLabel,
    nextHref,
  };
}

export function renderModuleCheckpointCard(checkpoint) {
  if (!checkpoint) return "";
  const stateLabels = {
    idle: "Checkpoint Ready",
    encouraging: "Keep Going · Almost There",
    celebrate: "Checkpoint Cleared!",
  };
  const stateIcons = {
    idle: "🧭",
    encouraging: "✨",
    celebrate: "🎉",
  };
  const state = checkpoint.avatarState || "idle";
  const badgeLabel = stateLabels[state] || stateLabels.idle;
  const icon = stateIcons[state] || stateIcons.idle;
  const isCompleteTrigger = checkpoint.nextHref === "#checkpoint-complete";

  return `
    <section
      class="lms-checkpoint-card"
      id="${escapeHtml(checkpoint.id)}"
      data-avatar-state="${escapeHtml(state)}"
      aria-labelledby="${escapeHtml(checkpoint.id)}-title"
    >
      <div class="lms-checkpoint-header">
        <svg class="lms-checkpoint-geo" viewBox="0 0 260 120" aria-hidden="true">
          <circle cx="220" cy="24" r="68" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.4" />
          <circle cx="220" cy="24" r="42" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.1" />
          <path d="M120 120 L235 5 M155 120 L255 20 M190 120 L260 50" stroke="rgba(255,255,255,0.14)" stroke-width="1.2" />
        </svg>
        <div class="lms-checkpoint-header-content">
          <div class="lms-checkpoint-avatar" data-avatar-state="${escapeHtml(state)}" aria-hidden="true">
            <span class="lms-checkpoint-avatar-glyph">${icon}</span>
          </div>
          <span class="lms-checkpoint-state-pill">${escapeHtml(badgeLabel)}</span>
        </div>
      </div>

      <div class="lms-checkpoint-body">
        <div class="lms-checkpoint-copy">
          <h2 class="lms-checkpoint-title" id="${escapeHtml(checkpoint.id)}-title">${escapeHtml(checkpoint.title)}</h2>
          <p class="lms-checkpoint-subtitle">${escapeHtml(checkpoint.subtitle)}</p>
        </div>
        ${
          isCompleteTrigger
            ? `<button type="button" class="lms-btn lms-btn-primary lms-checkpoint-cta" data-pager-action="complete-module">${escapeHtml(checkpoint.nextActionLabel)}</button>`
            : `<button type="button" class="lms-btn lms-checkpoint-cta" data-pager-action="show-badge">See my badge</button>
               <a class="lms-btn lms-btn-primary lms-checkpoint-cta" href="${escapeHtml(checkpoint.nextHref)}">${escapeHtml(checkpoint.nextActionLabel)}</a>`
        }
      </div>
    </section>
  `;
}

