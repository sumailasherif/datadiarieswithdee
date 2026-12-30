# Project Guidelines (`AGENTS.md`)

## Git & Deployment Workflow (Mandatory)
- **Always commit, pull, push to GitHub, and deploy to Vercel after every task.**
  1. Check `git status` and stage only the files you changed (avoid staging unrelated local changes if another session is working in parallel).
  2. Commit with a clear, descriptive message.
  3. Pull latest changes cleanly (`git pull --rebase --autostash origin main`).
  4. Push to **both** GitHub remotes (`git push origin main` on `https://github.com/sumailasherif/datadiarieswithdee` **and** `git push team main` on `https://github.com/Debv122/The-Data-Diaries-With-Dee-Team`).
  5. Confirm the Vercel deployment is triggered/live on https://datadiarieswithdee.vercel.app (or trigger/redeploy via Vercel if auto-deploy did not run).
- Do not leave completed work uncommitted, unpulled, unpushed, or undeployed at the end of a task.

## Course Design & Multi-Course Rollout Policy (Mandatory)
- **Every LMS UI, layout, component, or feature change MUST run across ALL courses** (`course-01`, `course-02`, `course-03`, `course-04`, `course-cyber`, `course-writing`, `course-health`, and `course-ai`). Never ship a course UI upgrade only to a single course or single module.
- **Shared Runtime & Tokens:** Put shared LMS components, progress/unlock helpers, milestone panels, references accordions, and styling in `lms/runtime/course-sync.js`, `lms/runtime/course-savanna-shell.js`, and `lms/styles/course-tokens.css` so all course, module and capstone pages stay in sync.
- **One Emberlern Palette, Course Marker Only:** All courses share the Emberlern palette from the brand kit. A course's own hue appears only as a thin marker (the line under the header) through `--course-accent`, set per `body[data-course="<courseId>"]` in both `lms/styles/course-tokens.css` and `theme.css`. Never use it for buttons, progress bars, links or backgrounds, and never diverge layout or features:
  - `course-01` (Executive Operations): `#b45309`
  - `course-02` (Customer Operations): `#1d4ed8`
  - `course-03` (Data Analytics): `#c81e2b`
  - `course-04` (Customer Support Foundations): `#0f766e`
  - `course-cyber` (Cyber Security): `#6d28d9`
  - `course-writing` (Technical Writing): `#475569`
  - `course-health` (AI in Health): `#be185d`
  - `course-ai` (AI for Business Operations): `#4d7c0f`

- **Milestone pages and uploads:** `lms/runtime/milestone-page.js` draws every milestone and capstone; `lms/runtime/submission.js` handles the file box and the Submitted status. Files go to the private Supabase bucket `milestone-files` (section 4 of `supabase/schema.sql`). Show "Submitted" only after the account confirms it, and never show a score, because nothing is graded.
- **Module activities:** the words live in `lms/content/activities.js`, 2 or 3 per module, five minutes or less each. Every new module needs an entry.
- **Welcome modules:** every course starts with one (`course-XX-welcome.html`), drawn by `lms/runtime/welcome-page.js` and `lms/runtime/road-map.js`. The words live in `lms/content/welcome.js`. A new learner finishes it before Module 01 opens. It adds no points and is not counted in the course total. Module 01 of `course-02` keeps its old address, `/course-04-module-01`, but belongs to `course-02` (see `SHARED_MODULE_ID` in `course-sync.js`). The other `course-04` pages forward to `course-02` in `vercel.json`.
- **Locks:** one switch, `LOCKS_ON` at the top of the progress code in `lms/runtime/course-sync.js`, controls module order, Knowledge Checks and the account gate in `auth.js`. It is `false` because the owner wants every module open to everyone. Do not turn it on without asking. Page text must not say that modules are locked or need an account; an account is only for saving and submitting work.
- **Sign-in is off:** one switch, `ACCOUNTS` at the top of `auth.js`, is `false` because the owner wants no sign-in. `/login` forwards to `/account`, progress and files stay in the browser (`demo-mode.js` stands in for the accounts service), and pages say "Saved", never "Submitted". Page text must not mention accounts or signing in. When it is turned on, the header buttons and page text need their sign-in wording back.
- **Certificates:** while sign-in is off, `certificate.html` makes one from the progress in the browser, with no ID. With sign-in on, `certificate.html` asks the database for one (`issue_certificate`, section 6 of `supabase/schema.sql`), which checks the modules and the capstone. `/certificate?id=` checks an ID. If a course gains a module, change its number in that function and in `COURSES` in `auth.js`.
- **Backend:** follow `docs/BACKEND-GUIDE.md`. `.vercelignore` keeps `docs/` and the team notes off the website.
- **Fast start:** every module, capstone and Welcome page has the same "Fast start" block in its `<head>` (the `lms-wait` script, two fonts and the `modulepreload` list). Copy it into every new course page, or learners see the plain page first. When you add or remove a file that `course-savanna-shell.js` imports, update the list on every page. Do not add Google Fonts links; the fonts are in `brand/fonts/`.
- **Course header:** a home icon, the green module label, the progress bar with "5 of 9 done", and one account button. Do not add the course title, points or percentages to it. Course overview pages use the same look from `auth.js`.
- **Module badges:** finishing a module opens a badge (`lms/runtime/badges.js`). Every new module needs a two-line name in `lms/content/badges.js`. The badge shows the module, never a star rating or a score.
- **Lesson photos:** 3 or 4 per module: one at the top, one or two in later lessons (`LESSON_PHOTOS`, placed halfway down the text) and a small target or summit picture on the milestone. They are listed with their alt text in `lms/content/photos.js`, stored in `IMAGES/lessons/` as `-1200` and `-640` webp. Record the source of every new photo in `IMAGES/lessons/CREDITS.md`. Every new module needs a photo. **No picture is used twice, in any course:** each course also has its own `card`, `hook`, `overview`, `toolkit`, `community`, `support` and `supportTeam` photo in `WELCOME_PHOTOS`, and each milestone and capstone its own picture in `GOAL_PHOTOS`. Check `CREDITS.md` before choosing one.

## Brand Kit (Mandatory)
- **Source of truth:** [Brand Guidelines v1.0](https://docs.google.com/document/d/1VqUmD88KNLf1D8-oSfCaMvxQh5WjbIcrjjY2ILigwkk/edit). Electric blue `#1b23e6` is retired. Do not use blue gradients or glows.
- **Main site** (home, about, FAQ, training pages): Deep Blue `#162f82`, Midnight `#060a3d`, white, Mist `#f4f5ff`, Periwinkle `#c9ccff`, Slate `#4b5085`, Line `#d9dcf2`.
- **Emberlern** (`courses.html`, login, account, all course pages): Ink `#202943` for navigation and heroes, Paper `#f5f2ec` ground, Terracotta `#a96347` for buttons and progress, Dark Terracotta `#96523a` for links and small text, Clay `#d9a58d` accents on Ink, Stone Grey `#41495b`, Sand `#e5e1da` borders.
- **Type:** Plus Jakarta Sans for everything, JetBrains Mono for short labels and code. Both are self-hosted in `brand/fonts/`.
- **Name:** "The Data Diaries With Dee" on first use, then "Data Diaries With Dee". Never "DataDiarieswithDee" or "Data With Dee" outside web addresses and handles.
- **Founder:** the full name is "Deborah Boluwatife Adeolu", in that order, or "Dee" for short. Role: Founder and Project Lead. Social links keep their own spelling.
- **Shared files:** brand tokens and motion CSS live in `brand/brand.css`, behaviour in `brand/motion.js`. The other stylesheets in `brand/` apply the kit over each page's inline styles, so change colours there.
- **Main site shared parts:** the header and footer styles, and the infinity gallery (`.ig`), live in `brand/site.css` and `brand/site.js`. Use the gallery for sets of pictures. It moves only when the visitor moves it. Do not add auto-scrolling marquees. The one exception is the home page hero photo, which changes every 5 seconds. Inside these pages use `<div role="navigation">`, not a second `<nav>`, because page styles pin every `<nav>` to the top.
- **Smooth scroll:** `brand/motion.js` starts it (`setUpGlide`, library in `brand/lenis.min.js`) on every main and course page. Never load a second copy. Add `data-no-glide` to `<html>` on a page that must handle the wheel itself.
- **Home hero background:** `brand/hero-scenes.js` draws six character scenes that change every 9 seconds. Timing is set by `HOLD` and `CHANGE` at the top. Keep characters dim behind the headline.
- **Our impact:** one set of cards (`.im-card`) shown twice: as a carousel on the home page (`#impact`) and as a grid plus floating space in `gallery.html`. Styles and the filter buttons live in `brand/site.css` and `brand/site.js`; the floating space in `brand/gallery.js`. Every card is the same size with a square picture, a one-word label and a title of four words or fewer, with no names. The full title, date and names go in `data-tag`, `data-title` and `data-meta` on the gallery page card. The Africa background is `brand/africa.svg`. Both views are light and show four whole cards across on a computer, never a cut-off card. Only the floating space is dark. To add one, copy a card into both pages, set `data-group` (`events`, `webinars`, `training`, or `mentorship mentors` / `mentorship mentees`), give the real `width` and `height`, add its picture to `galleryImgs` and `galleryCaptions` in `index.html`, and update the counts on the buttons. Add `is-photo` for a real photo, not a flyer. `/#workshops`, `/#speaking` and `/#mentorship` open the matching set.
- **Footer links:** one short row (`.sf-links`), seven links at most on the main site and five on the courses page. The courses page footer is Dark Terracotta with an Ink bottom line, not all Ink. Do not bring back link columns.
- **Courses page:** `courses.html` with `brand/courses.css` is the one landing page for every course. `emberlern.html` only forwards to it. Do not add a second catalogue. Every course is free, so never add course prices, paid plans or "free preview" wording. Every module is open without an account.
- **Menu bar:** one "Impact" link (`/#impact`) stands for live training, speaking, mentorship and the gallery. Do not list them separately in the menu. the floating rounded bar is styled once in `brand/site.css` for every main page. The courses page uses the same bar in Ink (`brand/courses.css`). Login, account and course pages keep their own headers.
- **No coloured edges:** never put a thick coloured line down the left side of a card, quote or list. Use spacing, a plain border or a background instead.
- **Text size:** nothing smaller than 13px, and 15px or more for sentences.
- **Home courses banner:** every course is a picture tile (`.cb-course`) with its 3D picture from `IMAGES/courses/3d/` and the course name only: no hours, prices or "free". Add a tile when a course is added.
- **Motion:** reuse the shared motion layer instead of adding one-off animations, and keep it off for `prefers-reduced-motion`.

## Project & Deployment Info
- **Live Vercel URL:** https://datadiarieswithdee.vercel.app
- **Production Git Remote (`origin`):** `https://github.com/sumailasherif/datadiarieswithdee.git` (branch `main`)
- **Team Upstream Remote (`team`):** `https://github.com/Debv122/The-Data-Diaries-With-Dee-Team.git`
- **Vercel Dashboard:** https://vercel.com/data-diaries-with-dee1/datadiarieswithdee
