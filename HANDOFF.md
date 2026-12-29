# Project Handoff (`HANDOFF.md`)

## Standing Workflow Rule
- **Always commit, pull, push to BOTH GitHub repos (`origin` and `team`), and deploy to Vercel after every task.** After verifying changes, stage only your modified files, commit with a clear message, run `git pull --rebase --autostash origin main`, push to **both** `origin main` and `team main`, and confirm the live Vercel deployment at https://datadiarieswithdee.vercel.app.

## Repository & Deployment
- **Live Website (Vercel):** https://datadiarieswithdee.vercel.app
- **Vercel Project:** https://vercel.com/data-diaries-with-dee1/datadiarieswithdee
- **Primary Remote (`origin`):** `https://github.com/sumailasherif/datadiarieswithdee.git` (`main` branch)
- **Team Remote (`team`):** `https://github.com/Debv122/The-Data-Diaries-With-Dee-Team.git`

## Recent Completed Changes
- Removed the **Community & Client Reviews** card (*“A weekly report that took 3 hours now takes 20 minutes.”*) from the hero proof strip in `index.html` and updated `.hero-proof-grid` to a 2-column grid for the remaining two proof cards (`1471462`).
- Removed Founder Bio, Corporate Training, and Python Coaching links from the footer (`4bf6a90`).
- Added Drive photos for 4 team members and displayed only Kambria & She Informed Initiative partners (`69d2b6a`).

- **Welcome card first:** "Welcome and overview" is the first page of every course. It opens with a card that shows a course photo, "Welcome to [course name]" and confetti, with the overview below. The animation plays every time the learner opens that page. "Start" on the account page and "Next" on a course details page (`/course-XX`) also lead there. It is drawn once for every course by `renderWelcomeCard` in `lms/runtime/course-outline.js` (styles: `.lms-welcome-card` in `lms/styles/course-tokens.css`). The name comes from `courseTitle` in `course-sync.js` and the photo from the `card` entry of `WELCOME_PHOTOS` in `lms/content/photos.js`, so a new course gets its card by adding those two. Later modules still use the padlock card. Confetti is off for `prefers-reduced-motion`. To see the card, open `/course-XX-welcome` with nothing after it.
- **Support page:** every Welcome module has a support page after the community page, with the WhatsApp group button and the official email. The group link is `WHATSAPP_GROUP` at the top of `lms/runtime/welcome-page.js`. The button always says "Join group". While the link is empty, it opens an email to us and a note under it says so.
- **No repeated pictures:** every course photo is used once only, across all courses. `WELCOME_PHOTOS` (card, hook, overview, toolkit, community, support, supportTeam) and `GOAL_PHOTOS` (one per milestone and capstone) are in `lms/content/photos.js`; sources are in `IMAGES/lessons/CREDITS.md`. A new course needs its own set.
- **Page loading:** course pages hide their plain HTML with `lms-wait` until the course design is drawn (`rememberOutline` in `course-outline.js` removes it). If the scripts fail, the plain lesson shows after 8 seconds. `prefetchPage` fetches the next page when a learner points at a link or finishes a module. `vercel.json` lets browsers keep fonts for a year; pictures replaced under the same name can take about an hour to update.
- **Sidebar:** shows only the current module. "Show all modules" brings the full list back.
- **Mark as complete:** opens the next lesson or module, and saves finished modules to the learner's account (`finishModule`, `DD.saveModuleDone`). Account progress loads on every device (`addAccountProgress` in `course-sync.js`).
- **Footers:** seven links at most on the main site, five on the courses page. The courses footer is terracotta with the folded shapes from the certificate (`brand/courses.css`); the "Every course is free" photo section above it was removed on request.
- **Testimonials:** only comments about the community or the training, never ones addressed to Dee. Never invent comments.

## Notes for Next Session
- Project-level agent instructions are stored in `AGENTS.md` at the repo root (auto-loaded by Antigravity).
- Check `git status` before committing if multiple sessions are editing the workspace concurrently.

## Tech Stack Costs, Free vs. Paid Credits & Course (LC) Modules Setup

| Layer | Service | Free / MVP Tier (Credits & Usage You Get) | Paid / Growth Tier (What You Upgrade To) |
| :--- | :--- | :--- | :--- |
| **Hosting & Serverless APIs** | **Vercel** | **\$0 / mo (Hobby — non-commercial):** 100 GB/mo Fast Data Transfer (hard cap), 1,000,000 Serverless Function invocations/mo | **\$20 / mo per seat (Pro):** \$20/mo usage credit pool, 1 TB/mo CDN data transfer + 1M CDN requests, usage-based invocations (\$0.60/1M from credit), commercial use allowed |
| **Database, Auth & Edge Functions** | **Supabase** | **\$0 / mo (Free):** 500 MB DB, 50,000 MAUs, 5 GB standard + 5 GB cached egress, 1 GB file storage, max 2 active projects (pauses after 7 days inactivity; no daily backups) | **\$25 / mo (Pro):** \$10/mo compute credit, 8 GB DB/project, 100,000 MAUs, 250 GB standard + 250 GB cached egress, 100 GB storage, unlimited projects, never pauses, daily backups (7-day retention) |
| **Google OAuth** | **Google Cloud Console** | **\$0 / mo:** Unlimited Google Sign-In logins via Supabase Auth | **\$0 / mo:** Same free tier |
| **Global Payments** | **Stripe** | **\$0 / mo fixed:** Checkout + Webhooks + Test Mode; **2.9% + \$0.30** per successful card charge | **\$0 / mo fixed:** Same pay-as-you-go transaction fee |
| **Local / Mobile Money (Ghana)** | **Paystack** *(Recommended)* / Flutterwave / Hubtel | **\$0 / mo fixed:** MTN MoMo, Telecel Cash, AirtelTigo Money & local cards in GHS; ~**1.95%** local Ghana (~3.8% intl) | **\$0 / mo fixed:** Same pay-as-you-go transaction fee |
| **Contact & Transactional Emails** | **Resend** *(or Formspree)* | **Resend Free (\$0):** 3,000 emails/mo (100/day hard cap), 3 domains<br>**Formspree Free (\$0):** 50 submissions/mo, 30-day history, no uploads/exports | **Resend Pro (\$20/mo):** 50,000 emails/mo (no daily cap), 10 domains<br>**Formspree Personal (\$15/mo or \$10/mo annual) / Pro (\$30/mo):** 200 or 2,000 submissions/mo + exports/webhooks |
| **Custom Domain & DNS** | Namecheap / Cloudflare | **\$0 / mo:** Cloudflare DNS (free SSL, CDN, DDoS protection) | **~\$12–\$15 / yr:** Domain registration/renewal (`thedatadiarieswithdee.com`) |
| **Course Media / Video *(Optional)*** | **Bunny Stream** / **Cloudflare Stream** / Unlisted YouTube | **\$0 / mo:** HTML/text lessons or unlisted YouTube | **Cloudflare Stream (\$5/mo per 1,000 mins stored + \$1/1,000 mins delivered)** or **Bunny Stream (~\$0.01/GB, \$1/mo min)** |
| **In-Browser Python & SQL Labs (LC Modules)** | **Pyodide** + **sql.js** (WebAssembly) | **\$0 / mo:** Unlimited client-side Python & SQL runs in browser (zero server compute) | **\$0 / mo:** Open-source; stays \$0/mo at any scale |
| **Completion Certificates (LC Capstones)** | **pdf-lib** (via Vercel Function) | **\$0 / mo:** Unlimited dynamic PDF certificate generation | **\$0 / mo:** Open-source; stays \$0/mo |
| **Learner & Module Analytics *(Optional)*** | **Vercel Web Analytics** / **PostHog** | **Vercel Free:** 50,000 events/mo<br>**PostHog Free:** 1,000,000 events/mo + 5K replays | **Vercel Pro Analytics:** Included in Pro (\$10/mo add-on at higher volume)<br>**PostHog Paid:** Pay-as-you-go after 1M events/mo |

- **Total Estimated Monthly Cost:** **\$0 / mo fixed** for Phase 1–2 MVP (+ ~\$12/yr domain + payment txn fees); **~\$25–\$45 / mo** for Phase 3 active paid cohorts (Supabase Pro \$25/mo + Vercel Pro \$20/mo).
- **Where Used for Course / LC Modules Setup:**
  - **Vercel + Cloudflare DNS:** Serves `courses.html`, `emberlern.html`, `course-01`–`course-04`, `course-cyber`, and runs `/api/module` + `/api/checkout-*` + `/api/webhook-*` serverless routes.
  - **Supabase (Auth + Postgres RLS + Storage) + Google OAuth:** Powers `login.html`, `account.html`, and `auth.js` for sign-in, module `progress`, capstone `submissions`, paid `enrollments`, `community_members`, and private gated module/dataset storage.
  - **Paystack & Stripe:** Powers the **🔒 Unlock Full Course** paywall on Modules 4–10 + Capstones.
  - **Resend:** Sends enrollment receipts, unlock confirmations, and community onboarding emails.
  - **Pyodide + sql.js, pdf-lib, and PostHog/Vercel Analytics:** Power in-browser Python/SQL labs, automated capstone PDF certificates, and module completion/drop-off tracking.
  - Full roadmap & database schema details: [FEEDBACK_AND_EXECUTION_PLAN.md](FEEDBACK_AND_EXECUTION_PLAN.md).
