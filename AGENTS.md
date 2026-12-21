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
- **Every LMS UI, layout, component, or feature change MUST run across ALL courses** (`course-01`, `course-02`, `course-03`, `course-04`, and `course-cyber`). Never ship a course UI upgrade only to a single course or single module.
- **Shared Runtime & Tokens:** Put shared LMS components, progress/unlock helpers, milestone panels, references accordions, and styling in `lms/runtime/course-sync.js`, `lms/runtime/course-savanna-shell.js`, and `lms/styles/course-tokens.css` so all 36 course/module/capstone pages stay in sync.
- **Color-Only Differentiation:** Differentiate courses visually via per-course CSS custom property overrides on `body.savanna-lms[data-course="<courseId>"]` in `lms/styles/course-tokens.css` (applied via `applyCourseTheme(courseId)`), never by diverging layout or features:
  - `course-01` (Executive Operations): Warm Terracotta / Amber (`#b45309`)
  - `course-02` (Customer Operations): Royal Cobalt Blue (`#1d4ed8`)
  - `course-03` (Data Analytics): Savanna Crimson (`#c81e2b`)
  - `course-04` (Customer Support Foundations): Forest Teal (`#0f766e`)
  - `course-cyber` (Cyber Security): Electric Violet (`#6d28d9`)

## Project & Deployment Info
- **Live Vercel URL:** https://datadiarieswithdee.vercel.app
- **Production Git Remote (`origin`):** `https://github.com/sumailasherif/datadiarieswithdee.git` (branch `main`)
- **Team Upstream Remote (`team`):** `https://github.com/Debv122/The-Data-Diaries-With-Dee-Team.git`
- **Vercel Dashboard:** https://vercel.com/data-diaries-with-dee1/datadiarieswithdee
