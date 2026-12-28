/* ==========================================================================
   Lesson layout, shared by every course.
   Turns long lesson text into short, scannable parts:
   - an opening paragraph, then the key points
   - longer explanations behind a plus button (native <details>, works by keyboard)
   - worked examples and notes behind the same button
   - short lists of concepts as 3D flip cards, the name in front and the meaning behind
   Lesson wording is never dropped. It is only moved or folded.
   ========================================================================== */

const FOLD_OVER_WORDS = 32;
/* A concept list becomes flip cards only when every card stays short enough to read at a glance. */
const FLIP = { minCards: 3, maxCards: 6, titleWords: 10, bodyWords: 45 };
/* People and brands in the course stories. Add new ones here. */
const PEOPLE_AND_BRANDS =
  "\\b(Adaeze|Chinelo(?: Okafor)?|Ngozi(?: Eze)?|Tunde|Bola|Kunle|MedSupply|Tolu(?: Bankole)?|Ada|Funmi|Kemi|Yaw|Zainab|Bumi Naturals|" +
  "Ijeoma(?: Chukwu)?|Mira Home|Chidi(?: Umeh)?|Sahara Mart|Femi(?: Balogun)?|Ridewell|Ama|Kofi|Efua)\\b";
const ABBREVIATION = /(?:\b(?:Dr|Mr|Mrs|Ms|vs|etc|No|St|e\.g|i\.e)|\b[A-Z])\.$/;

const words = (text) => (text.trim().match(/\S+/g) || []).length;
const isParagraph = (el) => !!el && el.tagName === "P";
const introducesNext = (p) => /:\s*$/.test(p.textContent);

/* True when a quotation or bracket is still open, so it is never cut in half. */
function isInsideQuote(text) {
  const count = (mark) => text.split(mark).length - 1;
  return count('"') % 2 === 1 || count("“") > count("”") || count("(") > count(")");
}

/* Character offset where the sentence that passes `minWords` ends, or -1. */
function sentenceEnd(text, minWords) {
  const stop = /[.?!]["”’')\]]*(?=\s+["“‘'([]?[A-Z₦$0-9])/g;
  let match;
  while ((match = stop.exec(text))) {
    const end = match.index + match[0].length;
    const before = text.slice(0, match.index + 1);
    if (!ABBREVIATION.test(before) && !isInsideQuote(text.slice(0, end)) && words(before) >= minWords) return end;
  }
  return -1;
}

/* Splits a paragraph after a sentence and keeps links, bold and code intact.
   Returns the opening; `p` is left holding the rest. */
function takeOpening(p, minWords = 5, minRest = 6) {
  const end = sentenceEnd(p.textContent, minWords);
  if (end < 0 || words(p.textContent.slice(end)) < minRest) return null;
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

/* A bar with a label ("Step 1:"), a title and a plus sign. Opens to show `bodyParts`. */
function makeReveal(label, titleParts, bodyParts) {
  const plus = make("span", "lf-plus");
  plus.setAttribute("aria-hidden", "true");
  const title = make("span", "lf-title", make("span", "lf-tag", label), " ", ...titleParts);
  return make("details", "lf-more", make("summary", "", title, plus), make("div", "lf-body", ...bodyParts));
}

/* A long paragraph becomes its first sentence and one bullet for each sentence after it. */
function toPoints(p) {
  if (!isParagraph(p) || words(p.textContent) < 45 || p.querySelector("br")) return [p];
  const rest = p.cloneNode(true);
  const sentences = [];
  for (let part = takeOpening(rest, 3, 1); part; part = takeOpening(rest, 3, 1)) sentences.push(part);
  sentences.push(document.createRange().createContextualFragment(rest.innerHTML.trim()));
  if (sentences.length < 4) return [p];
  p.remove();
  const [first, ...others] = sentences;
  return [make("p", "", first), make("ul", "lf-points", ...others.map((part) => make("li", "", part)))];
}

/* A heading and the paragraphs under it, or a run of paragraphs, become one bar. */
function foldGroup(heading, paragraphs) {
  if (heading) {
    tidyLabel(heading, ": ");
    return makeReveal("Part:", [heading], paragraphs.flatMap(toPoints));
  }
  const total = paragraphs.reduce((n, p) => n + words(p.textContent), 0);
  if (total <= FOLD_OVER_WORDS) return null;
  const opening = takeOpening(paragraphs[0]);
  if (opening) return makeReveal("Read more:", [opening], paragraphs.flatMap(toPoints));
  if (paragraphs.length > 1) return makeReveal("Read more:", [...paragraphs[0].childNodes], paragraphs.slice(1).flatMap(toPoints));
  return null;
}

/* One card. The whole card is a button, so it flips by click, tap, Enter or Space.
   Only the side that faces the reader is announced by screen readers. */
function makeFlipCard(titleText, backParts) {
  const hint = (text) => {
    const el = make("span", "flip-hint", text);
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const front = make("span", "flip-face flip-face--front", make("strong", "flip-title", titleText), hint("Flip to read"));
  const back = make(
    "span",
    "flip-face flip-face--back",
    make("strong", "flip-title", titleText),
    make("span", "flip-text", ...backParts),
    hint("Flip back"),
  );
  back.setAttribute("aria-hidden", "true");
  const card = make("button", "flip-card", front, back);
  card.type = "button";
  card.setAttribute("aria-pressed", "false");
  return make("li", "", card);
}

export function setFlipped(card, flipped) {
  card.classList.toggle("is-flipped", flipped);
  card.setAttribute("aria-pressed", String(flipped));
  card.querySelector(".flip-face--front").setAttribute("aria-hidden", String(flipped));
  card.querySelector(".flip-face--back").setAttribute("aria-hidden", String(!flipped));
}

document.addEventListener("click", (event) => {
  const card = event.target.closest?.(".flip-card");
  if (card) setFlipped(card, !card.classList.contains("is-flipped"));
});

const makeCardGrid = (cards) => {
  const grid = make("ul", "card-grid", ...cards);
  grid.dataset.cards = cards.length;
  return grid;
};

/* For concepts that are written as data: [{ title, html }]. Keep `html` to inline tags. */
export function renderFlipCards(items) {
  return makeCardGrid(
    items.map(({ title, html }) => makeFlipCard(title, [document.createRange().createContextualFragment(html)])),
  ).outerHTML;
}

/* A button may only hold inline text, so items with links, lists or paragraphs do not qualify. */
function canFlip(items) {
  return items.length >= FLIP.minCards && items.length <= FLIP.maxCards && items.every((li) => {
    const title = li.firstElementChild;
    if (title?.tagName !== "STRONG" || !li.textContent.trim().startsWith(title.textContent.trim())) return false;
    const titleWords = words(title.textContent);
    const bodyWords = words(li.textContent) - titleWords;
    return titleWords <= FLIP.titleWords && bodyWords > 0 && bodyWords <= FLIP.bodyWords &&
      !li.querySelector("a, button, br, p, ul, ol, div, table, pre, figure, svg");
  });
}

function toFlipCard(li) {
  const title = li.firstElementChild;
  title.remove();
  const first = li.firstChild;
  if (first?.nodeType === Node.TEXT_NODE) {
    first.data = first.data.replace(/^[\s—–:]+/, "").replace(/^[a-z]/, (c) => c.toUpperCase());
  }
  const name = title.textContent.trim().replace(/\s+[—–]\s+/g, ": ").replace(/[.:]$/, "");
  return makeFlipCard(name, li.childNodes);
}

/* Lists marked data-steps are left alone, because their order has to stay in view. */
function layoutFlipCards(flow) {
  flow.querySelectorAll(':scope > .numlist:not([data-steps]), :scope > .lf-fig[data-fig="cards"] > ul').forEach((list) => {
    const items = [...list.children];
    if (!canFlip(items)) return;
    const figure = list.closest(".lf-fig");
    if (figure) figure.dataset.fig = "flip";
    list.replaceWith(makeCardGrid(items.map(toFlipCard)));
  });
}

/* Numbered lists whose items start with a bold title: one bar per item.
   Add data-steps to the <ol> when the order matters, so the label reads "Step 1:". */
function foldNumberedLists(flow) {
  flow.querySelectorAll(":scope > .numlist").forEach((list) => {
    const items = [...list.children];
    const titled = items.every((li) => {
      const title = li.firstElementChild;
      return title?.tagName === "STRONG" && !li.textContent.trim().indexOf(title.textContent.trim()) &&
        words(li.textContent) > words(title.textContent) + 3;
    });
    if (!titled) return;
    items.forEach((li, i) => {
      const title = li.firstElementChild;
      title.remove();
      title.textContent = title.textContent.trim().replace(/\s+[—–]\s+/g, ": ").replace(/[.:]$/, "");
      const label = "steps" in list.dataset ? `Step ${i + 1}:` : `${i + 1}`;
      const first = li.firstChild;
      if (first?.nodeType === Node.TEXT_NODE) {
        first.data = first.data.replace(/^[\s—–:]+/, "").replace(/^[a-z]/, (c) => c.toUpperCase());
      }
      li.replaceChildren(makeReveal(label, [title], toPoints(make("p", "", ...li.childNodes))));
    });
    list.className = "lf-stack";
  });
}

function numberParts(flow) {
  const parts = [...flow.querySelectorAll(":scope > .lf-more h3")].map((h) => h.closest(".lf-title"));
  parts.forEach((title, i) => {
    title.querySelector(".lf-tag").textContent = `Part ${i + 1}:`;
  });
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
    aside.replaceWith(makeReveal("Note:", [title], [...aside.children].flatMap(toPoints)));
  });
}

/* Worked examples and case studies: a heading, then the story in a framed box.
   Long ones sit behind a bar. Comparisons, tables, code and data-open stay in view. */
function layoutCases(flow) {
  flow.querySelectorAll(":scope > .ex").forEach((ex) => {
    const label = ex.querySelector(":scope > .ex-h");
    if (!label) return;
    tidyLabel(label, ": ");
    const keepOpen = "open" in ex.dataset || ex.querySelector(".split, table, pre, code, svg") || words(ex.textContent) < 70;
    const isStory = new RegExp(PEOPLE_AND_BRANDS).test(ex.textContent);
    label.remove();
    ex.querySelectorAll(".ex-b > p:not([class])").forEach((p) => {
      const marker = document.createComment("");
      p.before(marker);
      marker.replaceWith(...toPoints(p));
    });
    const box = make("div", "lf-case", ...ex.childNodes);
    if (keepOpen) ex.replaceChildren(make("h3", "lf-case-title", label.textContent), box);
    else ex.replaceWith(makeReveal(isStory ? "Case study:" : "Example:", [make("strong", "", label.textContent)], [box]));
  });
}

/* Gives the people and brands in the course stories their own colour. */
function colourNames(root) {
  const names = new RegExp(PEOPLE_AND_BRANDS, "g");
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest("code, pre, a, mark, h1, h2, h3, figcaption, summary, .post")) texts.push(node);
  }
  texts.forEach((node) => {
    const parts = node.data.split(names);
    if (parts.length < 2) return;
    // split() with one capture group puts the names at the odd positions.
    node.replaceWith(...parts.map((part, i) => (i % 2 ? make("span", "lf-name", part) : part)));
  });
}

/* For stories that are written as data instead of HTML. */
export function withNames(html) {
  const holder = make("div", "", document.createRange().createContextualFragment(html));
  colourNames(holder);
  return holder.innerHTML;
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
  layoutCases(flow);
  layoutFlipCards(flow);
  foldNumberedLists(flow);
  foldParagraphs(flow);
  numberParts(flow);
  flow.querySelectorAll(".doit > span").forEach((label) => tidyLabel(label, ", "));
  colourNames(flow);
  return flow.innerHTML;
}

/* For lessons that are written as data instead of HTML. */
export function layoutProse(html) {
  return layoutLesson(make("div", "", document.createRange().createContextualFragment(html)));
}
