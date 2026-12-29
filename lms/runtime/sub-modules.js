/* ==========================================================================
   Sub-modules and Knowledge Checks, shared by every course.
   A module is split into sub-modules. Each one ends with a short quiz, and
   passing the quiz marks the sub-module complete.
   The questions live in lms/content/, one file per course.
   ========================================================================== */

import course01 from "../content/course-01.js";
import course02 from "../content/course-02.js";
import course03 from "../content/course-03.js";
import course04 from "../content/course-04.js";
import courseCyber from "../content/course-cyber.js";
import courseWriting from "../content/course-writing.js";
import courseHealth from "../content/course-health.js";
import courseAi from "../content/course-ai.js";
import { LOCKS_ON, escapeHtml, saveCourseStore } from "./course-sync.js";
import { renderFlipCards } from "./lesson-layout.js";

const CONTENT = { ...course01, ...course02, ...course03, ...course04, ...courseCyber, ...courseWriting, ...courseHealth, ...courseAi };

/* A check is passed with two thirds of the answers right, so 2 of 3 or 3 of 4. */
const PASS_SHARE = 2 / 3;
const passScore = (total) => Math.ceil(total * PASS_SHARE);

/* Answers chosen but not submitted yet, kept while the page is redrawn. */
const drafts = {};
const errors = {};

/* The content files list the correct answer first. This gives each question a fixed, mixed order. */
function mixOptions(seedText, options) {
  let seed = 7;
  for (const char of seedText) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
  const mixed = options.map((text, i) => ({ text, correct: i === 0 }));
  for (let i = mixed.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const j = (seed >>> 16) % (i + 1);
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  return mixed;
}

function toQuestions(quiz) {
  return quiz.map((row) => ({
    text: row[0],
    options: mixOptions(row[0], row.slice(1, -1)),
    why: row[row.length - 1],
  }));
}

/* Puts a Knowledge Check after the last lesson of each sub-module.
   Returns the new lesson list and the sidebar groups, or groups: null when the page has no sub-modules. */
export const getSubs = (moduleId) => CONTENT[moduleId]?.subs || null;

export function buildSubModules(moduleId, lessons, milestoneTitle, subs = getSubs(moduleId)) {
  if (!subs) return { lessons, groups: null };
  const byAnchor = new Map(lessons.map((l) => [l.anchor, l]));
  const placed = new Set();
  const groups = subs.map((sub, i) => {
    const own = sub.lessons.map((id) => byAnchor.get(`#${id}`)).filter(Boolean);
    own.forEach((l) => placed.add(l));
    const rawId = `check-${i + 1}`;
    const check = {
      id: `${moduleId}-${rawId}`,
      rawId,
      anchor: `#${rawId}`,
      moduleId,
      order: (own[own.length - 1]?.order || 0) + 0.5,
      code: "Knowledge Check",
      title: "Check Your Understanding",
      duration: `${sub.quiz.length} questions`,
      isCheck: true,
      subTitle: sub.title,
      questions: toQuestions(sub.quiz),
    };
    return { id: `${moduleId}-sub-${i + 1}`, eyebrow: `Sub-module ${i + 1}`, title: sub.title, check, lessons: [...own, check] };
  });
  const rest = lessons.filter((l) => !placed.has(l));
  if (rest.length) groups.push({ id: `${moduleId}-milestone`, eyebrow: "Final step", title: milestoneTitle, check: null, lessons: rest });
  return { lessons: groups.flatMap((g) => g.lessons), groups };
}

export const isCheckPassed = (store, checkId) => !!store.quizResults?.[checkId]?.passed;

export const findGroupOf = (groups, lessonId) => groups?.find((g) => g.lessons.some((l) => l.id === lessonId)) || null;

/* A module can only be completed, and the next one unlocked, when every Knowledge Check is passed. */
export const pendingChecks = (groups, store) =>
  (LOCKS_ON ? groups || [] : []).map((g) => g.check).filter((check) => check && !isCheckPassed(store, check.id));

/* Call after drawing the page. The "complete module" buttons then say what is still needed.
   They stay clickable, because a click takes the learner to the next check. */
export function markCompletionLock(root, pending) {
  if (!pending.length) return;
  const label = pending.length === 1 ? "🔒 Pass 1 Knowledge Check first" : `🔒 Pass ${pending.length} Knowledge Checks first`;
  root.querySelectorAll('[data-pager-action="complete-module"]:not([data-completed="true"])').forEach((button) => {
    button.textContent = label;
    button.dataset.checksPending = String(pending.length);
  });
}

export function explainCompletionLock(pending) {
  window.DDMotion?.toast(`Pass this Knowledge Check to finish the module: ${pending[0].subTitle}.`);
}

/* The small page icon on the left of every row: a sheet for lessons, a question mark for checks. */
export const rowIcon = (isCheck) =>
  `<svg class="lms-row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${
    isCheck
      ? '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.7-.9 1.4M12 16.5v.1"/>'
      : '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'
  }</svg>`;

/* The collapsible list in the sidebar. Only the group in `openId` is open. */
export function renderSubModules({ groups, openId, activeId, isDone, store }) {
  const row = (l) => {
    const done = isDone(l);
    const active = l.id === activeId;
    const meta = [l.isCheck ? "Quiz" : l.code, l.duration || (l.estimatedMinutes ? `${l.estimatedMinutes} minutes` : "")].filter(Boolean).join(" · ");
    return `
      <li>
        <button type="button" class="lms-lesson-item"
          data-status="${active ? "active" : done ? "completed" : "upcoming"}" data-completed="${done}"
          data-select-lesson="${escapeHtml(l.id)}" data-select-anchor="${escapeHtml(l.anchor)}" ${active ? 'aria-current="page"' : ""}>
          ${rowIcon(l.isCheck)}
          <span class="lms-lesson-state-icon" aria-hidden="true">${done ? "✓" : ""}</span>
          <span class="lms-lesson-item-text">
            <span>${escapeHtml(l.isCheck ? "Knowledge Check" : l.menuTitle || l.title)}</span>
            ${meta ? `<span class="lms-lesson-item-meta lms-tabular">${escapeHtml(meta)}</span>` : ""}
            ${done ? '<span class="sm-sr">Completed</span>' : ""}
          </span>
        </button>
      </li>`;
  };
  return `<div class="lms-subgroups-wrap">${groups
    .map((g) => {
      const open = g.id === openId;
      const doneCount = g.lessons.filter(isDone).length;
      const complete = g.check ? isDone(g.check) : doneCount === g.lessons.length;
      const listId = `${g.id}-list`;
      return `
        <div class="lms-subgroup" data-open="${open}" data-complete="${complete}">
          <button type="button" class="lms-subgroup-trigger" data-toggle-subgroup="${escapeHtml(g.id)}" aria-expanded="${open}" aria-controls="${escapeHtml(listId)}">
            <span class="lms-subgroup-text">
              <span class="lms-subgroup-title">${escapeHtml(g.title)}</span>
              <span class="lms-subgroup-meta lms-tabular">${escapeHtml(g.eyebrow)} · ${complete ? "<b>✓ Complete</b>" : `${doneCount} of ${g.lessons.length} done`}</span>
            </span>
            <span class="lms-subgroup-chevron" aria-hidden="true"></span>
          </button>
          <ul class="lms-subgroup-list" id="${escapeHtml(listId)}">${g.lessons.map(row).join("")}</ul>
        </div>`;
    })
    .join("")}</div>`;
}

/* The quiz page. Before submitting it is a form; after, every question shows its result. */
export function renderKnowledgeCheck(check, store) {
  const saved = store.quizResults?.[check.id];
  const result = saved?.answers ? saved : null;
  const answers = result?.answers || drafts[check.id] || [];
  const total = check.questions.length;
  const need = passScore(total);
  const summary = result
    ? `<div class="kc-result" data-passed="${result.passedNow}" data-kc-result tabindex="-1" role="status">
         <strong>${result.passedNow ? "✓ Passed" : "Not passed yet"}: ${result.score} of ${total} correct</strong>
         <span>${
           result.passedNow
             ? `"${escapeHtml(check.subTitle)}" is marked complete.`
             : `You need ${need} of ${total} to pass. Read the explanations, look at the lessons again and retry.`
         }</span>
       </div>`
    : "";
  const question = (q, qi) => {
    const chosen = answers[qi];
    const right = result && q.options[chosen]?.correct;
    const options = q.options
      .map((o, oi) => {
        const mark = !result ? "" : o.correct ? "correct" : oi === chosen ? "wrong" : "";
        const note = mark === "correct" ? (oi === chosen ? "✓ Your answer, correct" : "✓ Correct answer") : mark ? "✗ Your answer" : "";
        return `
          <label class="kc-option" data-mark="${mark}">
            <input type="radio" name="${escapeHtml(check.id)}-q${qi}" value="${oi}" data-kc-question="${qi}" ${oi === chosen ? "checked" : ""} ${result ? "disabled" : ""}>
            <span>${escapeHtml(o.text)}</span>
            ${note ? `<span class="kc-note">${note}</span>` : ""}
          </label>`;
      })
      .join("");
    return `
      <fieldset class="kc-question">
        <legend><span class="kc-number">Question ${qi + 1} of ${total}</span>${escapeHtml(q.text)}</legend>
        ${options}
        ${result ? `<p class="kc-why"><strong>${right ? "Correct." : "Incorrect."}</strong> ${escapeHtml(q.why)}</p>` : ""}
      </fieldset>`;
  };
  return `
    <header class="lms-editorial-header">
      <div class="lms-editorial-kicker"><span>KNOWLEDGE CHECK · ${escapeHtml(check.subTitle.toUpperCase())}</span></div>
      <h1 class="lms-editorial-h1">Check Your Understanding</h1>
      <p class="kc-intro">${total} questions on the lessons in this sub-module. Choose one answer for each. You need ${need} of ${total} to pass, and you can try again.</p>
    </header>
    <form class="kc-form" data-kc-form="${escapeHtml(check.id)}" novalidate>
      ${summary}
      ${check.questions.map(question).join("")}
      <p class="kc-error" role="alert">${escapeHtml(errors[check.id] || "")}</p>
      ${
        result
          ? '<button type="button" class="lms-btn" data-kc-retry>Try again</button>'
          : '<button type="submit" class="lms-btn lms-btn-primary">Submit Answers</button>'
      }
    </form>`;
}

/* Connects the quiz on a course page. `redraw` draws the page again. */
export function listenForChecks({ root, courseId, getStore, findCheck, redraw }) {
  const checkOf = (el) => {
    const form = el.closest?.("[data-kc-form]");
    return form ? findCheck(form.dataset.kcForm) : null;
  };

  root.addEventListener("change", (event) => {
    const check = checkOf(event.target);
    if (!check || !("kcQuestion" in event.target.dataset)) return;
    (drafts[check.id] ||= [])[Number(event.target.dataset.kcQuestion)] = Number(event.target.value);
  });

  root.addEventListener("submit", (event) => {
    const check = checkOf(event.target);
    if (!check) return;
    event.preventDefault();
    const answers = drafts[check.id] || [];
    const missing = check.questions.findIndex((_, i) => answers[i] === undefined);
    if (missing >= 0) {
      errors[check.id] = "Answer every question before you submit.";
      event.target.querySelector(".kc-error").textContent = errors[check.id];
      event.target.querySelector(`[data-kc-question="${missing}"]`).focus();
      return;
    }
    delete errors[check.id];
    const store = getStore();
    const score = check.questions.filter((q, i) => q.options[answers[i]].correct).length;
    const passedNow = score >= passScore(check.questions.length);
    const passed = passedNow || isCheckPassed(store, check.id);
    store.quizResults = { ...store.quizResults, [check.id]: { answers: [...answers], score, passedNow, passed } };
    saveCourseStore(store, courseId);
    redraw();
    const summary = root.querySelector("[data-kc-result]");
    summary?.focus({ preventScroll: true });
    summary?.scrollIntoView({ block: "center" });
    if (passedNow) window.DDMotion?.celebrate({ small: true });
  });

  root.addEventListener("click", (event) => {
    const check = event.target.closest?.("[data-kc-retry]") && checkOf(event.target);
    if (!check) return;
    const store = getStore();
    // A check that was passed once stays passed, whatever happens on the next try.
    store.quizResults = { ...store.quizResults, [check.id]: { passed: isCheckPassed(store, check.id) } };
    delete drafts[check.id];
    saveCourseStore(store, courseId);
    redraw();
    root.querySelector("[data-kc-question]")?.focus();
  });
}

/* Recap flip cards for modules whose lessons have no short concept list of their own. */
export function renderRecapCards(moduleId, rawId) {
  const recap = CONTENT[moduleId]?.recap;
  if (!recap || recap.lesson !== rawId) return "";
  const cards = recap.cards.map(([title, text]) => ({ title, html: escapeHtml(text) }));
  return `<figure class="lf-fig" data-fig="flip"><figcaption>${escapeHtml(recap.title)}</figcaption>${renderFlipCards(cards)}</figure>`;
}
