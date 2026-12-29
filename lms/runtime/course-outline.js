/* ==========================================================================
   The course outline in the sidebar, shared by every course page:
   course title and progress, then every module in order. The module the learner
   is in shows its lessons (`currentHtml`); the others open to show their sub-modules.
   ========================================================================== */

import {
  escapeHtml,
  getCourseConfig,
  getCourseSummary,
  getWelcomeMeta,
  isModuleCompleted,
  isModuleUnlocked,
} from "./course-sync.js";
import { getSubs } from "./sub-modules.js";

const openIds = new Set();

export function renderCourseOutline({ courseId, moduleId, store, currentHtml }) {
  const config = getCourseConfig(courseId);
  const summary = getCourseSummary(store, courseId);
  const modules = [getWelcomeMeta(courseId), ...config.modules];

  const other = (mod) => {
    const done = isModuleCompleted(store, mod.id);
    const unlocked = isModuleUnlocked(store, mod.id, courseId);
    const status = done ? "Completed" : unlocked ? "Open" : "Locked";
    const subs = getSubs(mod.id);
    const list = unlocked
      ? `<ul>
          ${
            subs
              ? subs.map((s) => `<li><a href="${mod.href}#${s.lessons[0]}">${escapeHtml(s.title)}</a></li>`).join("")
              : `<li><a href="${mod.href}">${mod.isWelcome ? "Open the Welcome pages" : "Open this page"}</a></li>`
          }
        </ul>`
      : `<div class="lms-other-locked">${subs ? `<ul>${subs.map((s) => `<li>${escapeHtml(s.title)}</li>`).join("")}</ul>` : ""}<p>Finish the module before this one to open it.</p></div>`;
    return `
      <details class="lms-other-module" data-other-module="${mod.id}" data-state="${status}" ${openIds.has(mod.id) ? "open" : ""}>
        <summary>
          <span class="lms-module-trigger-meta">
            <span class="lms-module-code">${escapeHtml(mod.code)}</span>
            <span class="lms-other-title">${escapeHtml(mod.isWelcome ? "Start here" : mod.title)}</span>
          </span>
          <span class="lms-other-status" title="${status}"><span class="sm-sr">${status}</span></span>
        </summary>
        ${list}
      </details>`;
  };

  return `
    <div class="lms-outline-head">
      <strong>${escapeHtml(config.courseTitle)}</strong>
      <span class="lms-tabular">${summary.completedModulesCount} of ${summary.totalModules} modules done · ${summary.coursePercent}%</span>
      <span class="lms-outline-bar"><span style="width:${summary.coursePercent}%"></span></span>
    </div>
    ${modules.map((mod) => (mod.id === moduleId ? `<div data-current-module>${currentHtml}</div>` : other(mod))).join("")}`;
}

/* The page is redrawn after most clicks, so this keeps the sidebar where the learner left it.
   Call before drawing; call the function it returns after drawing. */
export function rememberOutline(root) {
  const before = root.querySelector(".lms-sidebar");
  const top = before?.scrollTop;
  root.querySelectorAll("[data-other-module]").forEach((d) => (d.open ? openIds.add(d.dataset.otherModule) : openIds.delete(d.dataset.otherModule)));
  return () => {
    const sidebar = root.querySelector(".lms-sidebar");
    const current = root.querySelector("[data-current-module]");
    if (!sidebar || !current) return;
    // The first time, start at the module the learner is in.
    const isFirst = current.previousElementSibling?.classList.contains("lms-outline-head");
    sidebar.scrollTop = before ? top : isFirst ? 0 : current.offsetTop - sidebar.offsetTop - 8;
  };
}

/* Shown instead of the lessons when the module before this one is not finished. */
export function renderLockedGate({ courseId, modMeta, prevModule }) {
  const config = getCourseConfig(courseId);
  const before = prevModule || config.modules[0];
  const text = before.isWelcome
    ? "Start with the Welcome pages. They take about 25 minutes, show you what you will learn, and open this module when you finish them."
    : `Complete <strong>${escapeHtml(before.code)}: ${escapeHtml(before.title)}</strong> to unlock this module. You need to pass all of its Knowledge Checks, then mark it complete.`;
  return `
    <section class="lms-locked-gate" role="region" aria-label="Module locked">
      <span class="lms-locked-icon" aria-hidden="true">${before.isWelcome ? "👋" : "🔒"}</span>
      <h1>${before.isWelcome ? "Welcome first, then " + escapeHtml(modMeta.code) : `${escapeHtml(modMeta.code)}: ${escapeHtml(modMeta.title)} is locked`}</h1>
      <p>${text}</p>
      <div class="lms-locked-actions">
        <a class="lms-btn lms-btn-primary" href="${before.href}">${before.isWelcome ? "Start with Welcome" : `← Go to ${escapeHtml(before.code)}`}</a>
        <a class="lms-btn" href="${config.portalHref}">Back to Portal</a>
      </div>
    </section>`;
}
