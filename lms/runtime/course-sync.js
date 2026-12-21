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
    badgeLabel: "Free Preview",
    portalHref: "/emberlern",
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
    badgeLabel: "Free Preview",
    portalHref: "/emberlern",
    capstoneHref: "/course-cyber-capstone",
    themeLabel: "Electric Violet",
    references: [
      {
        title: "Cyber Security Fundamentals · Track Overview",
        source: "The Data Diaries With Dee",
        url: "/course-cyber",
        note: "Threat modeling, attacker incentives, defensive controls, and capstone incident readiness.",
      },
      {
        title: "NIST Cybersecurity Framework (CSF) 2.0",
        source: "NIST · Security Standards",
        url: "https://www.nist.gov/cyberframework",
        note: "Foundational governance, identify, protect, detect, respond, and recover functions for modern teams.",
      },
    ],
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

export function applyCourseTheme(courseId = "course-03") {
  if (typeof document === "undefined" || !document.body) return;
  const resolved = COURSES_CATALOG[courseId] ? courseId : "course-03";
  document.body.classList.add("savanna-lms");
  document.body.setAttribute("data-course", resolved);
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
    submissionsByModule: {},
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
        submissionsByModule:
          parsed.submissionsByModule && typeof parsed.submissionsByModule === "object"
            ? parsed.submissionsByModule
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

export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const COURSE_VIDEO_CONFIG = {
  "course-01": {
    defaultVideo: {
      eyebrow: "Guided Video · Executive Operations",
      title: "Building Reliable Operating Systems · The Data Diaries With Dee",
      durationLabel: "Track Companion Video",
      watchQuestionsLead: "Before you press play, keep these three watch questions in mind:",
      watchQuestions: [
        "What systems prevent recurring fires and inbox chaos before they reach the executive?",
        "How does separating routine triage from high-judgment decisions protect client trust?",
        "Which single habit from this session can you apply immediately to this module's workflow?",
      ],
      embedUrl: "https://www.youtube-nocookie.com/embed/XnAmpBkjkg8?rel=0",
      fallbackUrl: "https://www.youtube.com/watch?v=XnAmpBkjkg8",
      fallbackLabel: "Watch on YouTube (low-bandwidth fallback) ↗",
      caption:
        "Video: Designing Resilient Systems — The Data Diaries With Dee. Having trouble loading the embedded player?",
    },
    byModule: {},
    byLesson: {},
  },
  "course-02": {
    defaultVideo: {
      eyebrow: "Guided Video · Customer Operations",
      title: "Designing Resilient Support Workflows · The Data Diaries With Dee",
      durationLabel: "Track Companion Video",
      watchQuestionsLead: "Before you press play, keep these three watch questions in mind:",
      watchQuestions: [
        "How do resilient systems stop the same customer issue from coming back into the queue?",
        "What signal shows a team is patching symptoms instead of fixing the root cause?",
        "How can you turn one insight from this session into a clearer ticket or policy response?",
      ],
      embedUrl: "https://www.youtube-nocookie.com/embed/XnAmpBkjkg8?rel=0",
      fallbackUrl: "https://www.youtube.com/watch?v=XnAmpBkjkg8",
      fallbackLabel: "Watch on YouTube (low-bandwidth fallback) ↗",
      caption:
        "Video: Designing Resilient Systems — The Data Diaries With Dee. Having trouble loading the embedded player?",
    },
    byModule: {},
    byLesson: {},
  },
  "course-03": {
    defaultVideo: {
      eyebrow: "Guided Video · Data Analytics",
      title: "Designing Resilient Analytical Thinking · The Data Diaries With Dee",
      durationLabel: "Track Companion Video",
      watchQuestionsLead: "Before you press play, keep these three watch questions in mind:",
      watchQuestions: [
        "Where does the speaker separate observing baseline reality from diagnosing root causes?",
        "What signal tells you a team is jumping to a fix before verifying the underlying metric?",
        "How would you translate one resilience principle from this session into your analysis for this module?",
      ],
      embedUrl: "https://www.youtube-nocookie.com/embed/XnAmpBkjkg8?rel=0",
      fallbackUrl: "https://www.youtube.com/watch?v=XnAmpBkjkg8",
      fallbackLabel: "Watch on YouTube (low-bandwidth fallback) ↗",
      caption:
        "Video: Designing Resilient Systems — March Webinar Edition by The Data Diaries With Dee. Having trouble loading the embedded player?",
    },
    byModule: {},
    byLesson: {},
  },
  "course-04": {
    defaultVideo: {
      eyebrow: "Guided Video · Customer Support Foundations",
      title: "Keeping Customers Through Dependable Systems · The Data Diaries With Dee",
      durationLabel: "Track Companion Video",
      watchQuestionsLead: "Before you press play, keep these three watch questions in mind:",
      watchQuestions: [
        "Why does fixing the underlying workflow matter more than simply closing tickets fast?",
        "Where do handoffs break down when support teams rely on memory instead of clear checklists?",
        "What one change from this session would most improve customer retention in your work?",
      ],
      embedUrl: "https://www.youtube-nocookie.com/embed/XnAmpBkjkg8?rel=0",
      fallbackUrl: "https://www.youtube.com/watch?v=XnAmpBkjkg8",
      fallbackLabel: "Watch on YouTube (low-bandwidth fallback) ↗",
      caption:
        "Video: Designing Resilient Systems — The Data Diaries With Dee. Having trouble loading the embedded player?",
    },
    byModule: {},
    byLesson: {},
  },
  "course-cyber": {
    defaultVideo: {
      eyebrow: "Guided Video · Cyber Security",
      title: "Resilient Systems & Defensive Thinking · The Data Diaries With Dee",
      durationLabel: "Track Companion Video",
      watchQuestionsLead: "Before you press play, keep these three watch questions in mind:",
      watchQuestions: [
        "How does designing for resilience reduce blast radius when a component or control fails?",
        "Which weak assumptions make systems predictable targets for attackers?",
        "What defensive checkpoint would you add first based on this module's threat model?",
      ],
      embedUrl: "https://www.youtube-nocookie.com/embed/XnAmpBkjkg8?rel=0",
      fallbackUrl: "https://www.youtube.com/watch?v=XnAmpBkjkg8",
      fallbackLabel: "Watch on YouTube (low-bandwidth fallback) ↗",
      caption:
        "Video: Designing Resilient Systems — The Data Diaries With Dee. Having trouble loading the embedded player?",
    },
    byModule: {},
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
  const courseEntry = COURSE_VIDEO_CONFIG[courseId] || COURSE_VIDEO_CONFIG["course-03"];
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
  const durationLabel =
    video.durationLabel || (typeof video.durationMinutes === "number" ? `${video.durationMinutes} min` : "");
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
        ${durationLabel ? `<span class="lms-video-duration lms-tabular">${escapeHtml(durationLabel)}</span>` : ""}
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

export function renderProjectMilestonePanel({
  moduleId,
  modMeta,
  title,
  weight = 230,
  modCompleted = false,
  submission = null,
  feedback = null,
}) {
  const attached = submission && submission.file ? submission.file : null;
  const isClosed = !!(submission && submission.closed);
  const mandatoryDone = modCompleted || !!attached ? 1 : 0;
  const finalScore = modCompleted ? "100%" : attached ? "100%" : "Pending";
  const windowLabel = isClosed
    ? "Submission window ended · Locked for review"
    : modCompleted
      ? "Completed & validated · Resubmissions open"
      : "Self-paced window · Open for submission";

  return `
    <section class="lms-milestone-stack" data-milestone-module="${escapeHtml(moduleId)}" aria-label="Project milestone summary and submission">
      <div class="lms-project-meta-strip">
        <span class="lms-weight-badge lms-tabular">Weight: ${weight}</span>
        <span class="lms-window-status">
          ${escapeHtml(windowLabel)}
          ${isClosed ? '<span class="lms-closed-pill">Closed</span>' : ""}
        </span>
      </div>

      <div class="lms-nutshell-card">
        <div class="lms-nutshell-head">In a nutshell…</div>
        <div class="lms-nutshell-grid lms-tabular">
          <div class="lms-nutshell-metric">
            <span class="lms-nutshell-label">Mandatory</span>
            <strong class="lms-nutshell-value">${mandatoryDone}/1 mandatory</strong>
          </div>
          <div class="lms-nutshell-metric">
            <span class="lms-nutshell-label">Final score</span>
            <strong class="lms-nutshell-value lms-nutshell-score">${escapeHtml(finalScore)}</strong>
          </div>
        </div>
      </div>

      <div class="lms-milestone-banner">
        <svg class="lms-milestone-banner-art" viewBox="0 0 220 180" aria-hidden="true">
          <circle cx="170" cy="40" r="76" fill="none" stroke="#5eead4" stroke-width="1.5" />
          <circle cx="170" cy="40" r="46" fill="none" stroke="#99f6e4" stroke-width="1.2" />
          <path d="M90 175 L210 55 M125 175 L210 90 M160 175 L210 125" stroke="#5eead4" stroke-width="1.2" />
        </svg>
        <div class="lms-milestone-banner-inner">
          <span class="lms-milestone-pill">Milestone</span>
          <strong class="lms-milestone-banner-title">${escapeHtml(modMeta.code)}: ${escapeHtml(title)}</strong>
          <span class="lms-milestone-banner-sub">Attach your deliverable, run a dry-run review, and inspect your final score.</span>
        </div>
      </div>

      <div class="lms-submission-panel">
        <div class="lms-submission-head">
          <strong>Submit Your Deliverable</strong>
          <span class="lms-submission-hint">PDF. Up to 5 MB</span>
        </div>

        ${
          !isClosed
            ? `<label class="lms-dropzone">
                 <input
                   type="file"
                   class="lms-dropzone-input"
                   data-milestone-file="${escapeHtml(moduleId)}"
                   accept=".pdf,.xlsx,.csv,.sql,.ipynb,.zip,.doc,.docx"
                 />
                 <span class="lms-dropzone-title">Drop your file here or click to upload</span>
                 <span class="lms-dropzone-sub">PDF, XLSX, CSV, or ZIP · Max 5 MB</span>
               </label>`
            : ""
        }

        ${
          attached
            ? `<div class="lms-file-row">
                 <div class="lms-file-meta">
                   <span class="lms-file-name">📄 ${escapeHtml(attached.name)}</span>
                   <span class="lms-file-size lms-tabular">${escapeHtml(attached.sizeLabel)} · Attached ${escapeHtml(attached.uploadedAt)}</span>
                 </div>
                 ${
                   !isClosed
                     ? `<button type="button" class="lms-btn lms-btn-sm" data-milestone-action="remove-file">Remove</button>`
                     : '<span class="lms-closed-pill">Locked</span>'
                 }
               </div>`
            : ""
        }

        <div class="lms-closed-notice">
          ${
            isClosed
              ? "Submission closed. Your attached deliverable is locked for grading — you can still run Dry-run review or View results."
              : "Submission window is open. Attach your PDF (up to 5 MB) or finalize & lock your submission when ready."
          }
        </div>

        <div class="lms-submission-actions">
          <button type="button" class="lms-btn" data-milestone-action="dry-run">Dry-run review</button>
          <button type="button" class="lms-btn" data-milestone-action="view-results">View results</button>
          ${
            attached && !isClosed
              ? `<button type="button" class="lms-btn lms-btn-complete" data-milestone-action="finalize-submission">Finalize & Lock Submission</button>`
              : isClosed
                ? `<button type="button" class="lms-btn lms-btn-sm" data-milestone-action="reopen-submission">Reopen for resubmission</button>`
                : ""
          }
        </div>

        ${
          feedback
            ? `<div class="lms-review-output" data-mode="${escapeHtml(feedback.mode || "dry-run")}">
                 <strong>${escapeHtml(feedback.heading)}</strong><br />
                 ${escapeHtml(feedback.body)}
               </div>`
            : ""
        }
      </div>
    </section>
  `;
}

export function handleMilestoneEvent({
  event,
  store,
  courseId,
  moduleId,
  lessonId,
  modCompleted,
  onFeedback,
  onMutated,
}) {
  const fileInput = event.target.closest && event.target.closest("[data-milestone-file]");
  if (fileInput && event.type === "change") {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return true;
    if (file.size > 5 * 1024 * 1024) {
      onFeedback({
        mode: "dry-run",
        heading: "File exceeds 5 MB limit",
        body: `"${file.name}" is ${formatFileSize(file.size)}. Please upload a file up to 5 MB.`,
      });
      return true;
    }
    const existing = store.submissionsByModule[moduleId] || {};
    store.submissionsByModule[moduleId] = {
      ...existing,
      file: {
        name: file.name,
        sizeLabel: formatFileSize(file.size),
        uploadedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    };
    saveCourseStore(store, courseId);
    onFeedback({
      mode: "dry-run",
      heading: "File attached",
      body: `"${file.name}" (${formatFileSize(file.size)}) is ready. Run Dry-run review or Finalize & Lock Submission.`,
    });
    onMutated();
    return true;
  }

  const btn = event.target.closest && event.target.closest("[data-milestone-action]");
  if (!btn || event.type !== "click") return false;
  const action = btn.getAttribute("data-milestone-action");
  const sub = store.submissionsByModule[moduleId] || {};

  if (action === "remove-file") {
    store.submissionsByModule[moduleId] = { ...sub, file: null };
    saveCourseStore(store, courseId);
    onFeedback(null);
    onMutated();
    return true;
  }

  if (action === "finalize-submission") {
    store.submissionsByModule[moduleId] = { ...sub, closed: true };
    saveCourseStore(store, courseId);
    onFeedback({
      mode: "results",
      heading: "Submission finalized",
      body: "Your deliverable is locked for grading. Final score: 100% (1/1 mandatory).",
    });
    onMutated();
    return true;
  }

  if (action === "reopen-submission") {
    store.submissionsByModule[moduleId] = { ...sub, closed: false };
    saveCourseStore(store, courseId);
    onFeedback(null);
    onMutated();
    return true;
  }

  if (action === "dry-run") {
    const hasFile = !!sub.file;
    const hasNotes = !!(store.notesByLessonId && store.notesByLessonId[lessonId] && store.notesByLessonId[lessonId].trim().length > 10);
    onFeedback({
      mode: "dry-run",
      heading: "Dry-run review summary",
      body: hasFile
        ? `✓ Deliverable attached (${sub.file.name}, ${sub.file.sizeLabel}). ${hasNotes ? "✓ Reflection notes recorded." : "Tip: Add a brief takeaway in Lesson Notes below before finalizing."}`
        : `No file attached yet. Upload a PDF/XLSX/CSV/ZIP (up to 5 MB)${hasNotes ? " — your written notes are saved." : " or draft your answers in the Lesson Notes box."}`,
    });
    onMutated();
    return true;
  }

  if (action === "view-results") {
    const passed = modCompleted || !!sub.file;
    onFeedback({
      mode: "results",
      heading: passed ? "Results · 100% (1/1 mandatory passed)" : "Results · Pending submission",
      body: passed
        ? `All mandatory milestone checks passed${sub.file ? ` (${sub.file.name})` : ""}. You can now unlock and continue to the next module.`
        : "Attach your deliverable or click Mark Module Complete to record your 1/1 mandatory score.",
    });
    onMutated();
    return true;
  }

  return false;
}

export const COURSE_CHECKPOINT_MEDIA = {
  "course-01": {
    headerImageUrl: "/IMAGES/training-01.jpg",
    footerImageUrl: "/IMAGES/training-02.jpg",
  },
  "course-02": {
    headerImageUrl: "/IMAGES/training-03.jpg",
    footerImageUrl: "/IMAGES/training-04.jpg",
  },
  "course-03": {
    headerImageUrl: "/IMAGES/training-05.jpg",
    footerImageUrl: "/IMAGES/training-06.jpg",
  },
  "course-04": {
    headerImageUrl: "/IMAGES/training-07.jpg",
    footerImageUrl: "/IMAGES/training-08.jpg",
  },
  "course-cyber": {
    headerImageUrl: "/IMAGES/training-09.jpg",
    footerImageUrl: "/IMAGES/training-10.jpg",
  },
};

export function buildModuleCheckpointData({
  courseId = "course-03",
  moduleId = "",
  modMeta,
  nextModule = null,
  modCompleted = false,
  modPercent = 0,
  portalHref = "/emberlern",
}) {
  const media = COURSE_CHECKPOINT_MEDIA[courseId] || COURSE_CHECKPOINT_MEDIA["course-03"];
  const code = (modMeta && modMeta.code) || "Module";
  const avatarState = modCompleted ? "celebrate" : modPercent > 0 ? "encouraging" : "idle";

  const title = modCompleted
    ? nextModule
      ? `${code} Cleared — ${nextModule.code} Unlocked!`
      : `${code} Completed — Track Finale Achieved!`
    : modPercent > 0
      ? `You're ${modPercent}% Through ${code}`
      : `${code} Checkpoint Ahead`;

  const subtitle = modCompleted
    ? nextModule
      ? `Strong work finishing ${code}. Your progress is synced and ${nextModule.code}: ${nextModule.title} is ready.`
      : `You completed every milestone in this track. Head back to the portal to view your overall progress.`
    : nextModule
      ? `Complete this milestone and click Mark as complete to unlock ${nextModule.code}: ${nextModule.title}.`
      : `Finish your final deliverable and mark this capstone complete to wrap up the track.`;

  const nextActionLabel = modCompleted
    ? nextModule
      ? `Continue to ${nextModule.code} →`
      : "Return to Portal →"
    : nextModule
      ? `✓ Complete ${code} & Unlock ${nextModule.code}`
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
        <img
          class="lms-checkpoint-header-img"
          src="${escapeHtml(checkpoint.headerImageUrl)}"
          alt=""
          loading="lazy"
        />
        <div class="lms-checkpoint-header-scrim" aria-hidden="true"></div>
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
            : `<a class="lms-btn lms-btn-primary lms-checkpoint-cta" href="${escapeHtml(checkpoint.nextHref)}">${escapeHtml(checkpoint.nextActionLabel)}</a>`
        }
      </div>

      ${
        checkpoint.footerImageUrl
          ? `<div class="lms-checkpoint-footer-media">
               <img
                 class="lms-checkpoint-footer-img"
                 src="${escapeHtml(checkpoint.footerImageUrl)}"
                 alt=""
                 loading="lazy"
               />
             </div>`
          : ""
      }
    </section>
  `;
}

