/* ==========================================================================
   Milestone and capstone pages, shared by every course.
   Styles: "Milestone and capstone pages" in lms/styles/course-tokens.css.
   ========================================================================== */

import { escapeHtml } from "./course-sync.js";
import { layoutLesson } from "./lesson-layout.js";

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
   after, so bars the learner opened stay open on the same lesson. */
export function rememberOpenBars(root) {
  const bars = () => [...root.querySelectorAll(".lms-reading-column details")];
  const lesson = () => root.querySelector("[data-active-lesson]")?.dataset.activeLesson;
  const before = lesson();
  const open = bars().map((bar) => bar.open);
  return () => {
    if (!before || lesson() !== before) return;
    bars().forEach((bar, i) => (bar.open = !!open[i]));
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
  submission = null,
  feedback = null,
  checksPercent = null,
  contentHtml = "",
  showSubmission = true,
}) {
  const isCapstone = moduleId.endsWith("-capstone");
  const attached = submission && submission.file ? submission.file : null;
  const isClosed = !!(submission && submission.closed);
  const isDone = modCompleted || !!attached;
  const score = isDone ? 100 : 0;
  const checks = checksPercent === null ? score : checksPercent;
  const windowLabel = isClosed
    ? "Submission locked. Reopen it below to make changes."
    : modCompleted
      ? "Completed. You can still resubmit."
      : "Self-paced. Open for submission.";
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
      <h2 id="ms-nutshell-title">In a nutshell…</h2>
      <ul>
        <li>${isDone ? 1 : 0}/1 mandatory</li>
        <li><strong>Final score: ${score}%</strong></li>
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
        <p class="ms-score lms-tabular">Score: ${score}% <span>(Checks completed: ${Math.round(checks)}%)</span></p>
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
        ${showSubmission ? renderSubmission() : ""}
      </div>
    </section>
  `;

  function renderSubmission() {
    return `
      <div class="lms-submission-panel">
        <h2 class="ms-submit-title">Submit your work</h2>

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

        <p class="ms-submit-note">
          The file you attach here is only noted on this device, not uploaded. To save your work to your account, sign in and use the
          “${isCapstone ? "Submit capstone" : "Submit drill answer"}” bar at the bottom of the page.
        </p>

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
    `;
  }
}
