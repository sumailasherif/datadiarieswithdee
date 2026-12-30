# Backend guide: Data Diaries With Dee and Emberlern

This guide takes the site from "pages only" to a working backend, using free plans. It is sized for about 50 learners. Follow the steps in order; each one ends with a check.

## 1. Where things stand

**Sign-in does not work on the live site today.** The Supabase project named in `auth.js` (`agudnmzrbvrqtpsxcugl`) no longer has a web address, so it was most likely paused for a long time or deleted. Until Step 3 is done the site runs without sign-in (`ACCOUNTS: false` in `auth.js`): every course is open, and progress, files and certificates stay in each learner's browser.

Everything else works without it. Learners can open every module, and their progress is kept in their own browser.

| Part of the site | Today | After this guide |
| :--- | :--- | :--- |
| Main pages, gallery, FAQ | Working | No change |
| Courses, quizzes, activities, badges | Working, saved in the browser | Also saved to the account |
| Contact form | Set up with Formspree | Same, after the test in Step 8 |
| Sign-up, sign-in, Google sign-in | Not working | Working |
| Milestone and capstone uploads | Not working | Working, private files |
| Certificates | Sample only (demo pass) | Real, with an ID anyone can check |

## 2. The plan in one picture

![How the parts connect](diagrams/architecture.svg)

There is no server to write or look after. The website talks to Supabase directly, and rules inside the database decide what each person may see. That is why the public key in `auth.js` is safe to publish, and why the `service_role` key must **never** go into the website or GitHub.

## 3. Free services and their limits

| Job | Service | Free limit | Enough for 50 learners? |
| :--- | :--- | :--- | :--- |
| Accounts, database, files | Supabase Free | 50,000 monthly users, 500 MB database, 1 GB files, 2 active projects | Yes, but watch file storage |
| Sign-in emails | Gmail SMTP or Brevo | Gmail about 500 a day, Brevo 300 a day | Yes |
| Contact form | Formspree Free | 50 messages a month | Yes |
| Keep the database awake | GitHub Actions | Free for a job this small | Yes |
| Website hosting | Vercel Hobby | Free, for **non-commercial** use only | See the warning below |

Limits change. Check each service's pricing page on the day you sign up.

**Hosting warning.** Vercel says its free plan is for non-commercial, personal use. This site also offers paid corporate training, so ask Vercel support whether it qualifies. If it does not, choose Vercel Pro (20 US dollars a month) or move the pages to a host whose free plan allows business use.

**File storage.** 1 GB holds about 200 files of 5 MB each. If uploads grow, lower the limit to 1.5 MB, which gives room for about 680 files. Change it in section 4b of `supabase/schema.sql` and in `MAX_BYTES` in `lms/runtime/submission.js`.

## 4. Build order

![The build order](diagrams/build-order.svg)

### Step 1. Create the Supabase project

1. Sign in at supabase.com with an account the **team** owns, not one person's private account.
2. Choose **New project**. Name it `emberlern`, choose a European region, and save the database password in a password manager.
3. Add a second team member under **Organization > Team**, so one lost login cannot lock everyone out.

**Check:** the project page opens and shows a project URL.

### Step 2. Create the tables and rules

1. Open **SQL Editor > New query**.
2. Copy the whole of `supabase/schema.sql` into it and choose **Run**. It is safe to run again later.

![What the database holds](diagrams/data-model.svg)

| Section of the file | What it makes |
| :--- | :--- |
| 2 | `progress`: one row for each finished module |
| 3 | `submissions`: written answers and details of uploaded files |
| 4 | `milestone-files`: the private place for uploads |
| 5 | Rules that refuse made-up courses and very long answers |
| 6 | `certificates`, plus the functions that issue and check them |
| 7 | `ping`, used to keep the project awake |

**Check:** **Table Editor** shows `progress`, `submissions` and `certificates`, each marked with RLS on. **Storage** shows `milestone-files`, marked private.

### Step 3. Connect the website

1. In Supabase, open **Project Settings > API**.
2. In `auth.js`, near the top, set `ACCOUNTS: true` (it is `false` today, so the site runs without sign-in) and replace two values:

```js
SUPABASE_URL: 'https://YOUR-PROJECT.supabase.co',
SUPABASE_ANON_KEY: 'YOUR anon public (or publishable) key',
```

3. Change nothing else. `COURSES` in the same file already lists every course.

**Check:** open `/login` on your own computer. The message "We can't reach the sign-in service" is gone.

### Step 4. Set the web addresses

Open **Authentication > URL Configuration**.

- **Site URL:** `https://datadiarieswithdee.vercel.app`
- **Redirect URLs:** add `https://datadiarieswithdee.vercel.app/**` and, for testing, `http://localhost:8000/**`

**Check:** both addresses are in the list. If one is missing, email links and Google sign-in open the wrong page.

### Step 5. Turn on emails

Supabase's built-in email sender is only for testing. It allows about 2 emails an hour and may only write to your own team, so real learners would never get their confirmation link.

**Simplest free choice: the team Gmail account**

1. Turn on 2-Step Verification for the Gmail account, then create an **App password** in the Google Account security settings.
2. In Supabase, open **Authentication > Emails > SMTP Settings** and turn on custom SMTP.
3. Fill in host `smtp.gmail.com`, port `465`, the Gmail address as the username, and the App password as the password. Use the sender name `Data Diaries With Dee`.
4. Under **Authentication > Rate Limits**, check the hourly email limit. It starts at 30 an hour with custom SMTP, so raise it before inviting a whole group at once.

Brevo works the same way with its own host and key.

**Check:** sign up with an address outside the team. The email arrives within a few minutes and its link opens `/account`.

### Step 6. Turn on Google sign-in

1. In Google Cloud Console, create a project and fill in the **OAuth consent screen** (app name, logo, support email). Set it to **In production**, or only test users can sign in.
2. Create an **OAuth client ID** of type **Web application**.
3. Authorised JavaScript origin: `https://datadiarieswithdee.vercel.app`
4. Authorised redirect URI: `https://YOUR-PROJECT.supabase.co/auth/v1/callback`
5. In Supabase, open **Authentication > Providers > Google**, turn it on, and paste the client ID and secret.

**Check:** "Continue with Google" on `/login` brings you back to **My courses**. To hide the button for now, set `GOOGLE_LOGIN: false` in `auth.js`.

### Step 7. Test the learner journey

Use a new account and the shortest course, Technical Writing. It has one module and a capstone.

| Do this | You should see |
| :--- | :--- |
| Finish the module and choose Mark as complete | A badge, then a row in `progress` |
| Open the same course on another device and sign in | The module is already marked done |
| Upload a PDF on the capstone page | "Submitted" with the date, and the file in Storage |
| Try a file over 5 MB, then an `.exe` file | A clear message, and no upload |
| Mark the capstone complete, then open My courses | A **Get certificate** button |
| Type your name on the certificate page | A certificate with an ID starting `EMB-`, and a PDF download |
| Open `/certificate?id=` followed by that ID, signed out | "This certificate is real", with the name, course and date |
| Sign in with a second account | None of the first learner's work |

Then set `DEMO: false` in `auth.js` if you no longer want the demo pass at `/login?demo`.

### Step 8. Check the contact form

1. Sign in to Formspree with the team email and confirm that form `xykownqg` belongs to you.
2. Send one message from the home page.

**Check:** the message reaches the team inbox. If the form is not yours, create one and change the address in the `contact-form` tag in `index.html`.

### Step 9. Keep the project awake

Supabase pauses free projects after about a week without activity. This small daily job prevents that. Create `.github/workflows/keep-awake.yml`:

```yaml
name: Keep the database awake
on:
  schedule:
    - cron: "17 6 * * *"
  workflow_dispatch:
jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - run: |
          curl --fail -X POST "$URL/rest/v1/rpc/ping" \
            -H "apikey: $KEY" -H "Content-Type: application/json" -d '{}'
        env:
          URL: ${{ secrets.SUPABASE_URL }}
          KEY: ${{ secrets.SUPABASE_ANON_KEY }}
```

In GitHub, add both values under **Settings > Secrets and variables > Actions**. GitHub stops scheduled jobs in public repositories after 60 days without a commit, so look at the **Actions** tab once a month.

**Check:** run it by hand from the **Actions** tab. It ends with a green tick.

## 5. Running it day to day

**Review learners' work.** Section 4d of `supabase/schema.sql` has a ready query. Save it in the SQL Editor as "Submissions to review". It lists each learner's email, milestone and file.

**Back up once a week.** The free plan has no automatic backups. In **Table Editor**, export `progress`, `submissions` and `certificates` as CSV, and keep them in a private team folder. Never put them in GitHub.

**Remove a learner who asks.** Delete their folder in **Storage > milestone-files**, then delete the user in **Authentication > Users**. Their progress, answers and certificates go with the account.

**Add a course or module.** Change the course lists in `auth.js`, the course code in sections 4c and 5, and the number of modules in section 6. Then run `schema.sql` again.

## 6. Privacy and safety

- Collect only what is needed: name, email, progress and submitted work.
- Publish a short privacy page saying what is kept, why, for how long and how to ask for deletion. Ghana's Data Protection Act, 2012 (Act 843) applies to learners' data; check whether the organisation must register with the Data Protection Commission.
- Turn on two-factor sign-in for the Supabase, GitHub, Google and Vercel accounts.
- Learners mark their own modules as complete, so a certificate means "completed", not "examined". To make it stronger, have a mentor approve each capstone first (see the next section).

## 7. Good next steps, after launch

1. **Mentor review.** Add an `approved_at` column to `submissions` that only mentors can set, and make `issue_certificate` check it.
2. **A review page** for mentors, in place of the saved query.
3. **Privacy page**, linked from sign-up.
4. **A paid plan**, only when needed. Supabase Pro costs 25 US dollars a month, never pauses, and adds daily backups and 100 GB of files.

## 8. If something goes wrong

| What you see | Likely cause | What to do |
| :--- | :--- | :--- |
| "We can't reach the sign-in service" | Project paused, or a wrong URL in `auth.js` | Restore the project, or repeat Step 3 |
| No confirmation email | Built-in email sender, or a wrong App password | Repeat Step 5, and check the spam folder |
| Google shows "redirect_uri_mismatch" | The callback address does not match | Copy it again in Step 6 |
| "File uploads are not available" | Section 4 has not been run | Run `schema.sql` again |
| "We could not open your certificate" | Section 6 has not been run | Run `schema.sql` again |
| Email links open the wrong page | Site URL is wrong | Repeat Step 4 |

## 9. What has been tested

The whole of `schema.sql` was run on a real Postgres engine, with 22 checks. Learners could not read or change each other's work, visitors could see nothing private, and nobody could write or change a certificate directly. The website side was tested against a stand-in for Supabase. The live services in Steps 1 to 9 have not been tested, because the new project does not exist yet. That is what the checks are for.
