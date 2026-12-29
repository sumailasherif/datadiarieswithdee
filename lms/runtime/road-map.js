/* ==========================================================================
   The interactive road map in every Welcome module.
   The stops come from lms/content/welcome.js. Each stop is a module; its sign
   shows the lessons inside. Choosing a stop opens a pop-up with its topics and
   assessment (sub-modules come from lms/content/). Status and points come from the learner's progress.
   ========================================================================== */

import { LOCKS_ON,
  escapeHtml,
  getCourseConfig,
  isModuleCompleted,
  isModuleUnlocked,
} from "./course-sync.js";
import { renderFlipCards } from "./lesson-layout.js";
import { renderBar } from "./milestone-page.js";
import { getSubs } from "./sub-modules.js";

const FREE_MODULES = 3; // same as FREE_MODULES in auth.js
const MILESTONE_POINTS = 150; // the weight shown on every milestone page

let stops = [];
let activeIndex = 0;

function toStops(content, { courseId, store }) {
  const { modules } = getCourseConfig(courseId);
  return content.stops.map(([id, lessons, title, goal, make], i) => {
    const number = i + 1;
    const isCapstone = /-capstone$/.test(id || "");
    const meta = modules.find((m) => m.id === id);
    let status = "Being written";
    if (id) {
      if (isModuleCompleted(store, id)) status = "Done";
      else if (LOCKS_ON && (isCapstone || number > FREE_MODULES) && !window.DD?.user) status = "Free account needed";
      else status = isModuleUnlocked(store, id, courseId) ? "Open now" : i === 0 ? "Opens after Welcome" : "Opens later";
    }
    return {
      id,
      sign: isCapstone ? "Capstone" : lessons ? `Lessons ${number}.1–${number}.${lessons}` : "Coming soon",
      mark: isCapstone ? "★" : String(number),
      code: isCapstone ? "Capstone" : `Module ${String(number).padStart(2, "0")}`,
      title,
      goal,
      make,
      status,
      isCapstone,
      xp: meta?.xp || 0,
      number,
      href: status === "Open now" || status === "Done" ? meta?.href || `/${id}` : "",
    };
  });
}

/* A small raised platform, drawn once per stop. */
const platform = (stop) => `
  <svg class="rm-plat" viewBox="0 0 120 116" aria-hidden="true">
    <path class="rm-base-side" d="M8 82v8l52 25 52-25v-8L60 107z"/>
    <path class="rm-base" d="M60 57 112 82 60 107 8 82z"/>
    <path class="rm-light" d="M60 63 97 81 60 99 23 81z"/>
    <path class="rm-top-side" d="M20 64v7l40 20 40-20v-7L60 84z"/>
    <path class="rm-top" d="M60 44 100 64 60 84 20 64z"/>
    <path class="rm-gem" d="M60 3 85 28 60 53 35 28z"/>
    <text x="60" y="35" text-anchor="middle">${stop.mark}</text>
    ${stop.status === "Done" ? '<g class="rm-done"><circle cx="86" cy="14" r="10"/><path d="m81.5 14 3.200 3.200 6-6.200"/></g>' : ""}
  </svg>`;

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

const band = (title, items) => `
  <h3 class="rm-pop-band">${title}</h3>
  <ul class="rm-pop-list" data-count="${items.length}">
    ${items.map(([name, note]) => `<li><strong>${escapeHtml(name)}</strong>${note ? `<span>${escapeHtml(note)}</span>` : ""}</li>`).join("")}
  </ul>`;

/* "Lessons 1.1–1.2", from the lesson ids l1, l2 of a sub-module. */
function lessonRange(number, ids) {
  const [first, last] = [ids[0], ids[ids.length - 1]].map((id) => `${number}.${id.slice(1)}`);
  return first === last ? `Lesson ${first}` : `Lessons ${first}–${last}`;
}

function renderStop(stop) {
  const subs = getSubs(stop.id) || [];
  const questions = subs.reduce((sum, s) => sum + s.quiz.length, 0);
  const makes = stop.make.map((m) => [m]);
  let bands;
  if (!stop.id) bands = '<p class="rm-pop-note">We are still writing this module. Its lessons and tasks will appear here when it is ready.</p>';
  else if (stop.isCapstone) bands = band("What You Will Make", makes) + band("Assessment", [["Final project", "Uses what you learned in the whole course"]]);
  else
    bands =
      band("Topics", subs.map((s) => [s.title, lessonRange(stop.number, s.lessons)])) +
      band("What You Will Make", makes) +
      band("Assessment", [
        [plural(subs.length, "Knowledge Check"), `${questions} short questions in total`],
        ["Milestone", "One practical task at the end"],
      ]);
  return `
    <div class="rm-pop-intro">
      <p><strong>${escapeHtml(stop.code)}</strong> <span class="rm-status" data-status="${escapeHtml(stop.status)}">${escapeHtml(stop.status)}</span></p>
      <p>${escapeHtml(stop.goal)}</p>
    </div>
    ${bands}`;
}

const gem = (mark) => `<svg class="rm-pop-gem" viewBox="0 0 56 56" aria-hidden="true"><path d="M28 3 53 28 28 53 3 28z"/><text x="28" y="35" text-anchor="middle">${mark}</text></svg>`;

/* view: the number of a stop, or "points" for how the course is assessed. */
function renderPop(view) {
  const stop = stops[view];
  return `
    <header class="rm-pop-head">
      ${stop ? gem(stop.mark) : ""}
      <h2 id="rm-pop-title">${escapeHtml(stop ? stop.title : "How You Finish the Course")}</h2>
      <button type="button" class="rm-pop-close" data-rm-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </header>
    <div class="rm-pop-body" tabindex="0" role="region" aria-labelledby="rm-pop-title">${stop ? renderStop(stop) : `<div class="rm-pop-points">${renderBreakdown()}</div>`}</div>
    ${
      stop
        ? `<footer class="rm-pop-foot">
            <button type="button" class="lms-btn" data-rm-step="-1" ${view === 0 ? "disabled" : ""}>← Previous</button>
            ${stop.href ? `<a class="lms-btn lms-btn-primary" href="${stop.href}">${stop.isCapstone ? "Open the capstone" : "Open this module"}</a>` : `<span class="lms-tabular">${view + 1} of ${stops.length}</span>`}
            <button type="button" class="lms-btn" data-rm-step="1" ${view === stops.length - 1 ? "disabled" : ""}>Next →</button>
          </footer>`
        : ""
    }`;
}

/* The points shown here are the same ones the course header adds up. */
function renderBreakdown() {
  const ready = stops.filter((s) => s.id);
  const modules = ready.filter((s) => !s.isCapstone);
  const milestones = modules.length * MILESTONE_POINTS;
  const lessons = modules.reduce((sum, s) => sum + s.xp, 0) - milestones;
  const capstone = ready.filter((s) => s.isCapstone).reduce((sum, s) => sum + s.xp, 0);
  const total = lessons + milestones + capstone;
  const row = (name, points, note) => {
    const share = Math.round((points / total) * 100);
    return `
      <li>
        <span class="rm-bar-name"><strong>${name}</strong><span class="lms-tabular">${share}% · ${points.toLocaleString("en")} points</span></span>
        <span class="rm-bar"><span style="--share:${share / 100}"></span></span>
        <small>${note}</small>
      </li>`;
  };
  return `
    <ul class="rm-bars">
      ${row("Lessons and Knowledge Checks", lessons, "Pass every check with two thirds of the answers right.")}
      ${row("Milestones", milestones, `${modules.length} practical ${modules.length === 1 ? "task" : "tasks"}, one at the end of each module.`)}
      ${row("Capstone", capstone, "One larger project that brings everything together.")}
    </ul>
    <p>Points show your effort. They are not a grade.${stops.length > ready.length ? " Modules that are still being written will be added later." : ""}</p>`;
}

export function renderRoadMap(content, ctx) {
  stops = toStops(content, ctx);
  const next = stops.findIndex((s) => s.id && s.status !== "Done");
  activeIndex = Math.max(0, next);
  const lessonCount = content.stops.reduce((sum, s) => sum + s[1], 0);
  const written = stops.filter((s) => s.id && !s.isCapstone);

  return `
    <p>This is the whole course on one page: <span class="wl-pill">${stops.length - 1} ${stops.length === 2 ? "module" : "modules"}</span> <span class="wl-pill">${lessonCount} lessons${written.length < stops.length - 1 ? " ready now" : ""}</span> <span class="wl-pill">1 capstone</span></p>
    <p>You decide how fast you go. The order matters more than the speed, because ==each stop uses what you made at the one before==.</p>

    <div class="lf-stack">
      ${renderBar("Two sides", "Two-Dimensional Thinking", `
        <p>Every lesson teaches two things at the same time. People who learn only the first one are easy to replace.</p>
        ${renderFlipCards(content.dimensions.map(([title, text]) => ({ title, html: escapeHtml(text) })))}`)}
    </div>

    <section class="wl-block rm" aria-labelledby="rm-title">
      <h2 id="rm-title">Your Journey at a Glance</h2>
      <p>Choose any stop to open it and see what is inside.</p>
      <div class="rm-map">
        <svg class="rm-road" aria-hidden="true"><path class="rm-road-edge"/><path class="rm-road-line"/><path class="rm-road-done"/></svg>
        <span class="rm-marker" aria-hidden="true"></span>
        <ol class="rm-stops">
          ${stops
            .map((s, i) => {
              // Four stops a row, three on phones. Every second row runs right to left, so the road never jumps.
              const place = (perRow) => {
                const row = Math.floor(i / perRow);
                return [row + 1, row % 2 ? perRow - (i % perRow) : (i % perRow) + 1];
              };
              const [row, col] = place(4);
              const [phoneRow, phoneCol] = place(3);
              return `
                <li style="--row:${row};--col:${col};--phone-row:${phoneRow};--phone-col:${phoneCol}">
                  <button type="button" class="rm-stop" data-rm-stop="${i}" data-status="${escapeHtml(s.status)}" aria-haspopup="dialog" data-active="${i === activeIndex}" aria-label="${escapeHtml(`${s.code}: ${s.title}. ${s.sign}. ${s.status}.`)}">
                    ${platform(s)}
                    <span class="rm-label"><span class="rm-sign">${escapeHtml(s.sign)}</span><strong>${escapeHtml(s.title)}</strong></span>
                  </button>
                </li>`;
            })
            .join("")}
        </ol>
      </div>
      <p class="rm-more"><button type="button" class="lms-btn" data-rm-points aria-haspopup="dialog">How your work is assessed</button></p>
      <dialog class="rm-pop" aria-labelledby="rm-pop-title"></dialog>
    </section>`;
}

/* Draws the road between the platforms. Call it after the page is drawn and when its size changes. */
export function paintRoadMap(root) {
  const map = root.querySelector(".rm-map");
  if (!map) return;
  const box = map.getBoundingClientRect();
  if (!box.width) return;
  const centres = [...map.querySelectorAll(".rm-plat")].map((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height * 0.72 };
  });
  // Phones: smaller platforms, and the turns may use the page margin so they clear the words.
  const isPhone = window.matchMedia("(max-width: 620px)").matches;
  const drop = isPhone ? 20 : 44;
  const margin = isPhone ? -5 : 8;
  const legs = centres.slice(1).map((to, i) => {
    const from = centres[i];
    if (Math.abs(to.y - from.y) < 40) return `L${(from.x + to.x) / 2} ${Math.min(from.y, to.y) - Math.abs(to.x - from.x) / 4} L${to.x} ${to.y}`;
    const side = from.x > box.width / 2 ? 1 : -1;
    const edge = from.x + side * Math.min(92, side > 0 ? box.width - from.x - margin : from.x - margin);
    return `L${edge} ${from.y + drop} L${edge} ${to.y - drop} L${to.x} ${to.y}`;
  });
  const d = `M${centres[0].x} ${centres[0].y} ${legs.join(" ")}`;
  const road = map.querySelector(".rm-road");
  road.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  road.querySelectorAll("path").forEach((p) => p.setAttribute("d", d));

  // The travelled part of the road ends at the chosen stop.
  const done = road.querySelector(".rm-road-done");
  const upTo = document.createElementNS("http://www.w3.org/2000/svg", "path");
  upTo.setAttribute("d", `M${centres[0].x} ${centres[0].y} ${legs.slice(0, activeIndex).join(" ")}`);
  const total = done.getTotalLength();
  done.style.strokeDasharray = `${total}`;
  done.style.strokeDashoffset = `${total - (activeIndex ? upTo.getTotalLength() : 0)}`;

  const at = centres[activeIndex];
  map.querySelector(".rm-marker").style.transform = `translate(${at.x}px, ${at.y}px)`;
}

/* ---------- The pop-up ---------- */

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const isStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* The pop-up grows out of the thing that was chosen, and shrinks back into it. */
function shrunkInto(pop, source) {
  const from = source.getBoundingClientRect();
  const to = pop.getBoundingClientRect();
  const x = from.left + from.width / 2 - (to.left + to.width / 2);
  const y = from.top + from.height / 2 - (to.top + to.height / 2);
  return `translate(${x}px, ${y}px) scale(0.12)`;
}

/* Without this, a scrollbar flashes inside the window while it is still moving. */
function hideScrollbarDuring(pop, animation, fits) {
  const body = pop.querySelector(".rm-pop-body");
  if (!fits) return;
  body.style.overflowY = "hidden";
  animation.finished.catch(() => {}).then(() => (body.style.overflowY = ""));
}
const contentFits = (pop) => {
  const body = pop.querySelector(".rm-pop-body");
  return body.scrollHeight <= body.clientHeight + 1;
};

function openPop(root, view, source) {
  const pop = root.querySelector(".rm-pop");
  pop.innerHTML = renderPop(view);
  pop.oncancel = (event) => {
    event.preventDefault(); // Escape plays the closing animation too
    closePop(root);
  };
  pop.classList.remove("is-closing");
  pop.showModal();
  if (isStill()) return;
  const fits = contentFits(pop);
  const opening = pop.animate(
    [
      { transform: shrunkInto(pop, source), opacity: 0 },
      { opacity: 1, offset: 0.35 },
      { transform: "none", opacity: 1 },
    ],
    { duration: 480, easing: EASE },
  );
  hideScrollbarDuring(pop, opening, fits);
  pop.querySelectorAll(".rm-pop-body > *").forEach((el, i) =>
    el.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: 160 + i * 45, easing: EASE, fill: "backwards" }),
  );
}

async function closePop(root) {
  const pop = root.querySelector(".rm-pop");
  if (!pop.open || pop.classList.contains("is-closing")) return;
  const isPoints = !pop.querySelector("[data-rm-step]");
  const source = root.querySelector(isPoints ? "[data-rm-points]" : `[data-rm-stop="${activeIndex}"]`);
  // After "Next" the chosen stop may be off the screen, so bring it back into view first.
  source.scrollIntoView({ block: "nearest", behavior: "instant" });
  if (!isStill()) {
    pop.classList.add("is-closing"); // fades the backdrop
    await pop.animate([{ transform: "none", opacity: 1 }, { transform: shrunkInto(pop, source), opacity: 0 }], { duration: 260, easing: "cubic-bezier(0.5, 0, 0.75, 0)", fill: "forwards" }).finished;
  }
  pop.close();
  pop.getAnimations().forEach((a) => a.cancel());
  pop.classList.remove("is-closing");
  source.focus({ preventScroll: true });
}

function choose(root, index) {
  activeIndex = index;
  root.querySelectorAll("[data-rm-stop]").forEach((b, i) => (b.dataset.active = String(i === index)));
  paintRoadMap(root);
}

/* Previous and Next: the words slide across and the window changes height smoothly. */
function stepPop(root, direction) {
  const pop = root.querySelector(".rm-pop");
  const before = pop.offsetHeight;
  choose(root, activeIndex + direction);
  pop.innerHTML = renderPop(activeIndex);
  const same = pop.querySelector(`[data-rm-step="${direction}"]`);
  (same.disabled ? pop.querySelector("[data-rm-step]:not([disabled])") : same).focus({ preventScroll: true });
  if (isStill()) return;
  const fits = contentFits(pop);
  hideScrollbarDuring(pop, pop.animate([{ height: `${before}px` }, { height: `${pop.offsetHeight}px` }], { duration: 320, easing: EASE }), fits);
  pop.querySelectorAll(".rm-pop-head h2, .rm-pop-gem, .rm-pop-body > *").forEach((el) =>
    el.animate([{ opacity: 0, transform: `translateX(${direction * 36}px)` }, { opacity: 1, transform: "none" }], { duration: 320, easing: EASE }),
  );
}

export function handleRoadMapClick(event, root) {
  const target = event.target;
  const stop = target.closest?.("[data-rm-stop]");
  const step = target.closest?.("[data-rm-step]");
  const points = target.closest?.("[data-rm-points]");
  if (stop) {
    choose(root, Number(stop.dataset.rmStop));
    openPop(root, activeIndex, stop);
  } else if (step) stepPop(root, Number(step.dataset.rmStep));
  else if (points) openPop(root, "points", points);
  else if (target.closest?.("[data-rm-close]") || target.matches?.(".rm-pop")) closePop(root); // the cross, or outside the window
  else return false;
  return true;
}
