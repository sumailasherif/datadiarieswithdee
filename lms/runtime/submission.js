/* ==========================================================================
   Milestone submissions, shared by every course.
   Sends a learner's file to their account through window.DD (auth.js) and shows
   the result. "Submitted" appears only after the account confirms it. Without accounts
   (ACCOUNTS is false in auth.js) the file stays in this browser and the page says "Saved".
   Only the submission box and the status text are redrawn, so a learner who is
   writing notes is never interrupted.
   ========================================================================== */

import { escapeHtml, formatFileSize, getAccount } from "./course-sync.js";

const MAX_BYTES = 5 * 1024 * 1024;
const FILE_TYPES = ["pdf", "doc", "docx", "xlsx", "csv", "sql", "ipynb", "zip"];
const TYPE_LABEL = "PDF, Word, XLSX, CSV, SQL, notebook or ZIP. Up to 5 MB.";

const formatDate = (iso) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

const explain = (problem) =>
  !problem?.message || /fetch|network/i.test(problem.message) ? "The connection was lost." : problem.message.replace(/\.?$/, ".");

/* `root` is the page the box is drawn in. `onSignIn` runs just before leaving to sign in. */
export function createSubmission({ root, isCapstone = false, onSignIn }) {
  let account = null;
  const isLocal = () => !!account?.local;
  const sent = () => (isLocal() ? "Saved" : "Submitted");
  const barName = () => (isLocal() ? "Write my answer" : isCapstone ? "Submit capstone" : "Submit drill answer");
  // view: loading | signedOut | unavailable | loadFailed | ready
  let view = "loading";
  let record = null;
  let picked = null;
  let busy = "";
  let error = "";
  let failedAction = "";

  const hasFile = () => !!record?.file_path;
  const hasText = () => !!record?.content?.trim();

  function statusText() {
    if (view === "loading") return "Checking…";
    if (view === "signedOut") return "Not submitted (sign in to submit)";
    if (view === "loadFailed") return "Could not check. Try again below.";
    if (hasFile()) return `${sent()} ${formatDate(record.submitted_at)}`;
    return hasText() ? `${sent()} (written answer)` : isLocal() ? "Not saved yet" : "Not submitted";
  }

  function renderBox() {
    const heading = `<h2 class="ms-submit-title" tabindex="-1" data-submission-title>${isLocal() ? "Save your work" : "Submit your work"}</h2>`;
    const written = `<p class="ms-submit-note">You can also write your answer in the “${barName()}” bar at the bottom of the page.${isLocal() ? " Your work stays in this browser. It is not sent to anyone." : ""}</p>`;
    if (view === "loading") return `${heading}<p class="ms-submit-note">Checking…</p>`;
    if (view === "signedOut") {
      return `${heading}
        <p class="ms-submit-note">Sign in to submit your work. It is free, and your file goes to your own private folder.</p>
        <div class="lms-submission-actions">
          <a class="lms-btn lms-btn-primary" data-submission-action="sign-in" href="/login?next=${encodeURIComponent(window.location.pathname)}">Sign in to submit your work</a>
        </div>`;
    }
    if (view === "loadFailed") {
      return `${heading}
        <p class="ms-submit-error">We could not check your submission. Check your connection and try again.</p>
        <div class="lms-submission-actions"><button type="button" class="lms-btn" data-submission-action="reload">Try again</button></div>`;
    }
    if (view === "unavailable") {
      return `${heading}<p class="ms-submit-note">File uploads are not available right now. ${
        account?.user ? `Write your answer, or paste a link to it, in the “${barName()}” bar at the bottom of the page.` : "Please try again later."
      }</p>`;
    }

    const current = hasFile()
      ? `<div class="lms-file-row ms-file-sent">
           <div class="lms-file-meta">
             <strong class="ms-sent-title">${sent()} ${escapeHtml(formatDate(record.submitted_at))}</strong>
             <span class="lms-file-name">${escapeHtml(record.file_name || "Your file")}</span>
             ${record.file_size ? `<span class="ms-file-size">${escapeHtml(formatFileSize(record.file_size))}</span>` : ""}
           </div>
           <div class="ms-file-actions">
             <button type="button" class="lms-btn lms-btn-sm" data-submission-action="download" ${busy ? "disabled" : ""}>Download</button>
             <button type="button" class="lms-btn lms-btn-sm" data-submission-action="remove" ${busy ? "disabled" : ""}>${busy === "remove" ? "Removing…" : "Remove"}</button>
           </div>
         </div>`
      : "";
    const choice = picked
      ? `<div class="lms-file-row">
           <div class="lms-file-meta">
             <span class="lms-file-name">${escapeHtml(picked.name)}</span>
             <span class="ms-file-size">${escapeHtml(formatFileSize(picked.size))}. ${isLocal() ? "Not saved yet." : "Not submitted yet."}</span>
           </div>
           <div class="ms-file-actions">
             <button type="button" class="lms-btn lms-btn-sm" data-submission-action="clear" ${busy ? "disabled" : ""}>Choose another</button>
             <button type="button" class="lms-btn lms-btn-primary lms-btn-sm" data-submission-action="submit" ${busy ? "disabled" : ""}>${
               busy === "submit" ? (isLocal() ? "Saving…" : "Uploading…") : failedAction === "submit" ? "Try again" : hasFile() ? "Replace my file" : isLocal() ? "Save" : "Submit"
             }</button>
           </div>
         </div>`
      : `<label class="lms-dropzone">
           <input type="file" class="lms-dropzone-input" data-submission-file accept="${FILE_TYPES.map((t) => `.${t}`).join(",")}" ${busy ? "disabled" : ""} />
           <span class="lms-dropzone-title">${hasFile() ? "Replace your file" : "Choose a file, or drop it here"}</span>
           <span class="lms-dropzone-sub">${TYPE_LABEL}</span>
         </label>`;
    return `${heading}${current}${choice}
      ${error ? `<p class="ms-submit-error">${escapeHtml(error)}</p>` : ""}
      ${written}`;
  }

  function paint({ announce = "", focusTitle = false } = {}) {
    root.querySelectorAll("[data-submission-status]").forEach((el) => (el.textContent = statusText()));
    root.querySelectorAll("[data-submission-count]").forEach((el) => (el.textContent = hasFile() || hasText() ? "1" : "0"));
    const box = root.querySelector("[data-submission-box]");
    if (!box) return;
    box.innerHTML = renderBox();
    if (announce) root.querySelector("[data-submission-live]").textContent = announce;
    if (focusTitle) box.querySelector("[data-submission-title]")?.focus({ preventScroll: true });
  }

  async function load() {
    view = "loading";
    paint();
    account = await getAccount();
    if (!account?.client) view = "unavailable";
    else if (!account.user) view = "signedOut";
    else {
      const result = await account.getSubmission();
      record = result.data || null;
      view = result.error ? (result.notSetUp ? "unavailable" : "loadFailed") : "ready";
    }
    paint();
  }

  function pick(file) {
    const type = file.name.includes(".") ? file.name.split(".").pop().toLowerCase() : "";
    failedAction = "";
    error = "";
    if (!FILE_TYPES.includes(type)) error = `“${file.name}” is not a type we accept. Use ${TYPE_LABEL}`;
    else if (file.size > MAX_BYTES) error = `“${file.name}” is ${formatFileSize(file.size)}. The limit is 5 MB.`;
    else if (!file.size) error = `“${file.name}” is empty. Choose another file.`;
    picked = error ? null : file;
    paint({ announce: error || `${file.name} chosen. ${isLocal() ? "Not saved yet." : "Not submitted yet."}`, focusTitle: true });
  }

  async function run(action, work, doneMessage) {
    busy = action;
    error = "";
    failedAction = "";
    paint({ announce: action === "submit" ? (isLocal() ? "Saving…" : "Uploading…") : "", focusTitle: true });
    let result;
    try {
      result = await work();
    } catch {
      result = { error: {} };
    }
    busy = "";
    if (result.error) {
      failedAction = action;
      error = `${action === "submit" ? `Your file was not ${isLocal() ? "saved" : "submitted"}.` : "That did not work."} ${explain(result.error)} Please try again.`;
      paint({ announce: error, focusTitle: true });
      return;
    }
    if ("data" in result) record = result.data;
    if (action === "submit") picked = null;
    paint({ announce: doneMessage, focusTitle: true });
  }

  /* Returns true when the event belonged to the submission box. */
  function handle(event) {
    const input = event.target.closest?.("[data-submission-file]");
    if (input) {
      if (event.type === "change" && input.files?.[0]) pick(input.files[0]);
      return true;
    }
    const button = event.type === "click" && event.target.closest?.("[data-submission-action]");
    if (!button) return false;
    const action = button.dataset.submissionAction;
    if (action === "sign-in") onSignIn?.();
    if (action === "reload") load();
    if (action === "clear") {
      picked = null;
      error = "";
      failedAction = "";
      paint({ focusTitle: true });
    }
    if (action === "submit" && picked && !busy) run("submit", () => account.submitFile(picked), `Your work is ${isLocal() ? "saved" : "submitted"}.`);
    if (action === "download" && !busy) {
      run("download", async () => {
        const link = await account.downloadSubmission(record);
        if (link.error) return link;
        window.location.assign(link.url);
        return {};
      }, "Your download is starting.");
    }
    if (action === "remove" && !busy && window.confirm("Remove your file? You can add it again later.")) {
      run("remove", () => account.removeFile(record), "Your file was removed.");
    }
    return true;
  }

  // The written answer bar (auth.js) tells us when it saves.
  window.addEventListener("dd:submission-saved", () => !busy && load());
  load();
  return { handle, paint };
}
