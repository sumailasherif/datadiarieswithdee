/* ==========================================================================
   "Module activities": a short page before each milestone, in every course.
   Words live in lms/content/activities.js. Styles: "Module activities" in
   lms/styles/course-tokens.css.
   ========================================================================== */

import { ACTIVITIES } from "../content/activities.js";
import { escapeHtml } from "./course-sync.js";

const COUNT_WORDS = { 1: "One", 2: "Two", 3: "Three" };

const withMarks = (text) => escapeHtml(text).replace(/==([^=]+)==/g, "<mark>$1</mark>");

/* The lesson entry for a module's activities, or null when it has none. */
export function getActivitiesLesson(moduleId) {
  const activities = ACTIVITIES[moduleId];
  if (!activities) return null;
  return {
    id: `${moduleId}-activities`,
    anchor: "#activities",
    rawId: "activities",
    code: "Activities",
    title: "Module activities",
    minutes: activities.length * 5,
    duration: `${activities.length * 5} minutes`,
    isActivities: true,
  };
}

export function renderActivitiesPage({ moduleId, modMeta }) {
  const activities = ACTIVITIES[moduleId] || [];
  const plural = activities.length === 1 ? "activity" : "activities";
  return `
    <header class="lms-editorial-header ms-header">
      <h1 class="lms-editorial-h1">${escapeHtml(modMeta.code)} Activities</h1>
      <p class="act-intro">${COUNT_WORDS[activities.length] || activities.length} short ${plural}, about five minutes each. There is nothing to hand in.</p>
    </header>

    <div class="ms-banner act-banner" aria-hidden="true">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="xMinYMid slice">
        <defs>
          <pattern id="act-cross" width="22" height="15" patternUnits="userSpaceOnUse">
            <path d="M8 4.5l6 6M14 4.5l-6 6" stroke="#d9a58d" stroke-width="1.6" />
          </pattern>
        </defs>
        <rect x="560" width="640" height="96" fill="url(#act-cross)" opacity="0.28" />
        <g fill="none">
          <path d="M0 50H116V0" stroke="#a96347" stroke-width="8" />
          <path d="M0 26H92V0" stroke="#d9a58d" stroke-width="2" />
          <path d="M0 82H340V120" stroke="#d9a58d" stroke-width="2" />
          <path d="M188 90H332V120" stroke="#d9a58d" stroke-width="2" />
          <path d="M386 120V103H1200" stroke="#a96347" stroke-width="8" />
        </g>
      </svg>
      <span>Individual Activity</span>
    </div>

    <div class="lms-editorial-body act-list">
      ${activities
        .map(
          ([title, intro, prompts], i) => `
            <section class="act-item">
              <h2>Activity ${i + 1}: ${escapeHtml(title)}</h2>
              <p>${withMarks(intro)}</p>
              <ul class="list">${prompts.map((prompt) => `<li>${withMarks(prompt)}</li>`).join("")}</ul>
            </section>`,
        )
        .join("")}
    </div>
  `;
}
