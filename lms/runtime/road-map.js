/* ==========================================================================
   The interactive road map in every Welcome module.
   The stops come from lms/content/welcome.js. Each stop is a module; its sign
   shows the lessons inside. Status and points come from the learner's progress.
   ========================================================================== */

import {
  escapeHtml,
  getCourseConfig,
  isModuleCompleted,
  isModuleUnlocked,
} from "./course-sync.js";
import { renderFlipCards } from "./lesson-layout.js";
import { renderBar } from "./milestone-page.js";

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
      else if ((isCapstone || number > FREE_MODULES) && !window.DD?.user) status = "Free account needed";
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
      href: status === "Open now" || status === "Done" ? `/${id}` : "",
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

function renderDetail(i) {
  const stop = stops[i];
  return `
    <div class="rm-detail-head">
      <span class="rm-code">${escapeHtml(stop.code)} · ${escapeHtml(stop.sign === stop.code ? "Final project" : stop.sign)}</span>
      <span class="rm-status" data-status="${escapeHtml(stop.status)}">${escapeHtml(stop.status)}</span>
    </div>
    <h3>${escapeHtml(stop.title)}</h3>
    <p>${escapeHtml(stop.goal)}</p>
    ${stop.make.length ? `<p class="rm-make-label">You will make</p><ul class="rm-make">${stop.make.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul>` : ""}
    <div class="rm-detail-foot">
      <button type="button" class="lms-btn" data-rm-step="-1" ${i === 0 ? "disabled" : ""}>← Previous</button>
      <span class="lms-tabular">${i + 1} of ${stops.length}</span>
      <button type="button" class="lms-btn" data-rm-step="1" ${i === stops.length - 1 ? "disabled" : ""}>Next stop →</button>
    </div>`;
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
    <h3>What counts towards finishing</h3>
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
    <p>This is the whole course on one page: <span class="wl-pill">${stops.length - 1} modules</span> <span class="wl-pill">${lessonCount} lessons${written.length < stops.length - 1 ? " ready now" : ""}</span> <span class="wl-pill">1 capstone</span></p>
    <p>You decide how fast you go. The order matters more than the speed, because ==each stop uses what you made at the one before==.</p>

    <div class="lf-stack">
      ${renderBar("Two sides", "Two-Dimensional Thinking", `
        <p>Every lesson teaches two things at the same time. People who learn only the first one are easy to replace.</p>
        ${renderFlipCards(content.dimensions.map(([title, text]) => ({ title, html: escapeHtml(text) })))}`)}
      ${renderBar("Step by step", "Lesson-by-Lesson Flow", `
        <ol class="rm-flow">
          ${stops.map((s) => `<li><span class="rm-flow-sign">${escapeHtml(s.sign)}</span><span><strong>${escapeHtml(s.title)}</strong>${escapeHtml(s.goal)}</span></li>`).join("")}
        </ol>`)}
    </div>

    <section class="wl-block rm" aria-labelledby="rm-title">
      <h2 id="rm-title">Your Journey at a Glance</h2>
      <p>Choose a stop to see what you will learn and make there.</p>
      <div class="rm-map">
        <svg class="rm-road" aria-hidden="true"><path class="rm-road-edge"/><path class="rm-road-line"/><path class="rm-road-done"/></svg>
        <span class="rm-marker" aria-hidden="true"></span>
        <ol class="rm-stops">
          ${stops
            .map((s, i) => {
              // Four stops a row on wide screens. Every second row runs right to left, so the road never jumps.
              const row = Math.floor(i / 4);
              const col = row % 2 ? 4 - (i % 4) : (i % 4) + 1;
              return `
                <li style="--row:${row + 1};--col:${col}">
                  <button type="button" class="rm-stop" data-rm-stop="${i}" data-status="${escapeHtml(s.status)}" aria-pressed="${i === activeIndex}" aria-label="${escapeHtml(`${s.code}: ${s.title}. ${s.sign}. ${s.status}.`)}">
                    ${platform(s)}
                    <span class="rm-label"><span class="rm-sign">${escapeHtml(s.sign)}</span><strong>${escapeHtml(s.title)}</strong></span>
                  </button>
                </li>`;
            })
            .join("")}
        </ol>
      </div>
      <div class="rm-panel">
        <div class="rm-detail" data-rm-detail aria-live="polite">${renderDetail(activeIndex)}</div>
        <button type="button" class="rm-toggle" data-rm-toggle aria-pressed="false">Assessment breakdown</button>
      </div>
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
  const legs = centres.slice(1).map((to, i) => {
    const from = centres[i];
    if (Math.abs(to.y - from.y) < 40) return `L${(from.x + to.x) / 2} ${Math.min(from.y, to.y) - Math.abs(to.x - from.x) / 4} L${to.x} ${to.y}`;
    if (centres.every((c) => Math.abs(c.x - centres[0].x) < 4)) return `L${to.x} ${to.y}`; // phones: one straight road
    const side = from.x > box.width / 2 ? 1 : -1;
    const edge = from.x + side * Math.min(92, side > 0 ? box.width - from.x - 8 : from.x - 8);
    return `L${edge} ${from.y + 44} L${edge} ${to.y - 44} L${to.x} ${to.y}`;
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

function swapDetail(root, html) {
  const detail = root.querySelector("[data-rm-detail]");
  detail.innerHTML = html;
  detail.classList.remove("is-new");
  void detail.offsetWidth; // restarts the transition
  detail.classList.add("is-new");
}

export function handleRoadMapClick(event, root) {
  const stopButton = event.target.closest?.("[data-rm-stop]");
  const step = event.target.closest?.("[data-rm-step]");
  const toggle = event.target.closest?.("[data-rm-toggle]");
  if (!stopButton && !step && !toggle) return false;
  const button = root.querySelector("[data-rm-toggle]");

  if (toggle) {
    const showBreakdown = toggle.getAttribute("aria-pressed") !== "true";
    toggle.setAttribute("aria-pressed", String(showBreakdown));
    toggle.textContent = showBreakdown ? "Back to the stop" : "Assessment breakdown";
    swapDetail(root, showBreakdown ? renderBreakdown() : renderDetail(activeIndex));
    return true;
  }

  activeIndex = stopButton ? Number(stopButton.dataset.rmStop) : activeIndex + Number(step.dataset.rmStep);
  root.querySelectorAll("[data-rm-stop]").forEach((b, i) => b.setAttribute("aria-pressed", String(i === activeIndex)));
  button.setAttribute("aria-pressed", "false");
  button.textContent = "Assessment breakdown";
  swapDetail(root, renderDetail(activeIndex));
  paintRoadMap(root);
  if (step) {
    const same = root.querySelector(`[data-rm-step="${step.dataset.rmStep}"]`);
    (same.disabled ? root.querySelector("[data-rm-step]:not([disabled])") : same).focus({ preventScroll: true });
  } else {
    root.querySelector(".rm-panel").scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  return true;
}
