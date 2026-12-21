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
    badgeLabel: "Free Preview",
    portalHref: "/emberlern",
    capstoneHref: "/course-01-capstone",
    modules: [
      { id: "course-01-module-01", code: "Module 01", title: "What A Client Is Actually Buying", href: "/course-01-module-01", xp: 550 },
      { id: "course-01-module-02", code: "Module 02", title: "Running Someone Else's Inbox", href: "/course-01-module-02", xp: 600 },
      { id: "course-01-module-03", code: "Module 03", title: "Holding Someone Else's Diary", href: "/course-01-module-03", xp: 600 },
      { id: "course-01-module-04", code: "Module 04", title: "The Client's Second Brain", href: "/course-01-module-04", xp: 600 },
      { id: "course-01-module-05", code: "Module 05", title: "Meetings, and What Happens After Them", href: "/course-01-module-05", xp: 600 },
      { id: "course-01-module-06", code: "Module 06", title: "Research and Data You Can Be Trusted With", href: "/course-01-module-06", xp: 600 },
      { id: "course-01-module-07", code: "Module 07", title: "Working with AI as Your Junior", href: "/course-01-module-07", xp: 600 },
      { id: "course-01-module-08", code: "Module 08", title: "Communication and Discretion", href: "/course-01-module-08", xp: 600 },
      { id: "course-01-module-09", code: "Module 09", title: "Running Yourself as a Business", href: "/course-01-module-09", xp: 600 },
      { id: "course-01-module-10", code: "Module 10", title: "Getting the First Three Clients", href: "/course-01-module-10", xp: 600 },
      { id: "course-01-capstone", code: "Capstone", title: "The Unreasonable Week", href: "/course-01-capstone", xp: 800 },
    ],
  },
  "course-02": {
    courseId: "course-02",
    codeLabel: "Course 02",
    trackEyebrow: "Course 02 · Customer Operations Track",
    courseTitle: "The Ticket That Doesn't Come Back",
    badgeLabel: "Free Preview",
    portalHref: "/emberlern",
    capstoneHref: "/course-02-capstone",
    modules: [
      { id: "course-02-module-02", code: "Module 02", title: "The Ticket Queue", href: "/course-02-module-02", xp: 600 },
      { id: "course-02-module-03", code: "Module 03", title: "The Angry Customer", href: "/course-02-module-03", xp: 600 },
      { id: "course-02-module-04", code: "Module 04", title: "Channels: One Problem, Five Sets of Rules", href: "/course-02-module-04", xp: 600 },
      { id: "course-02-module-05", code: "Module 05", title: "The Refund Conversation", href: "/course-02-module-05", xp: 600 },
      { id: "course-02-module-06", code: "Module 06", title: "The Knowledge Base", href: "/course-02-module-06", xp: 600 },
      { id: "course-02-module-07", code: "Module 07", title: "Working With AI as Your Junior", href: "/course-02-module-07", xp: 600 },
      { id: "course-02-module-08", code: "Module 08", title: "The Metrics, and What They Hide", href: "/course-02-module-08", xp: 600 },
      { id: "course-02-module-09", code: "Module 09", title: "Running Yourself as a Business", href: "/course-02-module-09", xp: 600 },
      { id: "course-02-module-10", code: "Module 10", title: "Getting Your First Three Clients", href: "/course-02-module-10", xp: 600 },
      { id: "course-02-capstone", code: "Capstone", title: "The Backlog", href: "/course-02-capstone", xp: 800 },
    ],
  },
  "course-03": {
    courseId: "course-03",
    codeLabel: "Course 03",
    trackEyebrow: "Course 03 · Data Analytics Track",
    courseTitle: "How to Be a Top-Notch Data Analyst",
    badgeLabel: "Free Preview",
    portalHref: "/emberlern",
    capstoneHref: "/course-03-capstone",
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
    badgeLabel: "Free Preview",
    portalHref: "/emberlern",
    capstoneHref: "/course-04-capstone",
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
    badgeLabel: "Free Preview",
    portalHref: "/emberlern",
    capstoneHref: "/course-cyber-capstone",
    modules: [
      { id: "course-cyber-module-01", code: "Module 01", title: "Why attackers want what you have", href: "/course-cyber-module-01", xp: 550 },
      { id: "course-cyber-capstone", code: "Capstone", title: "Cyber Security Capstone", href: "/course-cyber-capstone", xp: 800 },
    ],
  },
};

// Backwards-compatible exports for Course 03 Module 01 runtime
export const COURSE_03_STORAGE_KEY = "ddd_lms_course_v2:course-03";
export const COURSE_03_TRACK = COURSES_CATALOG["course-03"];
export const COURSE_03_SEQUENCE = COURSES_CATALOG["course-03"].modules;

export function detectCourseIdFromModuleId(moduleId) {
  const m = String(moduleId || "").match(/^(course-(?:01|02|03|04|cyber))/);
  return m ? m[1] : "course-03";
}

export function getCourseConfig(courseId = "course-03") {
  return COURSES_CATALOG[courseId] || COURSES_CATALOG["course-03"];
}

export function getStorageKey(courseId = "course-03") {
  return `ddd_lms_course_v2:${courseId}`;
}

export function getModuleIndex(moduleId, courseId = detectCourseIdFromModuleId(moduleId)) {
  const cfg = getCourseConfig(courseId);
  return cfg.modules.findIndex((m) => m.id === moduleId);
}

export function getModuleMeta(moduleId, courseId = detectCourseIdFromModuleId(moduleId)) {
  const cfg = getCourseConfig(courseId);
  return cfg.modules.find((m) => m.id === moduleId) || cfg.modules[0];
}

export function getAdjacentModules(moduleId, courseId = detectCourseIdFromModuleId(moduleId)) {
  const cfg = getCourseConfig(courseId);
  const idx = cfg.modules.findIndex((m) => m.id === moduleId);
  return {
    index: idx,
    prevModule: idx > 0 ? cfg.modules[idx - 1] : null,
    nextModule: idx >= 0 && idx < cfg.modules.length - 1 ? cfg.modules[idx + 1] : null,
  };
}

function defaultStore(courseId = "course-03") {
  const firstMod = getCourseConfig(courseId).modules[0];
  return {
    unlockedModules: firstMod ? [firstMod.id] : [],
    completedModules: [],
    completedLessonsByModule: {},
    notesByLessonId: {},
    lastVisitedByModule: {},
    updatedAt: new Date().toISOString(),
  };
}

export function loadCourseStore(courseId = "course-03") {
  const key = getStorageKey(courseId);
  const firstMod = getCourseConfig(courseId).modules[0];
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      const unlocked = Array.isArray(parsed.unlockedModules) ? parsed.unlockedModules : [];
      if (firstMod && !unlocked.includes(firstMod.id)) unlocked.unshift(firstMod.id);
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

    if (courseId === "course-03") {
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
  const cfg = getCourseConfig(courseId);
  if (cfg.modules[0] && cfg.modules[0].id === moduleId) return true;
  if (store.unlockedModules.includes(moduleId)) return true;
  const { prevModule } = getAdjacentModules(moduleId, courseId);
  return !!(prevModule && store.completedModules.includes(prevModule.id));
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
  const firstHref = cfg.modules[0] ? `${cfg.modules[0].href}#drill` : "/emberlern";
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
      href: "/emberlern",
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
      href: cfg.capstoneHref || "/emberlern",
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

export function renderContextHeader({
  courseConfig = COURSE_03_TRACK,
  modMeta,
  modPercent,
  completedModulesCount,
  totalModules,
  modCompleted,
}) {
  return `
    <div class="lms-context-header">
      <span class="lms-context-program">Data Diaries Pathways · ${escapeHtml(modMeta.code)}</span>
      <div class="lms-context-title-row">
        <span class="lms-context-course">${escapeHtml(courseConfig.codeLabel || "Course")}: ${escapeHtml(courseConfig.courseTitle)}</span>
        <div class="lms-context-metrics lms-tabular">
          <span>Average: <strong>${modPercent}%</strong></span>
          <span>·</span>
          <span>Modules: ${completedModulesCount}/${totalModules}</span>
          <span class="lms-validated-badge">${modCompleted ? "✓ Validated" : "✓ Active Track"}</span>
        </div>
      </div>
    </div>
  `;
}

export function renderReminderCard(leadLabel, highlightedBody, metaStrip) {
  const formatted = escapeHtml(highlightedBody)
    .replace(/\[\[([^\]]+)\]\]/g, '<span class="lms-kw-chip">$1</span>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return `
    <div class="lms-reminder-wrap">
      <aside class="lms-reminder-card" role="note" aria-label="${escapeHtml(leadLabel)}">
        <p><strong class="lms-reminder-lead">${escapeHtml(leadLabel)} </strong>${formatted}</p>
      </aside>
      ${metaStrip ? `<p class="lms-reminder-meta">${escapeHtml(metaStrip)}</p>` : ""}
    </div>
  `;
}

export function renderDeadlineCallout({ label, rules, footnote }) {
  return `
    <aside class="lms-deadline-callout" aria-label="${escapeHtml(label)}">
      <div class="lms-deadline-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      </div>
      <div class="lms-deadline-content">
        <div class="lms-deadline-label">${escapeHtml(label)}</div>
        <ul class="lms-deadline-rules">
          ${rules
            .map(
              (r) =>
                `<li>${escapeHtml(r)
                  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
                  .replace(/`([^`]+)`/g, "<code>$1</code>")}</li>`,
            )
            .join("")}
        </ul>
        ${footnote ? `<p class="lms-deadline-footnote">${escapeHtml(footnote)}</p>` : ""}
      </div>
    </aside>
  `;
}

export function renderInstructionBanner({ eyebrow, title, subtitle, avatarText = "DD", actionLabel = "Open guide →", targetId }) {
  return `
    <a class="lms-instruction-banner" href="#${escapeHtml(targetId)}">
      <div class="lms-inst-avatar" aria-hidden="true">${escapeHtml(avatarText)}</div>
      <div class="lms-inst-copy">
        <span class="lms-inst-eyebrow">${escapeHtml(eyebrow)}</span>
        <strong class="lms-inst-title">${escapeHtml(title)}</strong>
        <span class="lms-inst-sub">${escapeHtml(subtitle)}</span>
      </div>
      <span class="lms-inst-cta" aria-hidden="true">${escapeHtml(actionLabel)}</span>
    </a>
  `;
}
