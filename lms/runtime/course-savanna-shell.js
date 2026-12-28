/* ==========================================================================
   Data Diaries With Dee — Universal Savanna LMS Shell (All Courses)
   Powers Course 01, Course 02, Course 03 (Modules 02–10 + Capstone),
   Course 04, and Cyber Security with unified Savanna UI, cross-page sync,
   and sequential module unlocking while preserving 100% of lesson content.
   ========================================================================== */

import {
  applyCourseTheme,
  buildModuleCheckpointData,
  detectCourseIdFromModuleId,
  escapeHtml,
  getAdjacentModules,
  getAvatarInitials,
  getCourseConfig,
  getCourseSummary,
  getModuleMeta,
  getStorageKey,
  handleMilestoneEvent,
  isModuleCompleted,
  isModuleUnlocked,
  loadCourseStore,
  celebrateModuleComplete,
  markModuleCompletedAndUnlockNext,
  renderAppIconRail,
  renderContextHeader,
  renderDeadlineCallout,
  renderInstructionBanner,
  renderMobileRailLinks,
  renderModuleCheckpointCard,
  renderReferencesAccordion,
  renderVideoEmbedCard,
  resolveLessonVideo,
  saveCourseStore,
} from "./course-sync.js";
import { layoutLesson } from "./lesson-layout.js";
import { layoutMilestone, rememberOpenBars, renderMilestonePage } from "./milestone-page.js";

function detectModuleId() {
  const path = window.location.pathname.replace(/\.html$/, "").replace(/^\/+/, "");
  return path || "course-03-module-02";
}

function initUniversalSavannaModule() {
  const moduleId = detectModuleId();
  const courseId = detectCourseIdFromModuleId(moduleId);
  applyCourseTheme(courseId);
  const courseConfig = getCourseConfig(courseId);
  const storageKey = getStorageKey(courseId);
  const modMeta = getModuleMeta(moduleId, courseId);
  const { prevModule, nextModule } = getAdjacentModules(moduleId, courseId);

  const rawSections = Array.from(document.querySelectorAll("section.lesson, section.drill-sec"));
  if (!rawSections.length) return;

  const isCapstone = moduleId.endsWith("-capstone");
  const headerEl = document.querySelector("header.head");
  const standfirst = headerEl?.querySelector(".standfirst")?.textContent?.trim() || "";

  const lessons = rawSections.map((sec, idx) => {
    const rawId = sec.id || `l${idx + 1}`;
    const anchor = `#${rawId}`;
    const h2 = sec.querySelector("h2");
    const numEl = sec.querySelector(".lesson-num b");
    const timeEl = sec.querySelector(".lesson-num .label");
    const isDrill = sec.classList.contains("drill-sec") || rawId === "drill";
    const title = h2 ? h2.textContent.trim() : numEl ? numEl.textContent.trim() : `Lesson ${idx + 1}`;
    const code = numEl ? numEl.textContent.trim() : isDrill ? "Drill" : `Lesson ${idx + 1}`;
    const duration = timeEl ? timeEl.textContent.trim() : "10 min";
    const flowNode = sec.querySelector(".flow") || sec;
    const inlineRefs = Array.from(flowNode.querySelectorAll('a[href^="http"]'))
      .slice(0, 4)
      .map((a) => ({
        title: (a.textContent || "").trim() || a.getAttribute("href"),
        source: "Lesson Link",
        url: a.getAttribute("href"),
        note: "",
      }));

    const lessonId = `${moduleId}-${rawId}`;
    const video = resolveLessonVideo({
      courseId,
      moduleId,
      lessonId,
      lessonCode: code,
      lessonTitle: title,
      order: idx + 1,
      isDrill,
      htmlVideoId: sec.getAttribute("data-video-id") || sec.getAttribute("data-video-url") || "",
      htmlVideoTitle: sec.getAttribute("data-video-title") || "",
    });

    return {
      id: lessonId,
      anchor,
      rawId,
      order: idx + 1,
      code,
      title,
      duration,
      isDrill,
      video,
      inlineRefs,
      contentHtml: isDrill || isCapstone ? layoutMilestone(flowNode, { keepOpen: isDrill }) : layoutLesson(flowNode),
    };
  });

  // Hide legacy static chrome cleanly
  const topStrip = document.body.firstElementChild;
  if (topStrip && topStrip.tagName === "DIV" && /Emberlern|Data Diaries/i.test(topStrip.textContent || "") && (topStrip.textContent || "").length < 180) {
    topStrip.style.display = "none";
  }
  if (headerEl) headerEl.style.display = "none";
  rawSections.forEach((s) => {
    s.style.display = "none";
  });
  const legacyFooter = document.querySelector("footer");
  if (legacyFooter) legacyFooter.style.display = "none";

  const root = document.createElement("div");
  root.id = "savanna-lms-root";
  document.body.insertBefore(root, document.body.firstChild);

  let store = loadCourseStore(courseId);
  const lessonIds = lessons.map((l) => l.id);

  function getCompletedLessonIds() {
    return Array.isArray(store.completedLessonsByModule[moduleId])
      ? store.completedLessonsByModule[moduleId]
      : [];
  }

  function setCompletedLessonIds(ids) {
    store.completedLessonsByModule[moduleId] = [...new Set(ids)];
    saveCourseStore(store, courseId);
  }

  function findByAnchor(anchor) {
    return lessons.find((l) => l.anchor === anchor) || null;
  }

  const initialLesson =
    findByAnchor(window.location.hash) ||
    findByAnchor(store.lastVisitedByModule[moduleId]) ||
    lessons[0];

  const coreLessons = lessons.filter((l) => !l.isDrill);
  const milestoneLessons = lessons.filter((l) => l.isDrill);
  const subGroups =
    milestoneLessons.length && coreLessons.length
      ? [
          {
            id: `${moduleId}-core`,
            title: "Core Lessons",
            lessons: coreLessons,
          },
          {
            id: `${moduleId}-milestone`,
            title: `${modMeta.code} Test and Milestone`,
            lessons: milestoneLessons,
          },
        ]
      : null;

  const state = {
    activeLessonId: initialLesson.id,
    sidebarModuleOpen: true,
    openSubGroups: subGroups
      ? Object.fromEntries(subGroups.map((g) => [g.id, true]))
      : {},
    openReferencesByLessonId: {},
    mobileMenuOpen: false,
    milestoneFeedback: null,
  };

  function getProgressMetrics() {
    const doneIds = getCompletedLessonIds();
    const doneCount = lessons.filter((l) => doneIds.includes(l.id)).length;
    const modPercent = Math.round((doneCount / lessons.length) * 100);
    const course = getCourseSummary(store, courseId);
    return { doneCount, totalLessons: lessons.length, modPercent, ...course };
  }

  function resolveStatus(lessonId) {
    if (lessonId === state.activeLessonId) return "active";
    if (getCompletedLessonIds().includes(lessonId)) return "completed";
    return "upcoming";
  }

  function renderNextModuleCard(modCompleted) {
    if (!nextModule) {
      return `
        <div class="lms-next-module-card" data-unlocked="true">
          <span class="lms-next-mod-eyebrow">Course Finale</span>
          <strong class="lms-next-mod-title">You reached the Capstone!</strong>
          <p class="lms-next-mod-copy">Mark this capstone complete to finish ${escapeHtml(courseConfig.codeLabel)}.</p>
          <a class="lms-btn lms-btn-primary lms-btn-full" href="${courseConfig.portalHref}">Return to Portal →</a>
        </div>
      `;
    }
    const unlocked = modCompleted || isModuleUnlocked(store, nextModule.id, courseId);
    if (unlocked) {
      return `
        <div class="lms-next-module-card" data-unlocked="true">
          <span class="lms-next-mod-eyebrow">✓ Unlocked Next</span>
          <strong class="lms-next-mod-title">${escapeHtml(nextModule.code)}: ${escapeHtml(nextModule.title)}</strong>
          <a class="lms-btn lms-btn-primary lms-btn-full" href="${nextModule.href}">Continue to ${escapeHtml(nextModule.code)} →</a>
        </div>
      `;
    }
    return `
      <div class="lms-next-module-card" data-unlocked="false">
        <span class="lms-next-mod-eyebrow">🔒 Locked · Next Up</span>
        <strong class="lms-next-mod-title">${escapeHtml(nextModule.code)}: ${escapeHtml(nextModule.title)}</strong>
        <p class="lms-next-mod-copy">Complete ${escapeHtml(modMeta.code)} to unlock ${escapeHtml(nextModule.code)}.</p>
        <button type="button" class="lms-btn lms-btn-complete lms-btn-full" data-pager-action="complete-module">✓ Mark ${escapeHtml(modMeta.code)} Complete</button>
      </div>
    `;
  }

  function renderLockedGate() {
    const firstMod = courseConfig.modules[0];
    return `
      <section class="lms-locked-gate" role="region" aria-label="Module locked">
        <span class="lms-locked-icon" aria-hidden="true">🔒</span>
        <h1>${escapeHtml(modMeta.code)}: ${escapeHtml(modMeta.title)} is locked</h1>
        <p>
          Complete <strong>${escapeHtml(prevModule ? `${prevModule.code}: ${prevModule.title}` : "the previous module")}</strong>
          and click <strong>Mark Module Complete</strong> to unlock this module and keep your course progress in sync.
        </p>
        <div class="lms-locked-actions">
          <a class="lms-btn lms-btn-primary" href="${prevModule ? prevModule.href : firstMod.href}">
            ← Go to ${escapeHtml(prevModule ? prevModule.code : firstMod.code)}
          </a>
          <a class="lms-btn" href="${courseConfig.portalHref}">Back to Portal</a>
        </div>
      </section>
    `;
  }

  function renderReadingPage(lesson, modCompleted, metrics) {
    return `
      ${renderContextHeader({
        courseConfig,
        modMeta,
        modPercent: metrics.modPercent,
        completedModulesCount: metrics.completedModulesCount,
        totalModules: metrics.totalModules,
        modCompleted,
      })}

      <header class="lms-editorial-header">
        <div class="lms-editorial-kicker">
          <span>${escapeHtml(courseConfig.codeLabel.toUpperCase())} · ${escapeHtml(modMeta.code.toUpperCase())} · ${escapeHtml(lesson.code.toUpperCase())}</span>
          <span class="lms-anchor-tag lms-tabular">${escapeHtml(lesson.anchor)} · ${escapeHtml(lesson.duration)}</span>
        </div>
        <h1 class="lms-editorial-h1">${escapeHtml(lesson.title)}</h1>
      </header>

      ${renderInstructionBanner({
        eyebrow: `${modMeta.code} · ${lesson.code}`,
        title: `${lesson.code}: ${lesson.title}`,
        subtitle: standfirst || `Complete this lesson and mark ${modMeta.code} complete to unlock the next module.`,
        avatarText: modMeta.code.replace("Module ", "M"),
        actionLabel: "Jump to notes ↓",
        targetId: `reflection-${lesson.id}`,
      })}

      ${renderDeadlineCallout({
        label: "Lesson Progress & Sync",
        rules: [
          `**Anchor:** \`${lesson.anchor}\` · **Estimated:** ${lesson.duration}.`,
          nextModule
            ? `**Sequential unlock:** Click **Mark ${modMeta.code} Complete** at the end of this module to unlock **${nextModule.code}: ${nextModule.title}**.`
            : `**Course finale:** Completing this capstone finishes **${courseConfig.courseTitle}**.`,
        ],
      })}

      ${lesson.video ? renderVideoEmbedCard(lesson.video) : ""}

      <section class="lms-editorial-body">
        ${lesson.contentHtml}
      </section>
    `;
  }

  function render() {
    const restoreOpenBars = rememberOpenBars(root);
    store = loadCourseStore(courseId);
    const unlocked = isModuleUnlocked(store, moduleId, courseId);
    const modCompleted = isModuleCompleted(store, moduleId);
    const lesson = lessons.find((l) => l.id === state.activeLessonId) || lessons[0];
    const lessonIdx = lessons.findIndex((l) => l.id === lesson.id);
    const prevLesson = lessonIdx > 0 ? lessons[lessonIdx - 1] : null;
    const nextLesson = lessonIdx < lessons.length - 1 ? lessons[lessonIdx + 1] : null;
    const metrics = getProgressMetrics();
    const isLessonDone = getCompletedLessonIds().includes(lesson.id);
    const noteValue = store.notesByLessonId[lesson.id] || "";
    const nextUnlocked = nextModule ? modCompleted || isModuleUnlocked(store, nextModule.id, courseId) : false;

    const anchorSentinels = lessons
      .map((l) => `<span id="${escapeHtml(l.rawId)}" class="lms-anchor-sentinel" aria-hidden="true"></span>`)
      .join("");

    const isMilestone = isCapstone || lesson.isDrill;
    const activeRailId = isCapstone ? "projects" : lesson.isDrill ? "planning" : "courses";

    const mainContentHtml = !unlocked
      ? renderLockedGate()
      : `
        ${anchorSentinels}
        <article class="lms-reading-column"${isMilestone ? " data-milestone" : ""} data-active-lesson="${escapeHtml(lesson.anchor)}">
          ${
            isMilestone
              ? renderMilestonePage({
                  moduleId,
                  modMeta,
                  heading: isCapstone
                    ? /capstone/i.test(modMeta.title) ? `${modMeta.title} Project` : `${courseConfig.codeLabel} Capstone Project: ${modMeta.title}`
                    : `${modMeta.code} Milestone: ${lesson.title}`,
                  taskLabel: isCapstone && lessons.length > 1 ? `Part ${lessonIdx + 1} of ${lessons.length}: ${lesson.code}` : isCapstone ? "Capstone task" : lesson.code,
                  guideTitle: isCapstone && lessons.length > 1 ? lesson.title : `How to complete this ${isCapstone ? "capstone" : "milestone"}`,
                  duration: isCapstone ? "" : lesson.duration,
                  weight: isCapstone ? 230 : 150,
                  nextModule,
                  modCompleted,
                  submission: store.submissionsByModule[moduleId] || null,
                  feedback: state.milestoneFeedback,
                  contentHtml: `${lesson.video ? renderVideoEmbedCard(lesson.video) : ""}${lesson.contentHtml}`,
                  showSubmission: !nextLesson,
                })
              : renderReadingPage(lesson, modCompleted, metrics)
          }

          <section class="lms-reflection" aria-labelledby="reflection-${escapeHtml(lesson.id)}">
            <h2 class="lms-reflection-title" id="reflection-${escapeHtml(lesson.id)}">Ask Yourself · Lesson Notes</h2>
            <div class="lms-note-box">
              <label class="lms-note-label" for="note-${escapeHtml(lesson.id)}">
                <span>Your Key Takeaway</span>
                <span class="lms-note-saved" id="note-status-${escapeHtml(lesson.id)}">${noteValue ? "Saved locally" : "Auto-saves across sessions"}</span>
              </label>
              <textarea
                id="note-${escapeHtml(lesson.id)}"
                class="lms-note-textarea"
                data-note-lesson="${escapeHtml(lesson.id)}"
                placeholder="Write your takeaway, question, or draft answer for this lesson..."
              >${escapeHtml(noteValue)}</textarea>
            </div>
          </section>

          ${renderReferencesAccordion({
            lessonId: lesson.id,
            title: "References",
            items: [
              ...(lesson.inlineRefs || []),
              ...(Array.isArray(courseConfig.references) ? courseConfig.references : []),
            ],
            isOpen: !!state.openReferencesByLessonId[lesson.id],
          })}

          ${
            !nextLesson
              ? renderModuleCheckpointCard(
                  buildModuleCheckpointData({
                    courseId,
                    moduleId,
                    modMeta,
                    nextModule,
                    modCompleted,
                    modPercent: metrics.modPercent,
                    portalHref: courseConfig.portalHref,
                  }),
                )
              : ""
          }

          <nav class="lms-pager" aria-label="Lesson navigation">
            ${
              nextLesson
                ? `<div class="lms-next-preview">
                     <div class="lms-next-preview-meta">
                       <span class="lms-next-preview-eyebrow">Up Next in ${escapeHtml(modMeta.code)}</span>
                       <span class="lms-next-preview-title">${escapeHtml(nextLesson.title)}</span>
                     </div>
                     <button type="button" class="lms-btn lms-btn-primary" data-pager-action="next">Continue →</button>
                   </div>`
                : nextModule
                  ? `<div class="lms-next-preview" data-module-unlock="${nextUnlocked ? "unlocked" : "locked"}">
                       <div class="lms-next-preview-meta">
                         <span class="lms-next-preview-eyebrow">${nextUnlocked ? "✓ Next Module Unlocked" : `🔒 Finish ${escapeHtml(modMeta.code)} to Unlock Next`}</span>
                         <span class="lms-next-preview-title">${escapeHtml(nextModule.code)}: ${escapeHtml(nextModule.title)}</span>
                       </div>
                       ${
                         nextUnlocked
                           ? `<a class="lms-btn lms-btn-primary" href="${nextModule.href}">Start ${escapeHtml(nextModule.code)} →</a>`
                           : `<button type="button" class="lms-btn lms-btn-complete" data-pager-action="complete-module">✓ Complete ${escapeHtml(modMeta.code)} & Unlock ${escapeHtml(nextModule.code)}</button>`
                       }
                     </div>`
                  : `<div class="lms-next-preview">
                       <div class="lms-next-preview-meta">
                         <span class="lms-next-preview-eyebrow">Course Finale</span>
                         <span class="lms-next-preview-title">Mark Capstone Complete</span>
                       </div>
                       <button type="button" class="lms-btn lms-btn-complete" data-pager-action="complete-module" data-completed="${modCompleted ? "true" : "false"}">
                         ${modCompleted ? "✓ Course Completed" : "✓ Complete Capstone"}
                       </button>
                     </div>`
            }

            <div class="lms-footer-ribbon" aria-hidden="true"></div>
            <div class="lms-pager-controls">
              <button type="button" class="lms-btn lms-btn-back" data-pager-action="prev" ${prevLesson ? "" : "disabled"}>« Back</button>

              <div class="lms-pager-right-actions">
                ${
                  !nextLesson
                    ? `<button type="button" class="lms-btn lms-btn-complete-crimson" data-pager-action="complete-module" data-completed="${modCompleted ? "true" : "false"}" aria-pressed="${modCompleted ? "true" : "false"}">
                         ${modCompleted ? `✓ ${escapeHtml(modMeta.code)} Completed` : "✓ Mark as complete"}
                       </button>`
                    : `<button type="button" class="lms-btn lms-btn-complete-crimson" data-pager-action="toggle-complete" data-completed="${isLessonDone ? "true" : "false"}" aria-pressed="${isLessonDone ? "true" : "false"}">
                         ${isLessonDone ? "✓ Completed" : "✓ Mark as complete"}
                       </button>`
                }

                ${
                  nextLesson
                    ? `<button type="button" class="lms-btn lms-btn-next" data-pager-action="next">Next »</button>`
                    : nextModule
                      ? `<button type="button" class="lms-btn lms-btn-next" data-pager-action="next-module" ${nextUnlocked ? "" : "disabled"}>
                           ${nextUnlocked ? `${escapeHtml(nextModule.code)} »` : `🔒 ${escapeHtml(nextModule.code)}`}
                         </button>`
                      : `<a class="lms-btn lms-btn-next" href="${courseConfig.portalHref}">Portal »</a>`
                }
              </div>
            </div>
          </nav>
        </article>
      `;

    root.innerHTML = `
      <header class="lms-topbar" role="banner">
        <div class="lms-topbar-inner">
          <div class="lms-topbar-left">
            <button
              type="button"
              class="lms-mobile-toggle"
              data-mobile-toggle="true"
              aria-label="Toggle course navigation"
              aria-expanded="${state.mobileMenuOpen ? "true" : "false"}"
            >☰</button>
            <div class="lms-brand-block">
              <div class="lms-track-eyebrow">
                <a href="${courseConfig.portalHref}">← Portal</a>
                <span>·</span>
                <span>${escapeHtml(modMeta.code)} of ${metrics.totalModules}</span>
              </div>
              <div class="lms-course-title-row">
                <span class="lms-course-title">${escapeHtml(courseConfig.courseTitle)}</span>
                <span class="lms-status-pill">${modCompleted ? "Completed" : escapeHtml(modMeta.code)}</span>
              </div>
            </div>
          </div>

          <div class="lms-topbar-progress" aria-label="Course and module completion progress">
            <div class="lms-progress-meta lms-tabular">
              <span>${escapeHtml(modMeta.code)}: <strong>${metrics.modPercent}%</strong> (${metrics.doneCount}/${metrics.totalLessons})</span>
              <span class="lms-progress-target">Course: ${metrics.completedModulesCount}/${metrics.totalModules}</span>
            </div>
            <div class="lms-progress-track" role="progressbar" aria-valuenow="${metrics.modPercent}" aria-valuemin="0" aria-valuemax="100">
              <div class="lms-progress-fill" style="width:${metrics.modPercent}%"></div>
            </div>
          </div>

          <div class="lms-topbar-right">
            <span class="lms-xp-badge lms-tabular">
              <span class="lms-xp-dot" aria-hidden="true"></span>
              ${metrics.earnedCourseXp} pts
            </span>
            <a id="dd-nav" class="lms-auth-link" href="${window.DD && window.DD.user ? "/account" : "/login"}">
              ${window.DD && window.DD.user ? "My courses" : "Sign in"}
            </a>
            <a class="lms-avatar-pill" href="${window.DD && window.DD.user ? "/account" : "/login"}" title="Account">
              ${escapeHtml(getAvatarInitials())}
            </a>
          </div>
        </div>
      </header>

      <div class="lms-backdrop" data-open="${state.mobileMenuOpen ? "true" : "false"}" data-close-mobile="true"></div>

      <div class="lms-shell">
        <aside class="lms-sidebar" data-mobile-open="${state.mobileMenuOpen ? "true" : "false"}" aria-label="Module lessons">
          <div class="lms-sidebar-heading">
            <span>${escapeHtml(modMeta.code)} Outline</span>
            <button type="button" class="lms-sidebar-close" data-close-mobile="true" aria-label="Close navigation">×</button>
          </div>

          ${
            prevModule
              ? `<a class="lms-prev-module-link" href="${prevModule.href}">← ${escapeHtml(prevModule.code)}: ${escapeHtml(prevModule.title)}</a>`
              : ""
          }

          <div class="lms-module-group" data-open="${state.sidebarModuleOpen ? "true" : "false"}">
            <button type="button" class="lms-module-trigger" data-toggle-module="true" aria-expanded="${state.sidebarModuleOpen ? "true" : "false"}">
              <span class="lms-module-trigger-meta">
                <span class="lms-module-code">${escapeHtml(modMeta.code)}</span>
                <span class="lms-module-name">${escapeHtml(modMeta.title)}</span>
              </span>
              <span class="lms-module-chevron" aria-hidden="true">▾</span>
            </button>
            ${
              subGroups
                ? `<div class="lms-subgroups-wrap">
                    ${subGroups
                      .map((g) => {
                        const isOpen = state.openSubGroups[g.id] !== false;
                        return `
                          <div class="lms-subgroup" data-open="${isOpen ? "true" : "false"}">
                            <button type="button" class="lms-subgroup-trigger" data-toggle-subgroup="${escapeHtml(g.id)}" aria-expanded="${isOpen ? "true" : "false"}">
                              <span>${escapeHtml(g.title)}</span>
                              <span class="lms-subgroup-chevron" aria-hidden="true">▾</span>
                            </button>
                            <ul class="lms-subgroup-list">
                              ${g.lessons
                                .map((l) => {
                                  const status = resolveStatus(l.id);
                                  const isDone = getCompletedLessonIds().includes(l.id);
                                  const icon = status === "completed" || isDone ? "✓" : "";
                                  return `
                                    <li>
                                      <button
                                        type="button"
                                        class="lms-lesson-item"
                                        data-status="${status}"
                                        data-completed="${isDone ? "true" : "false"}"
                                        data-select-lesson="${escapeHtml(l.id)}"
                                        data-select-anchor="${escapeHtml(l.anchor)}"
                                        ${status === "active" ? 'aria-current="page"' : ""}
                                      >
                                        <span class="lms-lesson-state-icon" aria-hidden="true">${icon}</span>
                                        <span class="lms-lesson-item-text">
                                          <span>${escapeHtml(l.title)}</span>
                                          <span class="lms-lesson-item-meta lms-tabular">${escapeHtml(l.code)} · ${escapeHtml(l.duration)}</span>
                                        </span>
                                      </button>
                                    </li>`;
                                })
                                .join("")}
                            </ul>
                          </div>
                        `;
                      })
                      .join("")}
                  </div>`
                : `<ul class="lms-lesson-list">
                    ${lessons
                      .map((l) => {
                        const status = resolveStatus(l.id);
                        const isDone = getCompletedLessonIds().includes(l.id);
                        const icon = status === "completed" || isDone ? "✓" : "";
                        return `
                          <li>
                            <button
                              type="button"
                              class="lms-lesson-item"
                              data-status="${status}"
                              data-completed="${isDone ? "true" : "false"}"
                              data-select-lesson="${escapeHtml(l.id)}"
                              data-select-anchor="${escapeHtml(l.anchor)}"
                              ${status === "active" ? 'aria-current="page"' : ""}
                            >
                              <span class="lms-lesson-state-icon" aria-hidden="true">${icon}</span>
                              <span class="lms-lesson-item-text">
                                <span>${escapeHtml(l.title)}</span>
                                <span class="lms-lesson-item-meta lms-tabular">${escapeHtml(l.code)} · ${escapeHtml(l.duration)}</span>
                              </span>
                            </button>
                          </li>`;
                      })
                      .join("")}
                  </ul>`
            }
          </div>

          ${renderNextModuleCard(modCompleted)}
        </aside>

        <main class="lms-main">
          ${mainContentHtml}
        </main>
      </div>
    `;
    restoreOpenBars();
  }

  function navigateToLesson(lessonId, anchor, scrollToTop = true) {
    const target = lessons.find((l) => l.id === lessonId || l.anchor === anchor);
    if (!target) return;
    state.activeLessonId = target.id;
    state.mobileMenuOpen = false;
    store.lastVisitedByModule[moduleId] = target.anchor;
    saveCourseStore(store, courseId);

    if (window.location.hash !== target.anchor && window.history?.pushState) {
      window.history.pushState(null, "", target.anchor);
    }
    render();
    if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  root.addEventListener("change", (event) => {
    const current = lessons.find((l) => l.id === state.activeLessonId) || lessons[0];
    handleMilestoneEvent({
      event,
      store,
      courseId,
      moduleId,
      lessonId: current.id,
      modCompleted: isModuleCompleted(store, moduleId),
      onFeedback: (fb) => {
        state.milestoneFeedback = fb;
      },
      onMutated: () => render(),
    });
  });

  root.addEventListener("click", (event) => {
    const currentLesson = lessons.find((l) => l.id === state.activeLessonId) || lessons[0];
    if (
      handleMilestoneEvent({
        event,
        store,
        courseId,
        moduleId,
        lessonId: currentLesson.id,
        modCompleted: isModuleCompleted(store, moduleId),
        onFeedback: (fb) => {
          state.milestoneFeedback = fb;
        },
        onMutated: () => render(),
      })
    ) {
      return;
    }

    const el = event.target.closest(
      "[data-select-lesson], [data-toggle-module], [data-toggle-subgroup], [data-toggle-references], [data-mobile-toggle], [data-close-mobile], [data-pager-action]",
    );
    if (!el) return;

    if (el.hasAttribute("data-mobile-toggle")) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
      return;
    }
    if (el.hasAttribute("data-close-mobile")) {
      state.mobileMenuOpen = false;
      render();
      return;
    }
    if (el.hasAttribute("data-toggle-module")) {
      state.sidebarModuleOpen = !state.sidebarModuleOpen;
      render();
      return;
    }
    if (el.hasAttribute("data-toggle-subgroup")) {
      const groupId = el.getAttribute("data-toggle-subgroup");
      state.openSubGroups[groupId] = state.openSubGroups[groupId] === false;
      render();
      return;
    }
    if (el.hasAttribute("data-toggle-references")) {
      const lessonId = el.getAttribute("data-toggle-references");
      state.openReferencesByLessonId[lessonId] = !state.openReferencesByLessonId[lessonId];
      render();
      return;
    }
    if (el.hasAttribute("data-select-lesson")) {
      navigateToLesson(el.getAttribute("data-select-lesson"), el.getAttribute("data-select-anchor"), true);
      return;
    }

    if (el.hasAttribute("data-pager-action")) {
      const action = el.getAttribute("data-pager-action");
      const idx = lessons.findIndex((l) => l.id === state.activeLessonId);
      const current = lessons[idx] || lessons[0];

      if (action === "toggle-complete") {
        const done = getCompletedLessonIds();
        if (done.includes(current.id)) {
          setCompletedLessonIds(done.filter((id) => id !== current.id));
        } else {
          setCompletedLessonIds([...done, current.id]);
          window.DDMotion?.celebrate({ small: true, x: event.clientX || undefined, y: event.clientY || undefined });
        }
        render();
        return;
      }

      if (action === "complete-module") {
        const firstTime = !isModuleCompleted(store, moduleId);
        markModuleCompletedAndUnlockNext(store, moduleId, lessonIds, courseId);
        render();
        if (firstTime) celebrateModuleComplete(modMeta, nextModule);
        return;
      }

      if (action === "next" && idx < lessons.length - 1) {
        const done = getCompletedLessonIds();
        if (!done.includes(current.id)) setCompletedLessonIds([...done, current.id]);
        const nextL = lessons[idx + 1];
        navigateToLesson(nextL.id, nextL.anchor, true);
        return;
      }

      if (action === "prev" && idx > 0) {
        const prevL = lessons[idx - 1];
        navigateToLesson(prevL.id, prevL.anchor, true);
        return;
      }

      if (action === "next-module" && nextModule) {
        if (isModuleCompleted(store, moduleId) || isModuleUnlocked(store, nextModule.id, courseId)) {
          window.location.href = nextModule.href;
        }
      }
    }
  });

  root.addEventListener("input", (event) => {
    const ta = event.target.closest("[data-note-lesson]");
    if (!ta) return;
    const lessonId = ta.getAttribute("data-note-lesson");
    store.notesByLessonId[lessonId] = ta.value;
    saveCourseStore(store, courseId);
    const status = document.getElementById(`note-status-${lessonId}`);
    if (status) status.textContent = "Saved locally";
  });

  window.addEventListener("storage", (e) => {
    if (e.key === storageKey) render();
  });

  window.addEventListener("hashchange", () => {
    const target = findByAnchor(window.location.hash);
    if (target && target.id !== state.activeLessonId) {
      state.activeLessonId = target.id;
      store.lastVisitedByModule[moduleId] = target.anchor;
      saveCourseStore(store, courseId);
      render();
    }
  });

  if (!window.location.hash && window.history?.replaceState) {
    window.history.replaceState(null, "", initialLesson.anchor);
  }

  render();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initUniversalSavannaModule);
} else {
  initUniversalSavannaModule();
}
