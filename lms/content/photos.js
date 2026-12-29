/* Every course photo. PHOTOS is the one at the top of each module and capstone. Files: IMAGES/lessons/<name>-1200.webp and -640.webp.
   Each entry is a file name and the alt text. Sources: IMAGES/lessons/CREDITS.md. */
export const PHOTOS = {
  "course-01-module-01": ["01-01", "Two colleagues reading something together on a laptop"],
  "course-01-module-02": ["01-02", "Hands typing on a laptop at a quiet desk"],
  "course-01-module-03": ["01-03", "A notebook, phone and laptop laid out for planning the day"],
  "course-01-module-04": ["01-04", "Loose papers, a laptop and a phone spread across a desk"],
  "course-01-module-05": ["01-05", "Three people listening to a colleague in a meeting"],
  "course-01-module-06": ["01-06", "Someone researching on a laptop beside an open notebook"],
  "course-01-module-07": ["01-07", "Hands working on a laptop next to a coffee cup"],
  "course-01-module-08": ["01-08", "Two people having a private conversation over coffee"],
  "course-01-module-09": ["01-09", "A calculator, invoices and a phone on a freelancer's desk"],
  "course-01-module-10": ["01-10", "Two women shaking hands after agreeing to work together"],
  "course-01-capstone": ["01-capstone", "A woman working alone at a desk by a window"],
  "course-04-module-01": ["04-01", "A support team answering customers on their laptops"],
  "course-02-module-02": ["02-02", "Three colleagues working through messages on their laptops"],
  "course-02-module-03": ["02-03", "A customer in a suit typing a message on his phone"],
  "course-02-module-04": ["02-04", "An old telephone beside a notebook that says Contact us"],
  "course-02-module-05": ["02-05", "A man holding a parcel in front of a brick wall"],
  "course-02-module-06": ["02-06", "A woman writing notes in a notebook"],
  "course-02-module-07": ["02-07", "A person checking work on a laptop"],
  "course-02-module-08": ["02-08", "A hand pointing at figures on a laptop screen"],
  "course-02-module-09": ["02-09", "A budget sheet, a chart and a notebook beside a laptop"],
  "course-02-module-10": ["02-10", "Two people shaking hands"],
  "course-02-capstone": ["02-capstone", "A man concentrating on his laptop while his team works around him"],
  "course-04-capstone": ["04-capstone", "A team working at one table, seen from above"],
  "course-03-module-01": ["03-01", "A woman reading printed charts with a pen in her hand"],
  "course-03-module-02": ["03-02", "A hand resting on a printed report with bar and pie charts"],
  "course-03-module-03": ["03-03", "Hands typing a query on a laptop"],
  "course-03-module-04": ["03-04", "A printed line chart on a clipboard with a pencil"],
  "course-03-module-05": ["03-05", "Printed charts and a phone being compared on a desk"],
  "course-03-module-06": ["03-06", "A chart on a large monitor while someone writes notes"],
  "course-03-module-07": ["03-07", "A person with headphones writing code on a laptop"],
  "course-03-module-08": ["03-08", "Two people checking code together on a screen"],
  "course-03-module-09": ["03-09", "A smiling presenter being applauded by her colleagues"],
  "course-03-module-10": ["03-10", "A tidy desk with a large monitor and plants"],
  "course-03-capstone": ["03-capstone", "A team reviewing charts and reports around a table, seen from above"],
  "course-cyber-module-01": ["cyber-01", "A padlock and a bank card on a laptop keyboard"],
  "course-cyber-module-02": ["cyber-02", "Hands typing beside a sign-in page that asks for a second code"],
  "course-cyber-module-03": ["cyber-03", "A person reading a message on a phone"],
  "course-cyber-module-04": ["cyber-04", "A phone showing its apps, lying on a printed chart"],
  "course-cyber-module-05": ["cyber-05", "A customer paying on a card machine"],
  "course-cyber-module-06": ["cyber-06", "The word Secure on a chalkboard, surrounded by padlocks and keys"],
  "course-cyber-module-07": ["cyber-07", "A man concentrating on his laptop"],
  "course-cyber-module-08": ["cyber-08", "A café window with an open sign"],
  "course-cyber-capstone": ["cyber-capstone", "A laptop showing a sign-in screen on a desk"],
};

export const WELCOME_PHOTOS = {
  "course-01": { hook: ["welcome-01", "Hands typing on a laptop late in the evening"], overview: ["welcome-01-overview", "A woman working at her laptop in a bright office"] },
  "course-02": { hook: ["welcome-02", "A woman smiling at a message on her phone"], overview: ["/IMAGES/courses/customer-support", "A support agent with a headset working at a laptop"] },
  "course-03": { hook: ["welcome-03", "Colleagues with laptops and printed charts around one table"], overview: ["/IMAGES/courses/data-analyst", "An analyst comparing printed charts beside a laptop"] },
  "course-cyber": { hook: ["welcome-cyber", "A shop assistant serving a customer at the till"], overview: ["welcome-cyber-overview", "The words two factor authentication surrounded by padlocks and keys"] },
};
WELCOME_PHOTOS["course-04"] = WELCOME_PHOTOS["course-02"];

export const TOOLKIT_PHOTO = ["welcome-toolkit", "Notebooks, pencils and a cup of coffee on a wooden desk"];

/* `first` marks a photo at the top of the page, which should load straight away. */
export function renderPhoto(photo, { caption = "", first = false } = {}) {
  if (!photo) return "";
  const [name, alt] = photo;
  const base = name.startsWith("/") ? name : `/IMAGES/lessons/${name}`;
  const height = name.startsWith("/") ? 800 : 675;
  return `
    <figure class="lms-photo">
      <img src="${base}-1200.webp" srcset="${base}-640.webp 640w, ${base}-1200.webp 1200w" sizes="(max-width: 860px) 94vw, 800px"
        width="1200" height="${height}" alt="${alt}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'}>
      ${caption ? `<figcaption>${caption}</figcaption>` : ""}
    </figure>`;
}

/* Two more photos inside each module, on lessons that are spread out. The key is the lesson's id on the page. */
export const LESSON_PHOTOS = {
  "course-01-module-01": {
    l3: ["01-01-l3", "A man reading carefully on his laptop"],
    l5: ["01-01-l5", "A woman thinking and writing on a clipboard"],
  },
  "course-01-module-02": {
    l3: ["01-02-l3", "A hand writing notes beside a laptop"],
    l5: ["01-02-l5", "A laptop under a desk lamp at the end of the day"],
  },
  "course-01-module-03": {
    l3: ["01-03-l3", "A smiling man holding up an alarm clock"],
    l5: ["01-03-l5", "A small wooden calendar on a white desk"],
  },
  "course-01-module-04": {
    l3: ["01-04-l3", "Labelled folders in a filing drawer"],
    l5: ["01-04-l5", "Files and printed papers ready to hand over"],
  },
  "course-01-module-05": {
    l3: ["01-05-l3", "People writing notes around a meeting table"],
    l5: ["01-05-l5", "Two colleagues reading a message on a phone together"],
  },
  "course-01-module-06": {
    l3: ["01-06-l3", "Someone checking their notes against a chart on a screen"],
    l5: ["01-06-l5", "Three colleagues smiling over their laptops"],
  },
  "course-01-module-07": {
    l3: ["01-07-l3", "A hand checking figures with a red pen"],
    l5: ["01-07-l5", "A closed brass padlock"],
  },
  "course-01-module-08": {
    l3: ["01-08-l3", "Two people listening in a friendly conversation"],
    l5: ["01-08-l5", "Two people talking privately on an office sofa"],
  },
  "course-01-module-09": {
    l3: ["01-09-l3", "Two people signing paperwork across a desk"],
    l5: ["01-09-l5", "Envelopes, a pencil and a calculator on a desk"],
  },
  "course-01-module-10": {
    l3: ["01-10-l3", "A confident woman in a blazer with her arms folded"],
    l5: ["01-10-l5", "Two women talking across a table in an interview"],
  },
  "course-04-module-01": {
    l3: ["04-01-l3", "A support agent putting on his headset"],
    l5: ["04-01-l5", "A smiling woman in a blazer"],
  },
  "course-02-module-02": {
    l3: ["02-02-l3", "A hand writing with an orange pen"],
    l5: ["02-02-l5", "Two colleagues bumping fists over a desk"],
  },
  "course-02-module-03": {
    l3: ["02-03-l3", "A customer reading a message on his phone"],
    l5: ["02-03-l5", "Two colleagues working on a problem side by side"],
  },
  "course-02-module-04": {
    l3: ["02-04-l3", "A woman typing a message on her phone"],
    l5: ["02-04-l5", "A man making a phone call outside"],
  },
  "course-02-module-05": {
    l3: ["02-05-l3", "A customer holding a bank card in front of an online order"],
    l5: ["02-05-l5", "Two people writing records in notebooks"],
  },
  "course-02-module-06": {
    l3: ["02-06-l3", "A smiling woman writing on her laptop"],
    l5: ["02-06-l5", "A hand sorting sticky notes on a board"],
  },
  "course-02-module-07": {
    l3: ["02-07-l3", "A hand marking up printed pages with a pen"],
    l5: ["02-07-l5", "A padlock with its key"],
  },
  "course-02-module-08": {
    l3: ["02-08-l3", "Two people going through printed charts"],
    l5: ["02-08-l5", "A weekly bar chart on a laptop beside a coffee"],
  },
  "course-02-module-09": {
    l3: ["02-09-l3", "Someone reading and signing a document at a table"],
    l5: ["02-09-l5", "A phone calculator on top of a list of figures"],
  },
  "course-02-module-10": {
    l3: ["02-10-l3", "A person building a page on a laptop"],
    l5: ["02-10-l5", "Two women going over a report together"],
  },
  "course-03-module-01": {
    l3: ["03-01-l3", "Two colleagues talking a request through at a table"],
  },
  "course-03-module-02": {
    l4: ["03-02-l4", "A hand holding a pen over printed charts"],
    l7: ["03-02-l7", "Two women talking behind their laptops"],
  },
  "course-03-module-03": {
    l4: ["03-03-l4", "A person reading results on a laptop"],
    l7: ["03-03-l7", "Rows of cables in a server rack"],
  },
  "course-03-module-04": {
    l3: ["03-04-l3", "The face of a large clock seen from behind"],
    l5: ["03-04-l5", "A person writing in a notebook beside a laptop, seen from above"],
  },
  "course-03-module-05": {
    l3: ["03-05-l3", "Two people drawing a graph on a whiteboard"],
    l5: ["03-05-l5", "A bar chart on a phone"],
  },
  "course-03-module-06": {
    l4: ["03-06-l4", "An hourglass balanced on an open hand"],
    l7: ["03-06-l7", "Three colleagues checking a laptop in a meeting room"],
  },
  "course-03-module-07": {
    l4: ["03-07-l4", "Hands typing code on a laptop"],
    l7: ["03-07-l7", "A person sketching a plan beside a laptop"],
  },
  "course-03-module-08": {
    l3: ["03-08-l3", "A person checking code line by line on a large screen"],
    l5: ["03-08-l5", "A combination lock"],
  },
  "course-03-module-09": {
    l3: ["03-09-l3", "A woman presenting charts on a whiteboard"],
    l6: ["03-09-l6", "An audience with hands raised to ask questions"],
  },
  "course-03-module-10": {
    l3: ["03-10-l3", "A woman building a project on her laptop"],
  },
  "course-cyber-module-01": {
    l3: ["cyber-01-l3", "A person typing a username and password on a laptop"],
  },
  "course-cyber-module-02": {
    l2: ["cyber-02-l2", "The numbered dial of a combination lock"],
    l4: ["cyber-02-l4", "A worn metal keypad on a wall"],
  },
  "course-cyber-module-03": {
    l2: ["cyber-03-l2", "A man in a suit checking his phone outdoors"],
    l4: ["cyber-03-l4", "A person holding a phone above an open laptop"],
  },
  "course-cyber-module-04": {
    l2: ["cyber-04-l2", "A seated man holding his phone in both hands"],
    l4: ["cyber-04-l4", "A man working on a laptop in a café"],
  },
  "course-cyber-module-05": {
    l2: ["cyber-05-l2", "A hand holding a phone and a fan of banknotes"],
    l4: ["cyber-05-l4", "Hands counting banknotes"],
  },
  "course-cyber-module-06": {
    l2: ["cyber-06-l2", "A person writing a security to-do list beside a laptop"],
    l4: ["cyber-06-l4", "A security camera on the wall of a building"],
  },
  "course-cyber-module-07": {
    l2: ["cyber-07-l2", "A hand turning a key in a door"],
    l4: ["cyber-07-l4", "Bank cards lying on a laptop"],
  },
  "course-cyber-module-08": {
    l2: ["cyber-08-l2", "A hand holding a key beside a lock"],
    l4: ["cyber-08-l4", "A shop worker putting a card into a card reader"],
  },
};

/* The small picture on each milestone, in module order. Capstones use the last one. */
const GOAL_PHOTOS = [
  ["goal-arrows", "Arrows in the centre of a target"],
  ["goal-dart", "A dart in the bullseye"],
  ["goal-summit", "A hiker looking out from a mountain ledge"],
  ["goal-bullseye", "A group of arrows in a coloured target"],
  ["goal-compass", "A compass and notebook on a map"],
  ["goal-darts", "Three darts in a dartboard"],
  ["goal-hands", "A team with their hands together"],
  ["goal-archer", "An archer drawing a bow"],
  ["goal-fists", "Four people bumping fists"],
  ["goal-cap", "A graduate throwing a cap in the air"],
  ["goal-graduate", "A graduate with both arms raised"],
];

export function renderGoalPhoto(moduleId) {
  const number = Number(moduleId.match(/module-(\d+)$/)?.[1]);
  const [name, alt] = GOAL_PHOTOS[number - 1] || GOAL_PHOTOS[GOAL_PHOTOS.length - 1];
  return `<img class="ms-goal" src="/IMAGES/lessons/${name}-480.webp" width="480" height="360" alt="${alt}">`;
}

/* Puts a lesson's photo about halfway down its text, before a heading when there is one nearby. */
export function placePhoto(html, photo) {
  if (!photo) return html;
  const page = document.createElement("template");
  page.innerHTML = html;
  const parts = [...page.content.children];
  const middle = parts.length / 2;
  const heading = parts
    .map((el, i) => ({ el, away: Math.abs(i - middle), i }))
    .filter(({ el, away, i }) => i > 1 && away <= parts.length / 4 && /^H[23]$/.test(el.tagName))
    .sort((a, b) => a.away - b.away)[0]?.el;
  // Never split a heading from the text under it.
  let spot = heading || parts[Math.ceil(middle)];
  if (spot && /^H[2-4]$/.test(spot.previousElementSibling?.tagName || "")) spot = spot.previousElementSibling;
  const figure = document.createElement("template");
  figure.innerHTML = renderPhoto(photo).trim();
  page.content.insertBefore(figure.content, spot || null);
  return page.innerHTML;
}
