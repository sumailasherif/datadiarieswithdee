/* ==========================================================================
   The Welcome module that opens every course, shared by all of them.
   Words: lms/content/welcome.js. Photos: lms/content/photos.js.
   Styles: lms/styles/welcome.css. The road map page is in road-map.js.
   ========================================================================== */

import WELCOME from "../content/welcome.js";
import { TOOLKIT_PHOTO, WELCOME_PHOTOS, renderPhoto } from "../content/photos.js";
import { escapeHtml, getCourseConfig, saveCourseStore, welcomeIdOf } from "./course-sync.js";
import { renderWelcomeCard } from "./course-outline.js";
import { renderFlipCards, withNames } from "./lesson-layout.js";
import { handleRoadMapClick, paintRoadMap, renderRoadMap } from "./road-map.js";

const ICONS = {
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M19 19v2H6"/>',
  file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.7-.9 1.4M12 16.5v.1"/>',
  flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  map: '<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
  heart: '<path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c1.9.9 3 2.9 3 5.5"/>',
  shield: '<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
  chat: '<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M8.5 10.5h7M8.5 14h4.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10.5 9 4.5 3-4.5 3z"/>',
  camera: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><path d="M16.5 7.5v.1"/>',
  link: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 11v5M8 8v.1M12 16v-5M12 13c0-1.5 4-2.5 4 .5V16"/>',
};
const icon = (name) =>
  `<svg class="wl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.file}</svg>`;

/* ==highlight== and **bold**, for words written in the content file. */
const rich = (text) =>
  escapeHtml(text)
    .replace(/==(.+?)==/g, "<mark>$1</mark>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const paragraphs = (lines) => lines.map((line) => `<p>${withNames(rich(line))}</p>`).join("");

/* ---------- Blocks any page can use ---------- */

const banner = (label, title, place = "top") => `
  <div class="wl-banner" data-place="${place}">
    <span class="wl-banner-label">${escapeHtml(label)}</span>
    <strong>${escapeHtml(title)}</strong>
  </div>`;

const stat = ([figure, text, source, href, iconName]) => `
  <aside class="wl-stat" aria-label="Key fact">
    <span class="wl-stat-icon">${icon(iconName)}</span>
    <p class="wl-stat-text"><strong class="wl-stat-figure">${escapeHtml(figure)}</strong> ${rich(text)}
      <small>Source: <a href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${escapeHtml(source)}</a></small>
    </p>
  </aside>`;

const cards = (items, { numbered = false } = {}) => `
  <ul class="wl-cards" data-count="${items.length}">
    ${items
      .map(
        ([title, text, iconName], i) => `
        <li>${iconName ? icon(iconName) : numbered ? `<span class="wl-num" aria-hidden="true">${i + 1}</span>` : ""}
          <strong>${escapeHtml(title)}</strong><p>${rich(text)}</p></li>`,
      )
      .join("")}
  </ul>`;

const flipPair = (title, pairs) => `
  <section class="wl-block">
    <h2>${escapeHtml(title)}</h2>
    ${renderFlipCards(pairs.map(([front, back]) => ({ title: front, html: rich(back) })))}
  </section>`;

/* ---------- Meet your guides: the real team, as described on the home page ---------- */

const GUIDES = [
  ["dee", "Deborah Boluwatife Adeolu", "Founder and Project Lead", "Leads the project and brings together the mentors, partners and live events."],
  ["amara", "Amara Florence Okeke", "Curriculum Lead", "Designs the learning tracks, module drills and capstone projects."],
  ["tayyaba", "Tayyaba Noor Ansari", "Frontend and STEM Educator Lead", "Makes the site easy to use and writes beginner-friendly tutorials."],
  ["sherif", "Sumaila Sherif", "AI and Entrepreneurship Lead", "Leads the AI tools, startup stories and platform features."],
  ["belinda", "Belinda", "Content Lead", "Plans and edits the content so that every page is clear and consistent."],
  ["anita", "Anita Nsiah Donkor", "Creative Lead", "Looks after the visual identity, and co-leads AI and entrepreneurship."],
];
let guideIndex = 0;

const guideBio = ([, name, role, bio]) => `<strong>${escapeHtml(name)}</strong><span>${escapeHtml(role)}</span><p>${escapeHtml(bio)}</p>`;

const guides = () => `
  <section class="wl-block">
    <h2>Meet Your Guides</h2>
    <p>These are the people behind the course. Choose a photo to read more.</p>
    <div class="wl-guides">
      ${GUIDES.map(
        ([file, name], i) => `
        <button type="button" class="wl-guide" data-guide="${i}" aria-pressed="${i === guideIndex}">
          <img src="/IMAGES/team/${file}.jpg" width="160" height="160" alt="" loading="lazy">
          <span>${escapeHtml(name)}</span>
        </button>`,
      ).join("")}
    </div>
    <div class="wl-guide-bio" data-guide-bio aria-live="polite">${guideBio(GUIDES[guideIndex])}</div>
  </section>`;

/* ---------- Support: the learners' WhatsApp group and our official email ---------- */

const SUPPORT_EMAIL = "datadiarieswithdee@gmail.com";
/* Paste the group's invite link here (https://chat.whatsapp.com/...). Until then the button opens an email to us. */
const WHATSAPP_GROUP = "";
const GROUP_NAME = "Data Diaries With Dee Emberlern";

const joinGroup = () => {
  const href = WHATSAPP_GROUP || `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Please add me to the ${GROUP_NAME} WhatsApp group`)}`;
  return `
  <section class="wl-join">
    ${icon("chat")}
    <div>
      <h2>Join Our WhatsApp Group</h2>
      <p>The ${GROUP_NAME} group is where learners from every course meet, ask questions and encourage each other. It is free.</p>
      <a class="lms-btn lms-btn-primary" href="${href}" ${WHATSAPP_GROUP ? 'target="_blank" rel="noopener"' : ""}>Join group</a>
      <small>${WHATSAPP_GROUP ? "" : "This opens an email to us, and we will send you the invite. "}Other members can see your phone number in a WhatsApp group.</small>
    </div>
  </section>`;
};

/* ---------- Readiness check ---------- */

const ANSWERS = ["Yes", "Nearly", "Not yet"];
const readyKey = (courseId) => `${welcomeIdOf(courseId)}-ready`;

function readySummary(answers, total) {
  const given = answers.filter((a) => a !== undefined && a !== null);
  if (given.length < total) return `${given.length} of ${total} answered`;
  return given.every((a) => a === 0)
    ? "You are ready. Go straight on to the Knowledge Check."
    : "You can start now. Try the tips above in your first week.";
}

function readiness(content, courseId, store) {
  const answers = store.quizResults?.[readyKey(courseId)]?.answers || [];
  return `
    <form class="wl-ready" data-ready>
      ${content.ready
        .map(
          ([statement, tip], i) => `
          <fieldset>
            <legend>${escapeHtml(statement)}</legend>
            <div class="wl-ready-options">
              ${ANSWERS.map(
                (label, a) => `<label><input type="radio" name="ready-${i}" value="${a}" data-ready-question="${i}" ${answers[i] === a ? "checked" : ""}><span>${label}</span></label>`,
              ).join("")}
            </div>
            <p class="wl-tip" ${answers[i] > 0 ? "" : "hidden"}><strong>Try this:</strong> ${escapeHtml(tip)}</p>
          </fieldset>`,
        )
        .join("")}
      <p class="wl-ready-summary" data-ready-summary role="status">${readySummary(answers, content.ready.length)}</p>
    </form>`;
}

/* ---------- The pages, in order ---------- */

const isPlanned = (content) => content.stops.some(([id]) => !id);

const PAGES = [
  {
    rawId: "overview",
    title: (c, courseTitle) => `Welcome to ${courseTitle}`,
    menu: "Welcome and overview",
    body: (c, { courseId }) => `
      <p class="wl-lead">${escapeHtml(c.overview.headline)}</p>
      ${paragraphs(c.overview.intro)}
      <section class="wl-block">
        <h2>What You're About to Build</h2>
        <ol class="wl-build">${c.overview.build.map(([title, text]) => `<li><strong>${escapeHtml(title)}</strong><span>${escapeHtml(text)}</span></li>`).join("")}</ol>
      </section>
      ${renderPhoto(WELCOME_PHOTOS[courseId].overview)}
      <section class="wl-block">
        <h2>What You'll Gain Along the Way</h2>
        <ul class="wl-ticks">${c.overview.gain.map((g) => `<li>${escapeHtml(g)}</li>`).join("")}</ul>
      </section>
      ${banner("Before you go on", c.overview.close, "bottom")}`,
  },
  {
    rawId: "story",
    title: (c) => c.hook.title,
    body: (c, { courseId }) => `
      ${renderPhoto(WELCOME_PHOTOS[courseId].hook, { first: true })}
      ${paragraphs(c.hook.lines)}
      ${flipPair(...c.hook.choice)}
      ${paragraphs([c.hook.close])}`,
  },
  {
    rawId: "why",
    title: (c) => c.why.title,
    ask: (c) => c.why.ask,
    body: (c) => `
      ${banner(c.short, c.why.banner)}
      ${stat(c.why.stat)}
      <section class="wl-block"><h2>Three Things You Will Bring</h2>${cards(c.why.pillars, { numbered: true })}</section>
      ${guides()}`,
  },
  {
    rawId: "platform",
    title: () => "Finding Your Way Around",
    body: () => `
      <p>Everything in the course sits in ==one list on the left==. On a phone, tap the ☰ button to open it.</p>
      <div class="wl-tour">
        <div class="wl-mock" aria-hidden="true">
          <div class="wl-mock-row is-module"><b>1</b><span>Module 01</span>${icon("check")}</div>
          <div class="wl-mock-row is-sub"><b>2</b><span>Sub-module</span></div>
          <div class="wl-mock-row">${icon("file")}<span>Finished lesson</span>${icon("check")}</div>
          <div class="wl-mock-row is-active"><b>3</b>${icon("file")}<span>You are here</span></div>
          <div class="wl-mock-row"><b>4</b>${icon("quiz")}<span>Knowledge Check</span></div>
          <div class="wl-mock-row"><b>5</b>${icon("flag")}<span>Milestone</span></div>
        </div>
        <ol class="wl-tour-list">
          <li><strong>Module.</strong> One big topic. Choose any module to see what is inside.</li>
          <li><strong>Sub-module.</strong> A small group of lessons that belong together.</li>
          <li><strong>Lesson.</strong> The coloured row is the page you are on. A green tick means it is done.</li>
          <li><strong>Knowledge Check.</strong> A few questions at the end of each sub-module.</li>
          <li><strong>Milestone.</strong> The piece of work you make at the end of a module.</li>
        </ol>
      </div>
      <section class="wl-block">
        <h2>How You Move Forward</h2>
        ${cards([
          ["Read and continue", "Use ==Continue== at the bottom of each page. It marks the lesson as done.", "book"],
          ["Pass the checks", "Get two thirds of the answers right. You can try again as often as you like.", "quiz"],
          ["Open the next module", "Mark the module complete, then go on to the next one. Every module is open, so you can also look ahead.", "flag"],
        ])}
      </section>
      <p>Your progress and notes are saved ==in this browser on this device==. If you clear your browser data or change devices, they do not move with you.</p>`,
  },
  {
    rawId: "road-map",
    title: () => "Your Road Map",
    body: (c, ctx) => renderRoadMap(c, ctx),
  },
  {
    rawId: "news",
    title: () => "Staying in the Loop",
    body: () => `
      <p>New lessons, live sessions and events are shared in these places. Follow ==the one you already use==, so you do not miss anything.</p>
      <ul class="wl-links">
        <li><a href="https://www.youtube.com/@thedatadiarieswithdee" target="_blank" rel="noopener">${icon("play")}<span><strong>YouTube</strong>Recorded sessions and tutorials</span></a></li>
        <li><a href="https://www.instagram.com/adeolu_deborah" target="_blank" rel="noopener">${icon("camera")}<span><strong>Instagram</strong>Short updates and event news</span></a></li>
        <li><a href="https://www.linkedin.com/in/debbie-adeolu-boluwatife/" target="_blank" rel="noopener">${icon("link")}<span><strong>LinkedIn</strong>Career posts and announcements</span></a></li>
        <li><a href="mailto:datadiarieswithdee@gmail.com">${icon("mail")}<span><strong>Email</strong>Questions about a lesson or your account</span></a></li>
      </ul>
      ${banner("Good to know", "There are no deadlines. Choose a regular study time and put it in your calendar now.", "bottom")}`,
  },
  {
    rawId: "assessments",
    title: () => "Assessments and How You Finish",
    body: (c) => `
      <p>Nobody gives you a grade here. Each piece of work shows you ==what you can do and what to practise again==.</p>
      ${cards([
        ["Knowledge Checks", "Three or four questions after each sub-module. You need ==two thirds== right, and you can retry.", "quiz"],
        ["Activities", "Two or three short reflections before each milestone. They are for you, and your answers stay on your device.", "book"],
        ["Milestones", "One practical task per module. You need a free account to submit it.", "flag"],
        ["Capstone", "One larger project at the end that uses everything you learned.", "map"],
      ])}
      <section class="wl-block">
        <h2>To Finish the Course</h2>
        <ul class="wl-ticks">
          <li>Pass every Knowledge Check.</li>
          <li>Complete the milestone for each module.</li>
          <li>Mark every module complete.</li>
          <li>Finish and submit the capstone.</li>
        </ul>
        ${isPlanned(c) ? "<p>Some modules are still being written. You can finish the ones that are open now and come back for the rest.</p>" : ""}
      </section>
      <p>Every module is ==open to everyone==, and the whole course is free. You only need a free account to save and submit your work.</p>`,
  },
  {
    rawId: "toolkit",
    title: () => "Your Toolkit",
    body: (c, { courseId }) => `
      ${renderPhoto(WELCOME_PHOTOS[courseId].toolkit || TOOLKIT_PHOTO, { first: true })}
      <p>You will build these as you go. By the end you have ==a set of tools you can use at work==.</p>
      <ul class="wl-toolkit">
        ${c.toolkit
          .map(([title, text, href]) => `<li>${icon("file")}<div><strong>${escapeHtml(title)}</strong><p>${escapeHtml(text)}</p>${href ? `<a href="${href}">Go to the downloads</a>` : ""}</div></li>`)
          .join("")}
      </ul>
      <section class="wl-block"><h2>What You Need</h2><p>${escapeHtml(c.tools)}</p></section>`,
  },
  {
    rawId: "community",
    title: () => "Community and Code of Conduct",
    ask: () => ["Who could you tell about this course, so that they ask you how it is going?"],
    body: (c, { courseId }) => `
      ${WELCOME_PHOTOS[courseId].community ? renderPhoto(WELCOME_PHOTOS[courseId].community, { first: true }) : `<figure class="lms-photo">
        <img src="/IMAGES/gallery-1.jpg" width="800" height="533" alt="Training graduates holding their certificates at a Data Diaries With Dee event" fetchpriority="high">
        <figcaption>Graduates of our data analytics training with STEMinist.</figcaption>
      </figure>`}
      <p>People who learn together ==keep going for longer==. Share your work, ask questions and help someone who is one step behind you.</p>
      ${flipPair("How We Treat Each Other", [
        ["Be kind", "Comment on the work, not the person. Everyone here was a beginner once."],
        ["Be honest", "Submit your own work. If AI or a friend helped, say so."],
        ["Protect privacy", "Never share real client details, passwords or private messages."],
        ["Ask early", "Say what you tried and where you stopped. That makes it easier to help you."],
      ])}
      <p>If someone treats you badly, email <a href="mailto:datadiarieswithdee@gmail.com">datadiarieswithdee@gmail.com</a>.</p>`,
  },
  {
    rawId: "support",
    title: () => "You Are Not Learning Alone",
    menu: "Support and community group",
    body: (c, { courseId }) => `
      ${renderPhoto(WELCOME_PHOTOS[courseId].support, { first: true })}
      <p>Everyone gets stuck at some point. It does not mean you are bad at this. It means you have reached ==something worth learning==, and there are people here to help.</p>
      ${joinGroup()}
      <section class="wl-block">
        <h2>What the Group Is For</h2>
        ${cards([
          ["Ask questions", "Share the lesson you are on and where you stopped. Someone else may have had the same problem.", "quiz"],
          ["Find study partners", "Meet people taking the same course, and agree on a time to study.", "users"],
          ["Share your wins", "Finished a module or a milestone? Tell the group, so we can celebrate with you.", "flag"],
          ["Help someone else", "Explaining an idea is one of the best ways to remember it.", "heart"],
        ])}
      </section>
      ${renderPhoto(WELCOME_PHOTOS[courseId].supportTeam)}
      <section class="wl-block">
        <h2>How to Ask for Help</h2>
        <ol class="wl-build">
          <li><strong>Say where you are</strong><span>Give the course, the module and the lesson.</span></li>
          <li><strong>Say what you tried</strong><span>One or two sentences are enough.</span></li>
          <li><strong>Show what happened</strong><span>Add a screenshot, but hide passwords and private details first.</span></li>
        </ol>
      </section>
      <section class="wl-block">
        <h2>Email Us</h2>
        <p>Write to us about your account, your progress, a file you submitted or anything private.</p>
        <ul class="wl-links">
          <li><a href="mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Help with ${c.short}`)}">${icon("mail")}<span><strong>Our official email</strong>${SUPPORT_EMAIL}</span></a></li>
        </ul>
      </section>`,
  },
  {
    rawId: "ready",
    title: () => "Are You Ready?",
    body: (c, { courseId, store }) => `
      <p>Five quick questions. There are ==no wrong answers==, and nothing here stops you from starting.</p>
      ${readiness(c, courseId, store)}`,
  },
];

/* The Welcome pages in the same shape as lessons, so the course shell can show them. */
export function getWelcomeLessons(courseId) {
  const content = WELCOME[courseId];
  if (!content) return null;
  const { courseTitle } = getCourseConfig(courseId);
  return PAGES.map((page, i) => {
    const title = page.title(content, courseTitle);
    return {
      id: `${welcomeIdOf(courseId)}-${page.rawId}`,
      rawId: page.rawId,
      anchor: `#${page.rawId}`,
      order: i + 1,
      code: "",
      title,
      menuTitle: page.menu || title,
      duration: "",
      isWelcome: true,
      ask: page.ask?.(content),
      video: null,
      page,
    };
  });
}

/* One sub-module, so there is one Knowledge Check at the very end. */
export const getWelcomeSubs = (courseId) => [
  { title: "Before You Start", lessons: PAGES.map((p) => p.rawId), quiz: WELCOME[courseId].quiz },
];

export function renderWelcomePage(lesson, { courseId, store }) {
  // Highlights in the page templates above use the same ==marks== as the content file.
  const body = lesson.page.body(WELCOME[courseId], { courseId, store }).replace(/==(.+?)==/g, "<mark>$1</mark>");
  return `
    ${lesson.rawId === "overview" ? renderWelcomeCard({ courseId, config: getCourseConfig(courseId) }) : `<header class="lms-editorial-header">
      <div class="lms-lesson-place"><span>Welcome to ${escapeHtml(WELCOME[courseId].short)}</span></div>
      <h1 class="lms-editorial-h1">${escapeHtml(lesson.title)}</h1>
    </header>`}
    <div class="wl-page">${body}</div>`;
}

/* Connects the guide cards, the readiness check and the road map. */
export function listenForWelcome({ root, courseId, getStore }) {
  root.addEventListener("click", (event) => {
    if (handleRoadMapClick(event, root)) return;
    const guide = event.target.closest?.("[data-guide]");
    if (!guide) return;
    guideIndex = Number(guide.dataset.guide);
    root.querySelectorAll("[data-guide]").forEach((b) => b.setAttribute("aria-pressed", String(b === guide)));
    const bio = root.querySelector("[data-guide-bio]");
    bio.innerHTML = guideBio(GUIDES[guideIndex]);
    bio.classList.remove("is-new");
    void bio.offsetWidth; // restarts the fade
    bio.classList.add("is-new");
  });

  root.addEventListener("change", (event) => {
    const input = event.target.closest?.("[data-ready-question]");
    if (!input) return;
    const store = getStore();
    const key = readyKey(courseId);
    const answers = [...(store.quizResults?.[key]?.answers || [])];
    answers[Number(input.dataset.readyQuestion)] = Number(input.value);
    store.quizResults = { ...store.quizResults, [key]: { answers } };
    saveCourseStore(store, courseId);
    input.closest("fieldset").querySelector(".wl-tip").hidden = input.value === "0";
    root.querySelector("[data-ready-summary]").textContent = readySummary(answers, WELCOME[courseId].ready.length);
  });

  window.addEventListener("resize", () => paintRoadMap(root));
}

export { paintRoadMap };
