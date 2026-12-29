/* ==========================================================================
   The badge a learner gets for finishing a module, in every course.
   Names live in lms/content/badges.js. Styles: "Module badges" in
   lms/styles/course-tokens.css.
   ========================================================================== */

import { BADGES, WELCOME_BADGE } from "../content/badges.js";
import { escapeHtml, getCourseConfig } from "./course-sync.js";

const STAR = "M0-11 3.2-3.7 11-3.4 4.9 1.5 7 9 0 4.7-7 9-4.9 1.5-11-3.4-3.2-3.7Z";
const SHIELD = "M200 14C236 38 292 50 352 52Q366 53 366 68V262C366 338 300 392 200 436C100 392 34 338 34 262V68Q34 53 48 52C108 50 164 38 200 14Z";

/* Modules get an ink shield with a terracotta ribbon. Capstones swap the two colours. */
export function renderBadge(modMeta, { logo = "/brand/icon-192.png", style = "" } = {}) {
  const [top, bottom] = modMeta.isWelcome ? WELCOME_BADGE : BADGES[modMeta.id] || ["Module", "Complete"];
  const isCapstone = modMeta.id.endsWith("-capstone");
  const [body, side, band, fold] = isCapstone ? ["#96523a", "#7f4430", "#202943", "#141b2e"] : ["#202943", "#19213a", "#a96347", "#6f3c29"];
  const size = Math.min(58, Math.floor(500 / Math.max(top.length, bottom.length)));
  const star = (x) => `<path class="bd-star" d="${STAR}" transform="translate(${x} 292) scale(1.2)" fill="#ffffff"/>`;
  return `
    <svg class="bd-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" role="img" aria-label="${escapeHtml(`${top} ${bottom} badge, ${modMeta.code}`)}" font-family="'Plus Jakarta Sans', system-ui, sans-serif" text-anchor="middle">
      ${style}
      <defs><clipPath id="bd-clip"><path d="${SHIELD}"/></clipPath></defs>
      <g class="bd-shield">
        <path d="${SHIELD}" fill="${body}"/>
        <g clip-path="url(#bd-clip)">
          <path d="M200 0H400V450H200Z" fill="${side}"/>
          <g fill="none" stroke="#ffffff" stroke-opacity="0.13" stroke-width="2">
            <circle cx="96" cy="30" r="46"/><circle cx="304" cy="30" r="46"/>
            <circle cx="28" cy="140" r="34"/><circle cx="372" cy="140" r="34"/>
            <circle cx="28" cy="222" r="34"/><circle cx="372" cy="222" r="34"/>
          </g>
          <path class="bd-shine" d="M-150 0H-70L-190 450H-270Z" fill="#ffffff" fill-opacity="0.16"/>
        </g>
        <path d="${SHIELD}" fill="none" stroke="#d9a58d" stroke-width="3" transform="translate(200 225) scale(0.94) translate(-200 -225)"/>
        <image href="${logo}" x="118" y="70" width="34" height="34"/>
        <text x="160" y="95" text-anchor="start" font-size="23" font-weight="700" fill="#ffffff">Emberlern</text>
      </g>
      <g class="bd-name" font-size="${size}" font-weight="800" fill="#ffffff" letter-spacing="-1.5">
        <text x="200" y="176">${escapeHtml(top)}</text>
        <text x="200" y="${176 + size + 4}">${escapeHtml(bottom)}</text>
      </g>
      <g class="bd-ribbon">
        <path d="M4 276H50V328H4L20 302Z M396 276H350V328H396L380 302Z" fill="${band}"/>
        <path d="M22 318V328L50 340V318Z M378 318V328L350 340V318Z" fill="${fold}"/>
        <path d="M22 264H378V320H22Z" fill="${band}"/>
        ${star(66)}${star(334)}
        <text x="200" y="301" font-size="25" font-weight="800" letter-spacing="2" fill="#ffffff">${escapeHtml(modMeta.code.toUpperCase())}</text>
      </g>
      <g class="bd-year">
        <path d="M124 362H158M242 362H276" stroke="#ffffff" stroke-opacity="0.4" stroke-width="2"/>
        <text x="200" y="370" font-size="22" font-weight="700" fill="#ffffff">${new Date().getFullYear()}</text>
      </g>
    </svg>`;
}

const asDataUrl = (url) =>
  fetch(url)
    .then((r) => r.blob())
    .then((blob) => new Promise((done, fail) => {
      const reader = new FileReader();
      reader.onload = () => done(reader.result);
      reader.onerror = fail;
      reader.readAsDataURL(blob);
    }));

/* A picture file cannot load the site's font or logo, so both are placed inside it first. */
async function saveBadge(modMeta) {
  const [font, logo] = await Promise.all([asDataUrl("/brand/fonts/plus-jakarta-sans.woff2"), asDataUrl("/brand/icon-192.png")]);
  const style = `<style>@font-face{font-family:"Plus Jakarta Sans";src:url(${font}) format("woff2");font-weight:400 800}</style>`;
  const svg = renderBadge(modMeta, { logo, style }).trim().replace("<svg ", '<svg width="1200" height="1350" ');
  const image = new Image();
  image.src = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1350;
  canvas.getContext("2d").drawImage(image, 0, 0, 1200, 1350);
  URL.revokeObjectURL(image.src);
  const file = await new Promise((done) => canvas.toBlob(done, "image/png"));
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = `emberlern-badge-${modMeta.id}.png`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

/* Opens the badge. The promise gives true when the learner chooses to go on to the next module,
   and false when they close it and stay. */
export function showBadge({ modMeta, nextModule = null, courseId, isNew = true }) {
  const done = modMeta.isWelcome ? "the Welcome module" : modMeta.id.endsWith("-capstone") ? "the capstone" : modMeta.code;
  const title = !isNew ? "Your badge" : modMeta.id.endsWith("-capstone") ? "You finished the course!" : "You earned a badge!";
  const dialog = document.createElement("dialog");
  dialog.className = "bd-pop";
  dialog.setAttribute("aria-labelledby", "bd-title");
  dialog.innerHTML = `
    <div class="bd-card">
      <button type="button" class="bd-close" data-badge="close" aria-label="Close">×</button>
      <div class="bd-stage"><span class="bd-rays" aria-hidden="true">${"<i></i>".repeat(16)}</span>${renderBadge(modMeta)}</div>
      <h2 id="bd-title">${title}</h2>
      <p>You completed <strong>${escapeHtml(done)}</strong>${modMeta.isWelcome ? "" : `: ${escapeHtml(modMeta.title)}`}. Well done for putting in the work.</p>
      <div class="bd-actions">
        ${nextModule ? `<button type="button" class="lms-btn lms-btn-primary" data-badge="next">Continue to ${escapeHtml(nextModule.code)} →</button>` : `<a class="lms-btn lms-btn-primary" href="${getCourseConfig(courseId).portalHref}">See all courses →</a>`}
        <button type="button" class="lms-btn" data-badge="save">Save badge</button>
      </div>
      <p class="bd-note" role="status"></p>
    </div>`;
  document.body.append(dialog);
  dialog.showModal();
  dialog.querySelector(".bd-actions .lms-btn-primary").focus({ preventScroll: true });
  if (isNew) setTimeout(() => dialog.isConnected && window.DDMotion?.celebrate({ into: dialog }), 650);

  return new Promise((resolve) => {
    let goOn = false;
    dialog.addEventListener("close", () => {
      dialog.remove();
      resolve(goOn);
    });
    dialog.addEventListener("click", (event) => {
      const action = event.target === dialog ? "close" : event.target.closest("[data-badge]")?.dataset.badge;
      if (action === "save") {
        saveBadge(modMeta).catch(() => {
          dialog.querySelector(".bd-note").textContent = "The badge could not be saved. Check your connection and try again.";
        });
      } else if (action) {
        goOn = action === "next";
        dialog.close();
      }
    });
  });
}
