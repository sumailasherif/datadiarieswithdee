# Feedback, Technical Architecture, Cost Breakdown & Execution Plan

This document captures the latest product/UI feedback, the technical architecture and cost estimate required to scale **The Data Diaries With Dee** (including full course rendering, backend, auth, and community onboarding), the freemium course-locking plan (**Stripe + Mobile Money**), and our phased execution roadmap.

---

## 1. Captured Feedback & Action Items

### A. Team Section (`index.html`)
1. **Deborah's Name & Role**
   - Update Deborah's full name to: **`[TO CONFIRM — left blank in feedback; currently "Adeolu Deborah (Dee)" / "Adeolu Deborah Boluwatife"]`**
   - Update Deborah's role to: **`Founder & Project Lead`** (currently `Founder & Community Management`).
2. **Round Frame for Team Images**
   - Convert `.team-portrait` / team avatars to circular/round frames (`border-radius: 50%`, `aspect-ratio: 1 / 1`, `object-fit: cover`, centered alignment, subtle ring/border styling).
3. **Add Amara Florence Okeke**
   - Add **Amara Florence Okeke** as the 6th team member (gives a clean balanced 3×2 desktop grid).
   - Photo: **Received** (attached portrait).
   - Still needed: Role/title, short role description, and optional LinkedIn URL.
4. **Role Description Effect**
   - Implement the interactive role description effect inspired by: `https://global-sustainability-challengesola.vercel.app/#team` (to be inspected and replicated cleanly in CSS/JS across all team cards, with mobile tap support).

### B. Partners Section (`index.html`)
5. **Add 3rd and 4th Partner Cards**
   - Current partners: **Kambria · SIIA** and **She Informed Initiative**.
   - **3rd Partner Logo:** **Received** (blue & gold shield crest with *"TRUST · EXCELLENCE · PUBLIC VALUE"*).
   - **4th Partner Logo:** **Not yet received** (only 2 images were attached: Amara's portrait + 1 partner crest).
   - Still needed: 4th partner image, plus official organisation names and one-line subtitles for both Partner #3 and Partner #4.

### C. Footer & Contact (`index.html`)
6. **Footer Contact Link & Form Email**
   - Update the footer email link and visible address from `Thedatadiarieswithdee@gmail.com` to **`datadiarieswithdee@gmail.com`** (`mailto:datadiarieswithdee@gmail.com`).
   - Verify/update the contact form delivery target (`#contact-form`, currently Formspree `https://formspree.io/f/xykownqg`) so submissions route directly to **`datadiarieswithdee@gmail.com`**.

### D. Community Integration During Courses
7. **Joining the Community While Taking the Course**
   - Learners taking courses should be seamlessly invited to join the Data Diaries community without leaving their learning flow:
     - Add a **"Join Community"** opt-in checkbox during account signup (`login.html`) and a community membership status card in `account.html`.
     - Add a subtle **"Join Community"** button/banner inside the persistent course bottom bar (`auth.js` `#dd-bar`) and at the end of free preview modules (e.g., after completing Module 1 / Module 3) linking directly to WhatsApp / LinkedIn / Community Hub + recording opt-in in Supabase.

---

## 2. Technical Architecture & Cost Breakdown

### Current Stack Snapshot (Already in Repo)
- **Frontend & Course Catalog:** Static HTML/CSS/JS hosted on **Vercel** (`https://datadiarieswithdee.vercel.app`), containing **4 courses** (`course-01`, `course-02`, `course-03`, `course-cyber`) across **~35+ HTML module & capstone pages**.
- **Auth & Database:** **Supabase** is already wired in `auth.js` and `supabase/schema.sql` (`progress` and `submissions` tables with Row Level Security, plus Google OAuth support).
- **Important Security Gap Today:** Course modules are currently static `.html` files in the public repository, and `auth.js` hides gated modules using CSS (`display: none`). While fine for a free-account gate, **a paid course cannot rely solely on client-side CSS hiding** because anyone could view source or disable JavaScript to read locked modules.

### Recommended Production Stack & Services (Free vs. Paid Quotas & Credits)

| Layer | Service | Free / MVP Tier (Credits & Usage You Get) | Paid / Growth Tier (What You Upgrade To) |
| :--- | :--- | :--- | :--- |
| **Hosting & Serverless APIs** | **Vercel** | **\$0 / mo (Hobby — non-commercial):**<br>• **100 GB / mo** Fast Data Transfer (hard cap — pauses if exceeded)<br>• **1,000,000** Serverless Function invocations / mo | **\$20 / mo per seat (Pro):**<br>• Includes **\$20 / mo** usage credit pool<br>• **1 TB (1,000 GB) / mo** CDN data transfer + **1M** CDN requests<br>• Usage-based invocations (\$0.60 / 1M drawn from the \$20 credit) + commercial use allowed |
| **Database, Auth & Edge Functions** | **Supabase** | **\$0 / mo (Free):**<br>• **500 MB** PostgreSQL database storage<br>• **50,000** Monthly Active Users (MAUs)<br>• **5 GB** standard + **5 GB** cached egress<br>• **1 GB** file storage, max **2** active projects<br>• Pauses after **7 days** of inactivity; no daily backups | **\$25 / mo (Pro):**<br>• Includes **\$10 / mo** compute credit<br>• **8 GB** database disk per project<br>• **100,000** MAUs included<br>• **250 GB** standard + **250 GB** cached egress<br>• **100 GB** file storage, unlimited projects, **never pauses**, daily backups (7-day retention) |
| **Google OAuth (Sign in with Google)** | **Google Cloud Console** | **\$0 / mo:**<br>• Unlimited Google Sign-In logins via Supabase Auth (standard OAuth rate limits; no per-user fee) | **\$0 / mo:**<br>• Same free tier (no paid upgrade needed for OAuth login) |
| **Global Payments (Cards / Apple Pay / Google Pay)** | **Stripe** | **\$0 / mo fixed:**<br>• Full Checkout + Webhooks + Test Mode<br>• **2.9% + \$0.30** per successful card charge | **\$0 / mo fixed:**<br>• Same pay-as-you-go transaction fee (custom volume pricing only at high scale) |
| **Mobile Money & Local Payments (Ghana / Africa)** | **Paystack** *(Recommended)* or **Flutterwave** / **Hubtel** | **\$0 / mo fixed:**<br>• Full **MTN MoMo, Telecel Cash, AirtelTigo Money**, & local cards in **GHS**<br>• ~**1.95%** per local Ghana transaction (~3.8% intl) | **\$0 / mo fixed:**<br>• Same pay-as-you-go transaction fee (no monthly subscription) |
| **Contact Form & Transactional Emails** | **Resend** *(or Formspree)* | **Resend Free (\$0 / mo):**<br>• **3,000** emails / mo (**100 / day** hard cap), **3** verified domains, 30-day log retention<br><br>**Formspree Free (\$0 / mo):**<br>• **50** submissions / mo, unlimited forms, 30-day history, no file uploads/exports | **Resend Pro (\$20 / mo):**<br>• **50,000** emails / mo (**no daily cap**), **10** domains, pay-as-you-go overages (~\$0.90 / 1K emails)<br><br>**Formspree Personal (\$15/mo or \$10/mo annual) / Pro (\$30/mo):**<br>• **200** submissions/mo (Personal, 1 GB uploads, CSV export) or **2,000**/mo (Pro, webhooks & auto-responses) |
| **Custom Domain & DNS** | Namecheap / Cloudflare | **\$0 / mo** for Cloudflare DNS (free SSL, CDN, DDoS protection) | **~\$12–\$15 / yr** domain registration/renewal (`thedatadiarieswithdee.com`) |
| **Course Media / Video Hosting *(Optional)*** | **Bunny Stream** / **Cloudflare Stream** / Unlisted YouTube | **\$0 / mo** (HTML/text lessons or unlisted YouTube) | **Cloudflare Stream (\$5 / mo per 1,000 mins stored + \$1 per 1,000 mins delivered)** or **Bunny Stream (pay-as-you-go ~\$0.01/GB, \$1/mo min)** |
| **In-Browser Python & SQL Labs (LC Modules)** | **Pyodide** + **sql.js** (WebAssembly) | **\$0 / mo:**<br>• Unlimited client-side Python & SQL code runs inside the learner's browser (zero backend compute cost) | **\$0 / mo:**<br>• Open-source; stays **\$0 / mo** at any scale |
| **Completion Certificates (LC Capstones)** | **pdf-lib** (via Vercel Function) | **\$0 / mo:**<br>• Unlimited dynamic PDF certificate generation (uses existing Vercel Function invocations) | **\$0 / mo:**<br>• Open-source library; stays **\$0 / mo** |
| **Learner & Module Analytics *(Optional)*** | **Vercel Web Analytics** / **PostHog** | **Vercel Web Analytics Free:** **50,000** events / mo<br>**PostHog Free:** **1,000,000** events / mo + 5K session replays | **Vercel Pro Analytics:** Included in Pro (\$10/mo add-on for higher volume)<br>**PostHog Paid:** Pay-as-you-go after 1M events/mo (~\$0.000225/event) |

### Total Estimated Monthly Cost
- **Phase 1–2 (MVP Launch / First Paying Cohort):** **\$0 / month fixed** (Vercel Hobby + Supabase Free + Google OAuth + Resend Free + Paystack/Stripe pay-per-transaction fees) + domain renewal (~\$12/yr).
- **Phase 3 (Active Paid Cohorts — Recommended Production):** **~\$25–\$45 / month** (Supabase Pro \$25/mo so the DB never pauses + Vercel Pro \$20/mo when commercial traffic grows) + payment transaction fees.

### Course Rendering Architecture (Handling the Full Course Catalog)
Because there are 4 full courses (~35+ module files, some up to ~500 KB like `course-03-module-03.html`), we should handle rendering in two stages:
1. **Free Modules (Modules 1–2 or 1–3):** Keep as fast, SEO-friendly static HTML pages on Vercel (instant load, zero serverless cost).
2. **Locked / Paid Modules (Modules 4–10 + Capstone):**
   - **Stage A (Fast Launch):** Gate via `auth.js` checking `public.enrollments` in Supabase (`status = 'active'`). Shows a clean **🔒 Unlock Full Course** paywall card with **Pay with Mobile Money (GHS)** and **Pay with Card (Stripe)**.
   - **Stage B (True Server-Side Protection — Recommended before scaling):** Move paid module body content out of public static HTML into either:
     - Private **Supabase Storage** buckets or a `course_modules` Postgres table, served via a Vercel Serverless Function (`/api/module?course=03&unit=module-04`) that validates the user's Supabase JWT + active enrollment before returning the HTML; **OR**
     - Migrate the course shell into a lightweight **Next.js / Astro** app on Vercel with server-side rendering (SSR) so locked modules are never shipped to unauthenticated/unpaid browsers.

### Where Each Tech Stack Item Is Needed for the Course / Learning Center (LC) Modules Setup

| LC Module / Feature Area | Tech Stack Item Used | Exact Role in the Course Setup |
| :--- | :--- | :--- |
| **Course Catalog, Portal & Free Modules (1–3)** (`courses.html`, `emberlern.html`, `course-01..04`, `course-cyber`) | **Vercel** + **Custom Domain / Cloudflare DNS** | Fast static delivery of all course pages, clean URLs (`vercel.json`), and SSL. |
| **Learner Accounts, Progress & Capstone Submissions** (`login.html`, `account.html`, `auth.js`) | **Supabase Auth + Postgres (RLS)** + **Google OAuth** | Handles Email & Google Sign-In, saves per-module completion (`progress`), capstone work (`submissions`), and cohort opt-ins (`community_members`). |
| **Locked Paid Modules (4–10 + Capstones)** | **Vercel Serverless Functions** (`/api/module`) + **Supabase Storage** (private bucket) | Verifies the learner's JWT + `enrollments` row on the server before serving gated module content, datasets, and rubrics. |
| **Course Checkout & Cohort Payments** | **Paystack** (GHS / MTN MoMo / Telecel) + **Stripe** (USD / Cards) | Unlocks paid courses/modules automatically via `/api/checkout-*` and `/api/webhook-*`. |
| **Course Receipts, Welcome & Cohort Emails** | **Resend** + **Cloudflare DNS** (SPF/DKIM) | Sends enrollment confirmations, unlock receipts, and community onboarding emails from `thedatadiarieswithdee.com`. |

#### Additional Tools Needed Specifically for the LC Modules
1. **In-Browser Python & SQL Practice Labs (`Pyodide` + `sql.js`) — \$0 / mo:**
   - Runs Python (pandas/data cleaning) and SQL queries directly inside the learner's browser via WebAssembly — **zero server execution cost** and works even on Vercel Hobby/Pro without needing a separate code-execution backend.
2. **Downloadable Datasets & Templates (`Supabase Storage` or `GitHub/CDN`) — \$0 / mo (within Free 1 GB / Pro 100 GB):**
   - Hosts `.csv`, `.xlsx`, `.pbix`, and `.ipynb` practice files; free-module datasets can be public, while capstone/paid datasets live in private Supabase Storage buckets with signed URLs.
3. **Completion Certificate Generator (`pdf-lib` via Vercel Function) — \$0 / mo:**
   - Generates personalized PDF certificates with the learner's name, course title, and verification ID once all modules + capstone are marked complete in Supabase.
4. **Video Walkthroughs *(Optional — only if adding video lessons)*:**
   - **Unlisted YouTube (\$0 / mo)** for Modules 1–3 free previews, or **Bunny Stream / Cloudflare Stream (~\$1–\$5 / mo)** for domain-locked paid module videos.
5. **Learner Funnel & Module Drop-Off Analytics *(Optional)*:**
   - **Vercel Web Analytics** (Free tier included) or **PostHog** (Free up to **1M events / mo**) to track which modules learners start, complete, or drop off on.

---

## 3. Freemium & Payment-Lock Plan 🔒 (Stripe + Mobile Money)

### Access Tiers
| Tier | What's Included | Requirement |
| :--- | :--- | :--- |
| **Free Preview** | Course overview + **Modules 1–2** (or **1–3**, configurable via `FREE_MODULES`) | No payment (optional free account for progress saving & community join) |
| **Locked Modules 🔒** | **Modules 4–10 + Capstone Project + Certificate + Community Cohort Access** | One-time course payment (or bundle/subscription) verified via **Stripe** or **Paystack (Mobile Money)** |

### Database Schema Additions (`supabase/schema.sql`)
1. `public.courses` — `id`, `slug`, `title`, `price_ghs`, `price_usd`, `free_module_count`, `is_active`
2. `public.enrollments` — `id`, `user_id`, `course_id`, `status` (`active` | `revoked`), `granted_via` (`stripe` | `paystack_momo` | `manual`), `granted_at`
3. `public.payments` — `id`, `user_id`, `course_id`, `provider` (`stripe` | `paystack`), `provider_ref`, `amount`, `currency` (`GHS` | `USD`), `status` (`pending` | `paid` | `failed`), `created_at`
4. `public.community_members` — `id`, `user_id`, `email`, `full_name`, `joined_from_course`, `whatsapp_opt_in`, `created_at`

> **Security Rule (RLS):** Users can `SELECT` their own `enrollments` and `payments`, but **cannot** `INSERT` or `UPDATE` `enrollments` from the browser. Only verified backend webhooks (using the Supabase `service_role` key on the server) can insert an `active` enrollment after payment confirmation.

### Payment & Unlock Flow
```mermaid
flowchart LR
  A["Learner clicks Locked Module 🔒"] --> B["Paywall Modal: Stripe (Card) or Paystack (MoMo)"]
  B --> C["Vercel API creates Checkout Session"]
  C --> D["User completes Card / MTN MoMo / Telecel Cash payment"]
  D --> E["Payment Provider sends Webhook to /api/webhook"]
  E --> F["Server verifies signature & writes active row to Supabase enrollments"]
  F --> G["Learner redirected back -> Module Unlocked Automatically"]
```

---

## 4. Phased Execution Roadmap

### Phase 1 — Immediate Website & Brand Updates (Completed)
- [x] Confirm Deborah's exact full name (**Adeolu Deborah Boluwatife ("Dee")**) and update her role to **Founder & Project Lead**.
- [x] Apply circular/round portrait frames (`border-radius: 50%`) to all Team cards.
- [x] Inspect `https://global-sustainability-challengesola.vercel.app/#team` and replicate the role description hover/focus-within expand & chevron-rotate reveal effect across all Team cards.
- [x] Save Amara Florence Okeke's photo (`IMAGES/team/amara.jpg`) and add her Team card (**Curriculum Lead**).
- [x] Save 3rd & 4th partner logos (`IMAGES/partners/public-value-partner.jpg` and `IMAGES/partners/grabbit-express.jpg`) and add both cards (**Public Value Academy** & **Grabbit Express**) to **Our Partners**.
- [x] Update footer contact link to `datadiarieswithdee@gmail.com`.
- [x] Commit & push to `origin/main`.

### Phase 2 — Community Integration Inside Courses (1 Session)
- [ ] Add `community_members` table to `supabase/schema.sql`.
- [ ] Add community opt-in during signup (`login.html`) and community hub card in `account.html`.
- [ ] Add **"Join the Community"** prompt inside `auth.js` course progress bar & end-of-free-module banner.
- [ ] Commit & push to `origin/main`.

### Phase 3 — Freemium Lock UI & Payment Infrastructure (2–3 Sessions)
- [ ] Add `courses`, `enrollments`, and `payments` tables + strict RLS policies to `supabase/schema.sql`.
- [ ] Set up **Paystack** (Ghana Mobile Money: MTN MoMo, Telecel Cash, AirtelTigo Money) and **Stripe** (international cards) accounts and API keys in Vercel Environment Variables.
- [ ] Build Vercel Serverless Functions:
  - `/api/checkout-stripe`
  - `/api/checkout-paystack`
  - `/api/webhook-stripe`
  - `/api/webhook-paystack`
- [ ] Update `auth.js` and `courses.html` to display **Free** vs **🔒 Locked** badges and launch the unlock checkout modal.
- [ ] Test end-to-end with Stripe Test Cards and Paystack Test Mobile Money.

### Phase 4 — Server-Side Course Content Protection (1–2 Sessions)
- [ ] Move paid module content (Modules 4–10 + Capstones) behind an authenticated Vercel API route (`/api/module`) backed by private Supabase Storage / Postgres so locked content cannot be bypassed via View Source.
- [ ] Add admin manual-unlock tool (for scholarship / corporate cohort students).

---

## 5. Quick Inputs Needed Before Executing Phase 1

1. **Deborah's exact full name** (the quotes in your message were empty `""` — should it be `Adeolu Deborah Boluwatife` or another format?).
2. **Amara Florence Okeke's role/title, short bio, and LinkedIn URL** (if she has one).
3. **3rd & 4th Partner details:**
   - Name & subtitle for the **3rd partner** (the *"TRUST · EXCELLENCE · PUBLIC VALUE"* blue/gold crest).
   - **Image**, name & subtitle for the **4th partner** (only 2 images came through in the last message).
4. **Pricing & Free-Module Split (for Phase 3):** How many modules per course should stay free (e.g., Modules 1–2 or Modules 1–3), and what is the planned price per course in **GHS** and **USD**?
