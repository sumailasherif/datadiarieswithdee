/* ==========================================================================
   Lesson layout, shared by every course.
   Turns long lesson text into short, scannable parts:
   - an opening paragraph, then the key points
   - longer explanations behind a plus button (native <details>, works by keyboard)
   - worked examples and notes behind the same button
   Lesson wording is never dropped. It is only moved or folded.
   ========================================================================== */

const FOLD_OVER_WORDS = 32;
const SHORT_SECTION_WORDS = 45;
const ABBREVIATION = /(?:\b(?:Dr|Mr|Mrs|Ms|vs|etc|No|St|e\.g|i\.e)|\b[A-Z])\.$/;

const words = (text) => (text.trim().match(/\S+/g) || []).length;
const isParagraph = (el) => !!el && el.tagName === "P";
const introducesNext = (p) => /:\s*$/.test(p.textContent);

/* Character offset where the sentence that passes `minWords` ends, or -1. */
function sentenceEnd(text, minWords) {
  const stop = /[.?!]["”’')\]]*(?=\s+["“‘'([]?[A-Z₦$0-9])/g;
  let match;
  while ((match = stop.exec(text))) {
    const end = match.index + match[0].length;
    const before = text.slice(0, match.index + 1);
    if (!ABBREVIATION.test(before) && words(before) >= minWords) return end;
  }
  return -1;
}

/* Splits a paragraph after a sentence and keeps links, bold and code intact.
   Returns the opening; `p` is left holding the rest. */
function takeOpening(p, minWords = 5) {
  const end = sentenceEnd(p.textContent, minWords);
  if (end < 0 || words(p.textContent.slice(end)) < 6) return null;
  const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  let seen = 0;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (seen + node.length >= end) {
      const range = document.createRange();
      range.setStart(p, 0);
      range.setEnd(node, end - seen);
      return range.extractContents();
    }
    seen += node.length;
  }
  return null;
}

function make(tag, className, ...children) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.append(...children);
  return el;
}

function makeReveal(summaryParts, bodyParts, kind = "") {
  const plus = make("span", "lf-plus");
  plus.setAttribute("aria-hidden", "true");
  const summary = make("summary", "", make("span", "lf-summary", ...summaryParts), plus);
  const reveal = make("details", `lf-more ${kind}`.trim(), summary, make("div", "lf-body", ...bodyParts));
  return reveal;
}

/* A heading and the paragraphs under it, or a run of paragraphs, become one card. */
function foldGroup(heading, paragraphs) {
  const total = paragraphs.reduce((n, p) => n + words(p.textContent), 0);
  const title = heading ? [heading] : [];
  if (heading && total <= SHORT_SECTION_WORDS) return makeReveal(title, paragraphs);
  if (total <= FOLD_OVER_WORDS) return null;
  const opening = takeOpening(paragraphs[0]);
  if (opening) return makeReveal([...title, make("span", "lf-lead", opening)], paragraphs);
  if (heading) return makeReveal(title, paragraphs);
  if (paragraphs.length > 1) {
    return makeReveal([make("span", "lf-lead", ...paragraphs[0].childNodes)], paragraphs.slice(1));
  }
  return null;
}

function foldParagraphs(flow) {
  let el = flow.firstElementChild;
  while (el) {
    const heading = el.tagName === "H3" ? el : null;
    const run = [];
    let p = heading ? el.nextElementSibling : el;
    while (isParagraph(p) && !p.dataset.lead) {
      run.push(p);
      p = p.nextElementSibling;
    }
    // A sentence that ends in a colon belongs with the list or table after it.
    if (run.length && p && introducesNext(run[run.length - 1])) run.pop();
    const next = run.length ? run[run.length - 1].nextElementSibling : el.nextElementSibling;
    if (run.length) {
      const marker = document.createComment("");
      flow.insertBefore(marker, heading || run[0]);
      const card = foldGroup(heading, run);
      if (card) marker.replaceWith(card);
      else marker.remove();
    }
    el = next;
  }
}

function tidyLabel(el, joiner) {
  if (el) el.textContent = el.textContent.trim().replace(/\s+[—–]\s+/g, joiner);
}

function foldNotes(flow) {
  flow.querySelectorAll(":scope > .aside").forEach((aside) => {
    const label = aside.querySelector(":scope > span");
    if (!label) return;
    tidyLabel(label, ": ");
    const title = make("strong", "", label.textContent);
    label.remove();
    aside.replaceWith(makeReveal([title], [...aside.childNodes]));
  });
}

/* Side-by-side comparisons, tables and code stay open because they are the teaching. */
function foldExamples(flow) {
  flow.querySelectorAll(":scope > .ex").forEach((ex) => {
    const label = ex.querySelector(":scope > .ex-h");
    tidyLabel(label, ": ");
    if (!label || ex.querySelector(".split, table, pre, code, svg") || words(ex.textContent) < 70) return;
    const title = make("strong", "", label.textContent);
    label.remove();
    ex.replaceWith(makeReveal([make("span", "lf-tag", "Example"), title], [...ex.childNodes], "lf-example"));
  });
}

function placeKeyPoints(flow, lead) {
  const keep = flow.querySelector(":scope > .keep");
  if (!keep) return;
  const label = keep.querySelector(".k-h");
  if (label && /^keep this$/i.test(label.textContent.trim())) label.textContent = "Key points";
  if (!lead) return;
  let after = lead;
  while (after.nextElementSibling?.matches(".lf-fig, [data-lead]")) after = after.nextElementSibling;
  // Never separate a sentence from the list it introduces.
  if (introducesNext(after)) return;
  after.after(keep);
}

export function layoutLesson(source) {
  const flow = source.cloneNode(true);
  flow.querySelectorAll(":scope > .pull").forEach((p) => p.classList.remove("pull"));

  const first = flow.firstElementChild;
  const lead = isParagraph(first) ? first : null;
  if (lead) {
    if (words(lead.textContent) > 50) {
      const opening = takeOpening(lead, 18);
      if (opening) lead.before(make("p", "", opening));
    }
    flow.firstElementChild.dataset.lead = "true";
    flow.firstElementChild.classList.add("lf-intro");
  }

  placeKeyPoints(flow, lead && flow.firstElementChild);
  foldNotes(flow);
  foldExamples(flow);
  foldParagraphs(flow);
  flow.querySelectorAll(".doit > span").forEach((label) => tidyLabel(label, ", "));
  return flow.innerHTML;
}

/* For lessons that are written as data instead of HTML. */
export function layoutProse(html) {
  return layoutLesson(make("div", "", document.createRange().createContextualFragment(html)));
}
