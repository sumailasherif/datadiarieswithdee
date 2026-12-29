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
  "course-writing-module-01": ["writing-01", "A notebook full of handwritten notes beside a laptop and a cup of coffee"],
  "course-writing-capstone": ["writing-capstone", "A woman working on her laptop at a table at home"],
  "course-health-module-01": ["health-01", "A health worker at a computer in a clinic office"],
  "course-health-module-02": ["health-02", "A health worker in a white coat holding a black folder"],
  "course-health-module-03": ["health-03", "Two health workers looking at X-ray images"],
  "course-health-module-04": ["health-04", "A doctor listening to a patient"],
  "course-health-module-05": ["health-05", "A doctor holding a folder in a waiting area"],
  "course-health-capstone": ["health-capstone", "A health worker reading a phone in a corridor"],
  "course-ai-module-01": ["ai-01", "A man at his desk thinking with his hand on his chin"],
  "course-ai-module-02": ["ai-02", "Two people drawing business ideas on a large sheet of paper"],
  "course-ai-module-03": ["ai-03", "A desk at night with a clock showing 12:50"],
  "course-ai-module-04": ["ai-04", "A business owner looking at a list of orders on a laptop"],
  "course-ai-module-05": ["ai-05", "A man in a red shirt listening in a meeting"],
  "course-ai-module-06": ["ai-06", "A judge's gavel in front of law books"],
  "course-ai-module-07": ["ai-07", "A team with laptops around a black table, seen from above"],
  "course-ai-module-08": ["ai-08", "A woman studying notes on a whiteboard"],
  "course-ai-capstone": ["ai-capstone", "A woman standing to lead a meeting at a long table"],
};

/* No picture is used twice, in any course. */
export const TOOLKIT_PHOTO = ["welcome-toolkit", "Notebooks, pencils and a cup of coffee on a wooden desk"];

/* card: the welcome card before Module 01. The rest: pages of the Welcome module.
   Without a `community` photo, the page shows our own graduates. */
export const WELCOME_PHOTOS = {
  "course-01": { hook: ["welcome-01", "Hands typing on a laptop late in the evening"], overview: ["welcome-01-overview", "A woman working at her laptop in a bright office"], card: ["card-01", "Three colleagues laughing together at a round table"], toolkit: TOOLKIT_PHOTO, community: ["community-01", "Three colleagues laughing around one laptop"], support: ["support-01", "Three colleagues laughing on a sofa with their laptops"], supportTeam: ["support-01-b", "Three people joining hands"] },
  "course-02": { hook: ["welcome-02", "A woman smiling at a message on her phone"], overview: ["welcome-02-overview", "A support agent smiling while she talks on a headset"], card: ["card-02", "A smiling support agent wearing a headset"], toolkit: ["toolkit-02", "A phone resting on an open notebook"], community: ["community-02", "People clapping for a colleague in a meeting"], support: ["support-02", "Four friends standing with their arms around each other"], supportTeam: ["support-02-b", "Two people working together at one laptop"] },
  "course-03": { hook: ["welcome-03", "Colleagues with laptops and printed charts around one table"], overview: ["welcome-03-overview", "A team working through printed charts and laptops, seen from above"], card: ["card-03", "Two colleagues laughing together behind their laptops"], toolkit: ["toolkit-03", "A notebook and pens beside a laptop on a yellow table"], support: ["support-03", "A group of students working around one table"], supportTeam: ["support-03-b", "Many hands meeting in the middle of a circle"] },
  "course-cyber": { hook: ["welcome-cyber", "A shop assistant serving a customer at the till"], overview: ["welcome-cyber-overview", "The words two factor authentication surrounded by padlocks and keys"], card: ["card-cyber", "A smiling shop owner in a denim apron"], toolkit: ["toolkit-cyber", "A phone, earphones and a watch on a wooden desk"], community: ["community-cyber", "A team putting their hands together over a table of laptops"], support: ["support-cyber", "A large group standing together in front of tall windows"], supportTeam: ["support-cyber-b", "Friends studying together with notes and coloured pens"] },
  "course-writing": { hook: ["welcome-writing", "A woman reading from her laptop on a sofa"], overview: ["welcome-writing-overview", "A woman with glasses taking notes in front of her laptop"], card: ["card-writing", "A smiling woman writing in a notebook beside her laptop"], toolkit: ["toolkit-writing", "A typewriter with the words home office typed on the page"], community: ["community-writing", "A smiling woman talking with two colleagues"], support: ["support-writing", "Four people studying around one table, seen from above"], supportTeam: ["support-writing-b", "Two friends laughing together in a coffee shop"] },
  "course-health": { hook: ["welcome-health", "A tired health worker sitting on a corridor floor"], overview: ["welcome-health-overview", "A smiling health worker with a clipboard"], card: ["card-health", "Two smiling community health workers"], toolkit: ["toolkit-health", "Folded scrubs with a stethoscope and a prescription pad"], community: ["community-health", "A nurse holding a patient's hand"], support: ["support-health", "Two colleagues listening carefully in a meeting"], supportTeam: ["support-health-b", "Two people shaking hands"] },
  "course-ai": { hook: ["welcome-ai", "Hands typing on a laptop at a wooden table"], overview: ["welcome-ai-overview", "A woman leading a small team meeting"], card: ["card-ai", "Four colleagues smiling at one laptop"], toolkit: ["toolkit-ai", "A laptop, glasses and a notebook arranged on a wooden desk"], community: ["community-ai", "Three friends laughing together on a sofa"], support: ["support-ai", "A team planning together at a whiteboard"], supportTeam: ["support-ai-b", "People helping each other at a coding workshop"] },
};
WELCOME_PHOTOS["course-04"] = WELCOME_PHOTOS["course-02"];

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
  "course-writing-module-01": {
    l2: ["writing-01-l2", "A woman explaining something to people working on laptops"],
    l4: ["writing-01-l4", "Three women talking through work beside a laptop"],
  },
  "course-health-module-01": {
    l2: ["health-01-l2", "A person in scrubs thinking while holding a clipboard"],
    l4: ["health-01-l4", "A stethoscope beside a laptop and tablets"],
  },
  "course-health-module-02": {
    l2: ["health-02-l2", "A digital thermometer on an orange background"],
    l4: ["health-02-l4", "A clipboard, a stethoscope and plasters on a desk"],
  },
  "course-health-module-03": {
    l2: ["health-03-l2", "A scientist at a screen in a laboratory"],
    l4: ["health-03-l4", "A health worker taking supplies from a cupboard"],
  },
  "course-health-module-04": {
    l2: ["health-04-l2", "A hand adjusting a clinic weighing scale"],
    l4: ["health-04-l4", "A young woman in a hospital gown listening"],
  },
  "course-health-module-05": {
    l2: ["health-05-l2", "Three hands holding each other's wrists"],
    l4: ["health-05-l4", "A stethoscope lying on folded blue scrubs"],
  },
  "course-ai-module-01": {
    l2: ["ai-01-l2", "A planning journal with handwritten notes on a table"],
    l4: ["ai-01-l4", "A woman working on a sofa while people hurry past"],
  },
  "course-ai-module-02": {
    l2: ["ai-02-l2", "Parcels on a hand truck against a red brick wall"],
    l4: ["ai-02-l4", "A hand drawing a layout on paper beside a laptop"],
  },
  "course-ai-module-03": {
    l2: ["ai-03-l2", "People working at a table with a calculator and pencils"],
    l4: ["ai-03-l4", "A red pen and coloured blocks on a budget sheet"],
  },
  "course-ai-module-04": {
    l2: ["ai-04-l2", "Hands using a laptop and a notebook on a dark desk"],
    l4: ["ai-04-l4", "A hand writing in a notebook"],
  },
  "course-ai-module-05": {
    l2: ["ai-05-l2", "Rows of dials on a mixing board"],
    l4: ["ai-05-l4", "An old payphone on a brick wall"],
  },
  "course-ai-module-06": {
    l2: ["ai-06-l2", "A person typing beside printed charts"],
    l4: ["ai-06-l4", "A woman explaining a drawing on a whiteboard"],
  },
  "course-ai-module-07": {
    l2: ["ai-07-l2", "Cooks at work in an open kitchen"],
    l4: ["ai-07-l4", "Four colleagues talking around a table by a window"],
  },
  "course-ai-module-08": {
    l2: ["ai-08-l2", "Coins from many countries"],
    l4: ["ai-08-l4", "A laptop, a mug and a red stapler on a black desk"],
  },
};

/* The small picture on each milestone and capstone, one for each. Files: IMAGES/lessons/<name>-480.webp (480 x 360). */
export const GOAL_PHOTOS = {
  "course-01-module-01": ["goal-arrows", "Arrows in the centre of a target"],
  "course-01-module-02": ["goal-dart", "A dart in the bullseye"],
  "course-01-module-03": ["goal-summit", "A hiker looking out from a mountain ledge"],
  "course-01-module-04": ["goal-bullseye", "A group of arrows in a coloured target"],
  "course-01-module-05": ["goal-compass", "A compass and notebook on a map"],
  "course-01-module-06": ["goal-darts", "Three darts in a dartboard"],
  "course-01-module-07": ["goal-hands", "A team with their hands together"],
  "course-01-module-08": ["goal-archer", "An archer drawing a bow"],
  "course-01-module-09": ["goal-fists", "Four people bumping fists"],
  "course-01-module-10": ["goal-cap", "A graduate throwing a cap in the air"],
  "course-01-capstone": ["goal-graduate", "A graduate with both arms raised"],
  "course-04-module-01": ["goal-rings", "A round painted target marked by many throws"],
  "course-02-module-02": ["goal-lookout", "A hiker in a red jacket looking across the mountains"],
  "course-02-module-03": ["goal-boots", "Someone tying the laces of their hiking boots"],
  "course-02-module-04": ["goal-pull", "A hand pulling arrows out of a target"],
  "course-02-module-05": ["goal-valley", "Hikers crossing a rocky valley in Africa"],
  "course-02-module-06": ["goal-golf", "A golfer in a glove holding up a golf ball"],
  "course-02-module-07": ["goal-ridge", "A path along a green mountain ridge"],
  "course-02-module-08": ["goal-path", "A wooden path leading towards snowy mountains"],
  "course-02-module-09": ["goal-stones", "A pile of balanced stones on a mountain top"],
  "course-02-module-10": ["goal-lead", "One person leading another by the hand along a trail"],
  "course-02-capstone": ["goal-trophy", "A hand raising a small trophy against a blue sky"],
  "course-04-capstone": ["goal-sunrise", "Sunlight on rocky peaks at sunrise"],
  "course-03-module-01": ["goal-board", "A dartboard hanging on a white door"],
  "course-03-module-02": ["goal-trail", "Two people walking a rocky trail together"],
  "course-03-module-03": ["goal-view", "A wide view over blue mountains from the top"],
  "course-03-module-04": ["goal-bow", "A hand holding a bow ready to shoot"],
  "course-03-module-05": ["goal-cliff", "A person standing at the edge of a high cliff"],
  "course-03-module-06": ["goal-clouds", "A mountain with clouds around its top"],
  "course-03-module-07": ["goal-range", "Arrows in a wooden archery target on a green field"],
  "course-03-module-08": ["goal-hill", "Two people reaching the top of a grassy hill"],
  "course-03-module-09": ["goal-road", "A long road between tall trees"],
  "course-03-module-10": ["goal-volcano", "A single snow-capped summit"],
  "course-03-capstone": ["goal-sunset", "A hiker walking towards a peak at sunset"],
  "course-cyber-module-01": ["goal-feathers", "A row of arrows with purple and white feathers"],
  "course-cyber-module-02": ["goal-stand", "A walker looking over green hills and a city below"],
  "course-cyber-module-03": ["goal-misty", "Layers of misty mountains at sunrise"],
  "course-cyber-module-04": ["goal-snow", "Three people climbing a snowy slope"],
  "course-cyber-module-05": ["goal-highway", "A straight road leading into the mountains"],
  "course-cyber-module-06": ["goal-peak-cloud", "One cloud resting on a mountain peak"],
  "course-cyber-module-07": ["goal-forest-top", "A green hilltop above the clouds"],
  "course-cyber-module-08": ["goal-kit", "A bow and archery kit laid out on a table"],
  "course-cyber-capstone": ["goal-peaks", "A hiker looking up at tall rocky peaks"],
  "course-writing-module-01": ["goal-white-peak", "A snowy mountain peak in black and white"],
  "course-writing-capstone": ["goal-rest", "A hiker resting above a valley with red flowers nearby"],
  "course-health-module-01": ["goal-lakeview", "A hiker sitting above a wide mountain valley"],
  "course-health-module-02": ["goal-waterfall-compass", "A hand holding a compass near a waterfall"],
  "course-health-module-03": ["goal-bridge", "A person crossing a long rope bridge"],
  "course-health-module-04": ["goal-cheer", "Three friends raising their joined hands"],
  "course-health-module-05": ["goal-snowcap", "A hiker walking towards a snow-capped mountain"],
  "course-health-capstone": ["goal-foggy", "The sun setting over layers of hills"],
  "course-ai-module-01": ["goal-climb-path", "A hiker following a path up a green hill"],
  "course-ai-module-02": ["goal-camp", "A hiker beside a tent above the clouds"],
  "course-ai-module-03": ["goal-boardwalk", "A wooden walkway leading to a purple sunset"],
  "course-ai-module-04": ["goal-friends", "Two friends with backpacks looking at the sea"],
  "course-ai-module-05": ["goal-asphalt", "An open road under a cloudy sky"],
  "course-ai-module-06": ["goal-blue-lake", "A bright blue lake below rocky mountains"],
  "course-ai-module-07": ["goal-andes", "A small hiker in a valley below snowy peaks"],
  "course-ai-module-08": ["goal-wanderer", "A woman looking over forested hills"],
  "course-ai-capstone": ["goal-green-hills", "A rocky peak rising above green hills"],
};

export function renderGoalPhoto(moduleId) {
  if (!GOAL_PHOTOS[moduleId]) return "";
  const [name, alt] = GOAL_PHOTOS[moduleId];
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
