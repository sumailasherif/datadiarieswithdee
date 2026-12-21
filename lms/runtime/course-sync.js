/* ==========================================================================
   Data Diaries With Dee — Shared Course-Wide Progress & Sequential Unlock Sync
   Persists across all Course 03 pages in localStorage under one unified key
   so completing a module unlocks the next module and keeps header/sidebar in sync.
   ========================================================================== */

export const COURSE_03_STORAGE_KEY = "ddd_lms_course_v2:course-03";
export const LEGACY_M1_KEY = "ddd_lms_progress_v2:course-03:course-03-module-01";

export const COURSE_03_TRACK = {
  courseId: "course-03",
  trackEyebrow: "Course 03 · Data Analytics Track",
  courseTitle: "How to Be a Top-Notch Data Analyst",
  badgeLabel: "Free Preview",
  portalHref: "/emberlern",
};

export const COURSE_03_SEQUENCE = [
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
];

export function getModuleIndex(moduleId) {
  return COURSE_03_SEQUENCE.findIndex((m) => m.id === moduleId);
}

export function getModuleMeta(moduleId) {
  return COURSE_03_SEQUENCE.find((m) => m.id === moduleId) || COURSE_03_SEQUENCE[0];
}

export function getAdjacentModules(moduleId) {
  const idx = getModuleIndex(moduleId);
  return {
    index: idx,
    prevModule: idx > 0 ? COURSE_03_SEQUENCE[idx - 1] : null,
    nextModule: idx >= 0 && idx < COURSE_03_SEQUENCE.length - 1 ? COURSE_03_SEQUENCE[idx + 1] : null,
  };
}

function defaultStore() {
  return {
    unlockedModules: ["course-03-module-01"],
    completedModules: [],
    completedLessonsByModule: {},
    notesByLessonId: {},
    lastVisitedByModule: {},
    updatedAt: new Date().toISOString(),
  };
}

export function loadCourseStore() {
  try {
    const raw = window.localStorage.getItem(COURSE_03_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const unlocked = Array.isArray(parsed.unlockedModules) ? parsed.unlockedModules : [];
      if (!unlocked.includes("course-03-module-01")) unlocked.unshift("course-03-module-01");
      return {
        unlockedModules: [...new Set(unlocked)],
        completedModules: Array.isArray(parsed.completedModules) ? [...new Set(parsed.completedModules)] : [],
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
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
    }

    // One-time migration from Module 01 v2 key if present
    const legacyRaw = window.localStorage.getItem(LEGACY_M1_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      const store = defaultStore();
      if (Array.isArray(legacy.completedLessonIds)) {
        store.completedLessonsByModule["course-03-module-01"] = legacy.completedLessonIds;
      }
      if (legacy.notesByLessonId && typeof legacy.notesByLessonId === "object") {
        store.notesByLessonId = legacy.notesByLessonId;
      }
      if (typeof legacy.lastVisitedAnchor === "string") {
        store.lastVisitedByModule["course-03-module-01"] = legacy.lastVisitedAnchor;
      }
      saveCourseStore(store);
      return store;
    }
  } catch {
    // fallback to default store
  }
  return defaultStore();
}

export function saveCourseStore(store) {
  try {
    window.localStorage.setItem(
      COURSE_03_STORAGE_KEY,
      JSON.stringify({
        ...store,
        updatedAt: new Date().toISOString(),
      }),
    );
  } catch {
    // ignore storage errors
  }
}

export function isModuleUnlocked(store, moduleId) {
  if (moduleId === "course-03-module-01") return true;
  if (store.unlockedModules.includes(moduleId)) return true;
  const { prevModule } = getAdjacentModules(moduleId);
  return !!(prevModule && store.completedModules.includes(prevModule.id));
}

export function isModuleCompleted(store, moduleId) {
  return store.completedModules.includes(moduleId);
}

export function markModuleCompletedAndUnlockNext(store, moduleId, allLessonIdsInModule = []) {
  if (!store.completedModules.includes(moduleId)) {
    store.completedModules.push(moduleId);
  }
  if (allLessonIdsInModule.length > 0) {
    const prev = Array.isArray(store.completedLessonsByModule[moduleId])
      ? store.completedLessonsByModule[moduleId]
      : [];
    store.completedLessonsByModule[moduleId] = [...new Set([...prev, ...allLessonIdsInModule])];
  }
  const { nextModule } = getAdjacentModules(moduleId);
  if (nextModule && !store.unlockedModules.includes(nextModule.id)) {
    store.unlockedModules.push(nextModule.id);
  }
  saveCourseStore(store);
  return { store, unlockedNext: nextModule };
}

export function getCourseSummary(store) {
  const totalModules = COURSE_03_SEQUENCE.length;
  const completedModulesCount = COURSE_03_SEQUENCE.filter((m) => store.completedModules.includes(m.id)).length;
  const coursePercent = Math.round((completedModulesCount / totalModules) * 100);
  const totalCourseXp = COURSE_03_SEQUENCE.reduce((sum, m) => sum + m.xp, 0);
  const earnedCourseXp = COURSE_03_SEQUENCE.reduce((sum, m) => {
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
