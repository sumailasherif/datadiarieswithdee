/* ==========================================================================
   Milestone and capstone pages, shared by every course.
   Styles: "Milestone and capstone pages" in lms/styles/course-tokens.css.
   ========================================================================== */

import { renderGoalPhoto } from "../content/photos.js";
import { escapeHtml } from "./course-sync.js";
import { layoutLesson, setFlipped } from "./lesson-layout.js";

function make(tag, className, ...children) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.append(...children);
  return el;
}

/* Lays out milestone text. Numbered lists become "Step 1:" bars, and with
   `keepOpen` the instructions stay in view instead of behind a "Read more" bar. */
export function layoutMilestone(source, { keepOpen = true } = {}) {
  const flow = source.cloneNode(true);
  flow.querySelectorAll(":scope > .numlist").forEach((list) => (list.dataset.steps = ""));
  if (keepOpen) flow.querySelectorAll(":scope > p").forEach((p) => (p.dataset.lead = "true"));
  const page = make("div", "");
  page.innerHTML = layoutLesson(flow);
  // Steps without a bold title have nothing to open, so they are plain bars.
  page.querySelectorAll(":scope > .numlist").forEach((list) => {
    [...list.children].forEach((li, i) => {
      li.replaceChildren(make("div", "ms-step", make("span", "lf-tag", `Step ${i + 1}:`), make("span", "", ...li.childNodes)));
    });
    list.className = "lf-stack";
  });
  return page.innerHTML;
}

export function renderBar(label, title, bodyHtml) {
  return `
    <details class="lf-more">
      <summary><span class="lf-title"><span class="lf-tag">${escapeHtml(label)}</span> <strong>${escapeHtml(title)}</strong></span><span class="lf-plus" aria-hidden="true"></span></summary>
      <div class="lf-body">${bodyHtml}</div>
    </details>`;
}

/* The page is redrawn after some clicks. Call before drawing, then call the result
   after, so bars the learner opened and cards they flipped stay that way on the same lesson. */
export function rememberOpenBars(root) {
  const bars = () => [...root.querySelectorAll(".lms-reading-column details")];
  const cards = () => [...root.querySelectorAll(".lms-reading-column .flip-card")];
  const lesson = () => root.querySelector("[data-active-lesson]")?.dataset.activeLesson;
  const before = lesson();
  const open = bars().map((bar) => bar.open);
  const flipped = cards().map((card) => card.classList.contains("is-flipped"));
  return () => {
    if (!before || lesson() !== before) return;
    bars().forEach((bar, i) => (bar.open = !!open[i]));
    cards().forEach((card, i) => flipped[i] && setFlipped(card, true));
  };
}

/* The page for a module milestone or a capstone part, the same in every course:
   title, weight and dates, "In a nutshell", then one task card with the steps and the submission. */
export function renderMilestonePage({
  moduleId,
  modMeta,
  heading,
  taskLabel,
  guideTitle,
  duration = "",
  weight = 150,
  nextModule = null,
  modCompleted = false,
  checks = null,
  contentHtml = "",
  showSubmission = true,
}) {
  const isCapstone = moduleId.endsWith("-capstone");
  const windowLabel = modCompleted ? "Completed. You can still submit or replace your work." : "Self-paced. Open for submission.";
  const unlockLabel = nextModule
    ? `Finish it to unlock <strong>${escapeHtml(nextModule.code)}: ${escapeHtml(nextModule.title)}</strong>`
    : "Finish it to complete the course";

  return `
    <header class="lms-editorial-header ms-header">
      <h1 class="lms-editorial-h1">${escapeHtml(heading)}</h1>
    </header>

    <ul class="ms-meta" aria-label="Milestone details">
      <li>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z" /></svg>
        <span>Weight: ${weight}</span>
      </li>
      <li>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>
        <span>${escapeHtml(windowLabel)}</span>
      </li>
    </ul>

    <section class="ms-card ms-nutshell" aria-labelledby="ms-nutshell-title">
      ${showSubmission ? renderGoalPhoto(moduleId) : ""}
      <h2 id="ms-nutshell-title">In a nutshell…</h2>
      <ul>
        <li><span data-submission-count>0</span>/1 mandatory</li>
        <li><strong>Status: <span data-submission-status>Checking…</span></strong></li>
        ${duration ? `<li>Time: ${escapeHtml(duration)}</li>` : ""}
        <li>${unlockLabel}</li>
      </ul>
    </section>

    <section class="ms-card ms-task" data-milestone-module="${escapeHtml(moduleId)}" aria-labelledby="ms-guide-title">
      <div class="ms-task-head">
        <span class="ms-task-label">${escapeHtml(taskLabel)}</span>
        <span class="ms-pill">Mandatory</span>
      </div>
      <div class="ms-task-body">
        <p class="ms-score lms-tabular">Status: <strong data-submission-status>Checking…</strong>${
          checks ? ` <span>(Checks completed: ${checks.passedChecks} of ${checks.totalChecks})</span>` : ""
        }</p>
        <div class="ms-banner" aria-hidden="true">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="xMaxYMid slice">
            <defs>
              <pattern id="ms-cross" width="22" height="15" patternUnits="userSpaceOnUse">
                <path d="M8 4.5l6 6M14 4.5l-6 6" stroke="#d9a58d" stroke-width="1.6" />
              </pattern>
            </defs>
            <rect width="820" height="72" fill="url(#ms-cross)" opacity="0.28" />
            <g fill="none">
              <path d="M0 78H1146V120" stroke="#a96347" stroke-width="9" />
              <path d="M0 108H1110V120" stroke="#d9a58d" stroke-width="3" />
              <path d="M1146 0V64H1200" stroke="#d9a58d" stroke-width="9" />
              <path d="M1182 0V30H1200" stroke="#a96347" stroke-width="5" />
              <path d="M1080 58H1122V14" stroke="#d9a58d" stroke-width="2" />
              <path d="M1164 120V92H1200" stroke="#d9a58d" stroke-width="2" />
            </g>
          </svg>
          <span>${isCapstone ? "Capstone" : "Task"}</span>
        </div>
        <h2 class="ms-guide-title" id="ms-guide-title">${escapeHtml(guideTitle)}</h2>
        <div class="lms-editorial-body ms-content">${contentHtml}</div>
        ${
          showSubmission
            ? `<div class="lms-submission-panel" data-submission-box></div>
               <p class="ms-live" role="status" data-submission-live></p>`
            : ""
        }
      </div>
    </section>
  `;
}
