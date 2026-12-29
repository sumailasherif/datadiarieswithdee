/* ==========================================================================
   The course outline in the sidebar, shared by every course page:
   course title and progress, then only the module the learner is in, with its
   lessons (`currentHtml`). "Show all modules" adds the others, which open to show
   their sub-modules. The choice is remembered on this device for every course.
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

/* After "Mark as complete" on a module's last page: save it to the learner's account, then open the next
   module, so the sidebar moves on to it. Waits long enough to see the celebration. Any click or key press
   in that time keeps the learner here. If the account did not get it, they stay and can try again. */
export function saveAndOpenNext(nextModule) {
  const saving = Promise.resolve(window.DD?.ready)
    .then(() => window.DD?.saveModuleDone?.())
    .catch((error) => ({ error }))
    .then((result) => {
      if (result?.error) window.DDMotion?.toast("Not saved to your account yet. Check your connection, then choose “Save to my account” below.");
      return !result?.error;
    });
  if (!nextModule) return;
  // Leaving now would lose a chosen file or an answer that is still being written.
  if (document.querySelector('[data-submission-action="submit"], #dd-panel.open')) {
    window.DDMotion?.toast(`Submit your work first, then start ${nextModule.code}.`);
    return;
  }
  let staying = false;
  const stay = () => {
    staying = true;
    window.removeEventListener("click", stay, true);
    window.removeEventListener("keydown", stay, true);
  };
  window.addEventListener("click", stay, true);
  window.addEventListener("keydown", stay, true);
  const celebration = new Promise((resolve) => setTimeout(resolve, 1800));
  Promise.all([saving, celebration]).then(([saved]) => {
    if (saved && !staying) window.location.assign(nextModule.href);
  });
}

/* The page is redrawn after most clicks, so this keeps the sidebar where the learner left it.
   Call before drawing; call the function it returns after drawing. */
export function rememberOutline(root) {
  const before = root.querySelector(".lms-sidebar");
  const top = before?.scrollTop;
  root.querySelectorAll("[data-other-module]").forEach((d) => (d.open ? openIds.add(d.dataset.otherModule) : openIds.delete(d.dataset.otherModule)));
  return () => {
    greet(root);
    const sidebar = root.querySelector(".lms-sidebar");
    const current = root.querySelector("[data-current-module]");
    if (!sidebar || !current) return;
    // The first time, start at the module the learner is in.
    const isFirst = !showAll || !current.previousElementSibling;
    sidebar.scrollTop = before ? top : isFirst ? 0 : current.offsetTop - sidebar.offsetTop - 8;
  };
}

/* The card a new learner meets before Module 01: a photo, the course name and one way in. */
function renderWelcomeCard({ courseId, config, href }) {
  const photos = WELCOME_PHOTOS[courseId];
  // Words with a hyphen, such as Top-Notch, stay on one line.
  const name = escapeHtml(config.courseTitle.replace(/ \(Core\)$/, "")).replace(/\w+-\w+/g, "<b>$&</b>");
  return `
    <section class="lms-welcome-card" data-welcome-card aria-labelledby="welcome-card-title">
      <div class="lms-welcome-art">
        ${renderPhoto(photos?.card || photos?.hook, { first: true })}
        ${'<i aria-hidden="true"></i>'.repeat(8)}
      </div>
      <h1 id="welcome-card-title"><span>Welcome to</span> <span>${name}</span></h1>
      <div class="lms-locked-actions">
        <a class="lms-btn lms-btn-primary" href="${href}">Start here →</a>
        <a class="lms-btn" href="${config.portalHref}">Back to Portal</a>
      </div>
    </section>`;
}

/* Confetti and the opening movement play once. Later redraws of the page show the card already settled. */
let greeted = false;
function greet(root) {
  const card = root.querySelector("[data-welcome-card]");
  if (!card || greeted) return;
  greeted = true;
  card.classList.add("is-arriving");
  const party = () => window.DDMotion?.celebrate();
  if (window.DDMotion || document.readyState === "complete") party();
  else window.addEventListener("load", party, { once: true });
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
  if (before.isWelcome) return renderWelcomeCard({ courseId, config, href: before.href });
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
