/* ==========================================================================
   The course outline in the sidebar, shared by every course page:
   course title and progress, then only the module the learner is in, with its
   lessons (`currentHtml`). "Show all modules" adds the others, which open to show
   their sub-modules. The choice is remembered on this device for every course.
   ========================================================================== */

import { showBadge } from "./badges.js";
import {
  escapeHtml,
  getCourseConfig,
  getCourseSummary,
  getWelcomeMeta,
  isModuleCompleted,
  isModuleUnlocked,
} from "./course-sync.js";
import { getSubs } from "./sub-modules.js";
import { WELCOME_PHOTOS, renderPhoto } from "../content/photos.js";

const openIds = new Set();

const SHOW_ALL_KEY = "ddd_lms_show_all_modules";
let showAll = false;
try {
  showAll = window.localStorage.getItem(SHOW_ALL_KEY) === "true";
} catch {
  // storage is blocked: the switch still works until the page closes
}

/* The switch changes the sidebar in place, so the page is not redrawn. */
document.addEventListener("click", (event) => {
  const button = event.target.closest?.("[data-show-all-toggle]");
  if (!button) return;
  showAll = !showAll;
  button.setAttribute("aria-checked", String(showAll));
  document.querySelector("[data-outline-modules]").dataset.showAll = String(showAll);
  try {
    window.localStorage.setItem(SHOW_ALL_KEY, String(showAll));
  } catch {
    // see above
  }
});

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
      <button type="button" class="lms-show-all" role="switch" aria-checked="${showAll}" data-show-all-toggle>
        <span>Show all modules</span><span class="lms-show-all-track" aria-hidden="true"></span>
      </button>
    </div>
    <div data-outline-modules data-show-all="${showAll}">${modules.map((mod) => (mod.id === moduleId ? `<div data-current-module>${currentHtml}</div>` : other(mod))).join("")}</div>`;
}

/* Fetches a page before the learner opens it, so it appears almost at once. */
const fetched = new Set();
export function prefetchPage(href) {
  if (!href || fetched.has(href) || navigator.connection?.saveData) return;
  fetched.add(href);
  document.head.append(Object.assign(document.createElement("link"), { rel: "prefetch", href }));
}
const prefetchLink = (event) => {
  const link = event.target.closest?.('a[href^="/course-"]');
  if (link && link.pathname !== window.location.pathname) prefetchPage(link.pathname);
};
["pointerover", "touchstart", "focusin"].forEach((type) => document.addEventListener(type, prefetchLink, { passive: true }));

/* After "Mark as complete" on a module's last page: save it to the learner's account and show the badge.
   "Continue" on the badge opens the next module. If the account did not get it, they stay and can try again. */
export function finishModule({ modMeta, nextModule, courseId }) {
  prefetchPage(nextModule?.href);
  const tooSlow = new Promise((resolve) => setTimeout(resolve, 6000, { error: "slow" }));
  const saving = Promise.race([Promise.resolve(window.DD?.ready).then(() => window.DD?.saveModuleDone?.()), tooSlow]).catch((error) => ({ error }));
  // Leaving now would lose a chosen file or an answer that is still being written.
  const busy = nextModule && document.querySelector('[data-submission-action="submit"], #dd-panel.open');
  showBadge({ modMeta, nextModule, courseId }).then(async (goOn) => {
    const result = await saving;
    if (result?.error) window.DDMotion?.toast("Not saved to your account yet. Check your connection, then choose “Save to my account” below.");
    else if (goOn && busy) window.DDMotion?.toast(`Submit your work first, then start ${nextModule.code}.`);
    else if (goOn) window.location.assign(nextModule.href);
  });
}

/* The page is redrawn after most clicks, so this keeps the sidebar where the learner left it.
   Call before drawing; call the function it returns after drawing. */
export function rememberOutline(root) {
  const before = root.querySelector(".lms-sidebar");
  const top = before?.scrollTop;
  root.querySelectorAll("[data-other-module]").forEach((d) => (d.open ? openIds.add(d.dataset.otherModule) : openIds.delete(d.dataset.otherModule)));
  return () => {
    document.documentElement.classList.remove("lms-wait"); // the page is drawn, so show it
    greet(root);
    const sidebar = root.querySelector(".lms-sidebar");
    const current = root.querySelector("[data-current-module]");
    if (!sidebar || !current) return;
    // The first time, start at the module the learner is in.
    const isFirst = !showAll || !current.previousElementSibling;
    sidebar.scrollTop = before ? top : isFirst ? 0 : current.offsetTop - sidebar.offsetTop - 8;
  };
}

/* The top of "Welcome and overview", the first page of every course: a photo and the course name. */
export function renderWelcomeCard({ courseId, config }) {
  const photos = WELCOME_PHOTOS[courseId];
  // Words with a hyphen, such as Top-Notch, stay on one line.
  const name = escapeHtml(config.courseTitle.replace(/ \(Core\)$/, "")).replace(/\w+-\w+/g, "<b>$&</b>");
  return `
    <header class="lms-welcome-card" data-welcome-card>
      <div class="lms-welcome-art">
        ${renderPhoto(photos?.card || photos?.hook, { first: true })}
        ${'<i aria-hidden="true"></i>'.repeat(8)}
      </div>
      <h1><span>Welcome to</span> <span>${name}</span></h1>
    </header>`;
}

/* Confetti and the opening movement play each time the learner opens the page. Redraws while they are on it stay still. */
let greeted = false;
function greet(root) {
  const card = root.querySelector("[data-welcome-card]");
  const isNew = card && !greeted;
  greeted = !!card;
  if (!isNew) return;
  card.classList.add("is-arriving");
  // auth.js adds the confetti script after the page is drawn, so keep checking for a few seconds.
  let tries = 60;
  const party = () => {
    if (!greeted) return; // they have already moved on
    if (window.DDMotion) window.DDMotion.celebrate();
    else if (tries-- > 0) setTimeout(party, 80);
  };
  party();
}

/* Shown instead of the lessons when the module before this one is not finished. */
export function renderLockedGate({ courseId, modMeta, prevModule, account = "" }) {
  if (account === "checking") {
    return `<section class="lms-locked-gate" role="status"><h1>Checking your progress…</h1><p>This takes a moment.</p></section>`;
  }
  if (account === "failed") {
    return `<section class="lms-locked-gate" role="status"><h1>We could not check your progress</h1>
      <p>Your account did not answer. Check your connection and try again.</p>
      <div class="lms-locked-actions"><a class="lms-btn lms-btn-primary" href="">Try again</a></div></section>`;
  }
  const config = getCourseConfig(courseId);
  const before = prevModule || config.modules[0];
  if (before.isWelcome) {
    window.location.replace(before.href); // a new learner starts with the Welcome pages
    return "";
  }
  const text = `Complete <strong>${escapeHtml(before.code)}: ${escapeHtml(before.title)}</strong> to unlock this module. You need to pass all of its Knowledge Checks, then mark it complete.`;
  return `
    <section class="lms-locked-gate" role="region" aria-label="Module locked">
      <span class="lms-locked-icon" aria-hidden="true">🔒</span>
      <h1>${escapeHtml(modMeta.code)}: ${escapeHtml(modMeta.title)} is locked</h1>
      <p>${text}</p>
      <div class="lms-locked-actions">
        <a class="lms-btn lms-btn-primary" href="${before.href}">← Go to ${escapeHtml(before.code)}</a>
        <a class="lms-btn" href="${config.portalHref}">Back to Portal</a>
      </div>
    </section>`;
}
