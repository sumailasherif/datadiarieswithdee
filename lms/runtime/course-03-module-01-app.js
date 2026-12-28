/* ==========================================================================
   Data Diaries With Dee — Course 03 Module 01 Savanna LMS Runtime
   Zero-build ES module implementing the exact TypeScript schema in lms/types/course.ts
   and persistence adapter contract in lms/hooks/useCourseProgress.ts.
   ========================================================================== */

import {
  celebrateModuleComplete,
  applyCourseTheme,
  buildModuleCheckpointData,
  COURSE_03_TRACK,
  escapeHtml,
  getAdjacentModules,
  getAvatarInitials,
  getCourseSummary,
  getModuleMeta,
  handleMilestoneEvent,
  isModuleCompleted,
  isModuleUnlocked,
  loadCourseStore,
  markModuleCompletedAndUnlockNext,
  renderAppIconRail,
  renderContextHeader,
  renderDeadlineCallout,
  renderInstructionBanner,
  renderMobileRailLinks,
  renderModuleCheckpointCard,
  renderReminderCard,
  renderVideoEmbedCard,
  saveCourseStore,
} from "./course-sync.js";
import { layoutProse, withNames } from "./lesson-layout.js";
import { layoutMilestone, rememberOpenBars, renderBar, renderMilestonePage } from "./milestone-page.js";

const MODULE_ID = "course-03-module-01";
const TRACK = COURSE_03_TRACK;
const MOD_META = getModuleMeta(MODULE_ID);
const { nextModule: NEXT_MODULE } = getAdjacentModules(MODULE_ID);

const CURRENT_MODULE = {
  id: MODULE_ID,
  code: MOD_META.code,
  title: MOD_META.title,
  href: MOD_META.href,
  lessons: [
    { id: "course-03-module-01-l1", anchor: "#l1", code: "1.1", title: "What a company is paying an analyst to do", estimatedMinutes: 9 },
    { id: "course-03-module-01-l2", anchor: "#l2", code: "1.2", title: "The four questions every analysis answers", estimatedMinutes: 9 },
    { id: "course-03-module-01-l3", anchor: "#l3", code: "1.3", title: "The request behind the request", estimatedMinutes: 9 },
    { id: "course-03-module-01-l4", anchor: "#l4", code: "1.4", title: "Scoping: what you will and won't answer, in writing", estimatedMinutes: 8 },
    { id: "course-03-module-01-drill", anchor: "#drill", code: "Milestone", title: "Project: Module 01 Milestone", estimatedMinutes: 45 },
  ],
  subGroups: [
    {
      id: "m1-core-lessons",
      title: "Foundations & Question Framing",
      defaultOpen: true,
      lessons: [
        { id: "course-03-module-01-l1", anchor: "#l1", code: "1.1", title: "What a company is paying an analyst to do", estimatedMinutes: 9 },
        { id: "course-03-module-01-l2", anchor: "#l2", code: "1.2", title: "The four questions every analysis answers", estimatedMinutes: 9 },
        { id: "course-03-module-01-l3", anchor: "#l3", code: "1.3", title: "The request behind the request", estimatedMinutes: 9 },
        { id: "course-03-module-01-l4", anchor: "#l4", code: "1.4", title: "Scoping: what you will and won't answer, in writing", estimatedMinutes: 8 },
      ],
    },
    {
      id: "m1-test-and-milestone",
      title: "Module 01 Test and Milestone",
      defaultOpen: true,
      lessons: [
        { id: "course-03-module-01-drill", anchor: "#drill", code: "Milestone", title: "Project: Module 01 Milestone", estimatedMinutes: 45 },
      ],
    },
  ],
};

const LESSONS = [
  {
    id: "course-03-module-01-l1",
    anchor: "#l1",
    moduleId: "course-03-module-01",
    order: 1,
    code: "Lesson 1.1",
    title: "What a company is paying an analyst to do",
    estimatedMinutes: 9,
    xpValue: 100,
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · LESSON 1.1",
      title: "What a company is paying an analyst to do",
      subtitle: "Four lessons, about 35 minutes. Turn a vague manager request into a scoped question with a metric, a time window, and a decision attached.",
      variant: "dark-geometric",
    },
    hookIntro: [
      "Meet **Chidi Umeh**, Head of Operations at **Sahara Mart** — a nine-branch grocery chain across Lagos, Ibadan, and Abuja that grew from two branches to nine in four years.",
      "Chidi has hired you as his first dedicated analyst (three days a week to start) to make the numbers trustworthy enough that the ==Monday morning WhatsApp argument== stops happening.",
    ],
    video: {
      id: "video-l1",
      provider: "youtube",
      videoId: "ywZXpfdqg1o",
      eyebrow: "Guided Video · Industry Perspective · Alex The Analyst",
      title: "What Does a Data Analyst Actually Do?",
      channelTitle: "Alex The Analyst",
      durationLabel: "Lesson 1.1 Media",
      watchQuestionsLead: "Before you press play, keep these three watch questions in mind:",
      watchQuestions: [
        "How does the day-to-day work of a data analyst differ from simply making charts or running formulas?",
        "Why is understanding the business decision more important than showing off complex tools?",
        "Which responsibility mentioned in the video maps directly onto Chidi's Monday morning problem?",
      ],
      guidingQuestions: [
        "How does the day-to-day work of a data analyst differ from simply making charts or running formulas?",
        "Why is understanding the business decision more important than showing off complex tools?",
        "Which responsibility mentioned in the video maps directly onto Chidi's Monday morning problem?",
      ],
      watchUrl: "https://www.youtube.com/watch?v=ywZXpfdqg1o",
      embedUrl: "https://www.youtube-nocookie.com/embed/ywZXpfdqg1o?rel=0&modestbranding=1",
      fallbackUrl: "https://www.youtube.com/watch?v=ywZXpfdqg1o",
      fallbackLabel: "Watch on YouTube (low-bandwidth fallback) ↗",
      caption:
        "Video: What Does a Data Analyst Actually Do? by Alex The Analyst. Having trouble loading the embedded player?",
    },
    pullQuote: "Nobody hires an analyst to produce numbers. They hire one to end an argument, or to catch a problem before it becomes a crisis.",
    caseStudy: {
      id: "case-study-l1",
      eyebrow: "Client Brief · Sahara Mart",
      title: "Why Sahara Mart's Reporting Broke as It Grew",
      lead: "Sahara Mart's reporting never caught up with its growth from two branches to nine. Every Monday morning, nine branch managers argue in WhatsApp about whose numbers are right.",
      bullets: [
        "Each branch manager keeps their own spreadsheet, and nobody agrees on what \"this week's sales\" means — some count a sale when it rings up, others only once the till is reconciled at close.",
        "A contractor-built database from two years ago is no longer trusted by finance, and a Power BI dashboard sits unopened.",
        "A number that is technically correct but arrives too late is wasted; a chart nobody can defend under a follow-up question is a liability. The job is to get the business to a decision it can trust.",
      ],
      comparison: {
        leftLabel: "Failure Mode 1 · The order-taker",
        leftBody: "Chidi: \"Can you tell me why Ibadan's numbers dropped last week?\" — Three days later, you attach a 40-tab workbook with every metric for every branch, no summary, and no answer.",
        leftNote: "Technically responsive, but Chidi now has to do the analysis himself — the exact work he hired you to remove from his week.",
        rightLabel: "Failure Mode 2 · The over-confident guesser",
        rightBody: "Same afternoon: \"Ibadan's down because of the new competitor store.\" No query shown, no number attached, delivered as fact.",
        rightNote: "Chidi cannot use a claim he can't check. The first time a guess is wrong, trust disappears.",
        rightTone: "warning",
      },
      takeaway: "The version that works sits between both: \"Ibadan branch revenue fell 14% week-on-week. Two-thirds of that is explained by three fewer trading days after a generator fault closed the store Tuesday–Wednesday. The remaining third looks like lower basket size on open days — I want a day to confirm that before I say why.\"",
    },
    pillars: {
      id: "pillars-l1",
      sectionTitle: "How an Analyst Earns Trust",
      intro: "Notice what that balanced response does: it delivers a checkable number, separates proof from hypothesis, and states what extra time buys.",
      items: [
        {
          id: "pillar-l1-number",
          heading: "Lead With the Number",
          body: "Open with the exact figure and comparison window (e.g., 14% week-on-week drop) so everyone is looking at the same reality.",
          question: "Can Chidi repeat your opening sentence in a meeting without checking a footnote?",
        },
        {
          id: "pillar-l1-checkable",
          heading: "Explain What's Checkable",
          body: "Separate verified drivers (three fewer trading days from a Tuesday–Wednesday generator fault) from theories you haven't tested yet.",
          question: "Which part of your answer can a sceptic verify in five minutes?",
        },
        {
          id: "pillar-l1-gap",
          heading: "Name the Open Gap",
          body: "Be honest about the remaining third (lower basket size) and state exactly what one more day of work will confirm.",
          question: "What decision becomes safer once that final gap is closed?",
        },
      ],
    },
    asideNote: {
      eyebrow: "If you're worried you don't know enough tools yet",
      body: "You will learn Excel, SQL, Power BI and Python across this course, in that order, because that is the order Sahara Mart's problems actually arrive in. But the balanced answer above required none of them — it required deciding what question was actually being asked and answering the honest version of it. That judgement is what this module trains, before a single formula.",
    },
    outcomes: {
      id: "outcomes-l1",
      sectionTitle: "Keep This · Lesson 1.1 Takeaways",
      lead: "By the end of Lesson 1.1, hold onto these three operating rules:",
      items: [
        "You are hired to **end an argument** or **catch a problem in time to matter**, not to \"run numbers.\"",
        "A **correct answer that arrives too late**, or that nobody can act on, has failed at the job even though it is correct.",
        "Give the **number**, explain what you can **check**, be honest about what you **can't yet**, and say what would **close the gap**.",
      ],
    },
    reflectionPrompts: [
      "Think of a time someone showed you a number or chart and your first reaction was **\"so what do I do with this?\"**",
      "Which of the two failure modes — **order-taker** or **over-confident guesser** — are you personally more tempted by under deadline pressure?",
    ],
    actionPrompt: {
      eyebrow: "Do this now — 5 minutes",
      body: "Write one sentence describing what was missing from that chart or number — not the number itself, but the thing that would have turned it into a decision. You'll use this instinct throughout the course.",
    },
    nextLesson: { id: "course-03-module-01-l2", anchor: "#l2", title: "The four questions every analysis answers" },
  },
  {
    id: "course-03-module-01-l2",
    anchor: "#l2",
    moduleId: "course-03-module-01",
    order: 2,
    code: "Lesson 1.2",
    title: "The four questions every analysis answers",
    estimatedMinutes: 9,
    xpValue: 100,
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · LESSON 1.2",
      badge: "Milestone",
      title: "The four questions every analysis answers",
      subtitle: "Almost every request you will ever get, however it is worded, is really one of four questions. Sort the request before you touch a tool.",
      variant: "dark-geometric",
    },
    projectMeta: {
      weight: "Weight: 1 · Module 01 Diagnostic Checkpoint",
      windowLabel: "Project window: Cohort 03 open (Dec 14, 2026 – Dec 28, 2026) · Self-paced checks active",
      windowStatus: "open",
      qaReviewTimestamp: "Manual QA review updated: Dec 18, 2026 at 14:30 UTC",
    },
    nutshell: {
      title: "In a nutshell…",
      metrics: [
        { label: "Manual QA review", value: "Reviewed · 92.0%" },
        { label: "Auto QA checks", value: "dynamic" },
        { label: "Altogether", value: "dynamic" },
      ],
      overallComment: {
        state: "pass",
        author: "Dee · Lead Reviewer",
        passBody:
          "Strong classification instinct: you separated baseline metrics (what happened) from causal hypotheses (why) before proposing a forecast. Ready to move into stakeholder intake.",
        warningBody:
          "Partial coverage on mandatory checks: make sure every 'why' claim is anchored to a verified baseline metric and comparison window before moving to Lesson 1.3.",
        failedBody:
          "Required checks incomplete: complete the mandatory classification and sequencing checks below so your analysis does not jump straight to guessing causes.",
      },
    },
    tasks: [
      {
        id: "l2-task-0",
        index: 0,
        title: "Classify incoming Sahara Mart requests into the four question types",
        badge: "mandatory",
        description:
          "Before opening Excel or SQL, tag each business request as What happened, Why, What next, or What if so your deliverable matches the decision.",
        checks: [
          {
            id: "l2-t0-c1",
            label: "Distinguish a descriptive baseline ('what happened') from a causal question ('why').",
            defaultPassed: true,
          },
          {
            id: "l2-t0-c2",
            label: "Identify when a stakeholder asks a 'why' question using 'what happened' wording.",
            defaultPassed: true,
          },
        ],
      },
      {
        id: "l2-task-1",
        index: 1,
        title: "Sequence baseline verification ahead of root-cause investigation",
        badge: "mandatory",
        description:
          "Use the Yaba branch worked pass to verify revenue versus footfall first, ruling out low traffic before investigating basket size or product mix.",
        checks: [
          {
            id: "l2-t1-c1",
            label: "Confirm revenue (-9% MoM) and footfall (-2% MoM) before hypothesizing causes.",
            defaultPassed: true,
          },
          {
            id: "l2-t1-c2",
            label: "Hold off on forecasting ('what next') until the primary cause is confirmed.",
            defaultPassed: false,
          },
        ],
      },
    ],
    hookIntro: [
      "Learning to sort a vague request into one of ==four question types== is most of the battle, because each one calls for a completely different kind of answer.",
      "People ask **\"why\"** questions in **\"what happened\"** language constantly. When Chidi asks *\"how's Abuja doing\"*, use one follow-up to confirm whether he wants a number (**what happened**) or already suspects a problem and wants the cause (**why**).",
    ],
    video: {
      id: "video-l2",
      eyebrow: "Guided Video · Watch & Note",
      title: "Designing Resilient Analytical Thinking · The Data Diaries With Dee",
      durationLabel: "Lesson 1.2 Media",
      watchQuestionsLead: "Before you press play, keep these three watch questions in mind:",
      watchQuestions: [
        "Where does the speaker separate observing what happened (baseline reality) from diagnosing why it broke?",
        "What signal tells you a team is jumping to a forecast or fix before verifying the underlying metric?",
        "How would you translate one resilience principle from this session into Chidi's Yaba branch check?",
      ],
      embedUrl: "https://www.youtube-nocookie.com/embed/XnAmpBkjkg8?rel=0",
      fallbackUrl: "https://www.youtube.com/watch?v=XnAmpBkjkg8",
      fallbackLabel: "Watch on YouTube (low-bandwidth fallback) ↗",
      caption:
        "Video: Designing Resilient Systems — March Webinar Edition by The Data Diaries With Dee. Having trouble loading the embedded player?",
    },
    caseStudy: {
      id: "case-study-l2",
      eyebrow: "Field Taxonomy · Sahara Mart Examples",
      title: "The Four Questions, With a Sahara Mart Example of Each",
      lead: "Match every incoming business request to its exact question type so you deliver the right format on the first pass.",
      matrix: [
        {
          term: "1. What happened?",
          example: "\"How did we do last month?\"",
          guidance: "A description of the past. Answer with a number and a comparison point; do not explain unless asked.",
        },
        {
          term: "2. Why?",
          example: "\"Why did Ibadan drop?\"",
          guidance: "A cause behind a past number. Answer by ruling things out, not by guessing the first plausible story.",
        },
        {
          term: "3. What next?",
          example: "\"Are we going to hit the Q4 target?\"",
          guidance: "A forecast. Answer with a range and the assumption behind it, never a single confident number.",
        },
        {
          term: "4. What if?",
          example: "\"What happens if we drop the loyalty discount?\"",
          guidance: "A simulation of a decision not yet made. Answer by showing the trade-off, not by recommending.",
        },
      ],
      takeaway: "Answering \"why\" when a stakeholder only wanted \"what happened\" — or forecasting before confirming the cause — wastes days and erodes credibility.",
    },
    pillars: {
      id: "pillars-l2",
      sectionTitle: "Worked Pass: A Real Sahara Mart Request",
      intro: "Branch managers posted this in WhatsApp last month: \"Something is wrong with the Yaba branch, sales just aren't moving like before.\" Sorted properly, it decomposes into three steps in strict order:",
      items: [
        {
          id: "pillar-l2-what",
          heading: "1. What Happened, Precisely?",
          body: "\"Sales aren't moving\" needs a number: revenue is down 9% month-on-month, while footfall is down only 2% — so it is not that fewer people are coming in.",
          question: "Have we verified the exact number and comparison window before hypothesizing?",
        },
        {
          id: "pillar-l2-why",
          heading: "2. Why Did It Happen?",
          body: "Given footfall barely moved but revenue fell more, the honest next question is about basket size or product mix — a completely different investigation than foot traffic.",
          question: "What plausible theory can a five-minute data check rule out immediately?",
        },
        {
          id: "pillar-l2-next",
          heading: "3. What Happens Next?",
          body: "Only after the cause is reasonably nailed down does \"will this keep happening into next month\" become answerable — otherwise forecasting is just guessing with extra steps.",
          question: "Is our forecast anchored on a confirmed cause or an unverified story?",
        },
      ],
    },
    asideNote: {
      eyebrow: "The trap this catches",
      body: "The branch manager's framing — \"sales aren't moving\" — silently assumed the why (something is broken) before establishing the what happened. A weaker analyst chases \"what's wrong with Yaba\" and burns two days on a theory that a five-minute footfall-versus-revenue check would have ruled out immediately.",
    },
    outcomes: {
      id: "outcomes-l2",
      sectionTitle: "Keep This · Lesson 1.2 Takeaways",
      lead: "By the end of Lesson 1.2, you can consistently classify and sequence any request:",
      items: [
        "Every request is a **what-happened**, a **why**, a **what-next**, or a **what-if** — sort it before you touch a tool.",
        "Never skip straight to **\"why\"** without first confirming **\"what happened\"** with an actual number.",
        "A **forecast (what next)** is only as good as the **cause (why)** it's built on — don't forecast an unconfirmed story.",
      ],
      closingNote: "Next up: turning a busy manager's rough wording into a clean, analysis-ready question in five minutes.",
    },
    reflectionPrompts: [
      "Think of the last request you received at work or school — was it really **what happened**, **why**, **what next**, or **what if**?",
      "Where are you most likely to jump straight into **\"why\"** before checking the baseline number?",
    ],
    references: {
      id: "references-l2",
      title: "References",
      defaultOpen: false,
      items: [
        {
          id: "ref-l2-dee-yt",
          title: "Designing Resilient Systems — March Webinar Edition",
          source: "The Data Diaries With Dee · YouTube",
          url: "https://www.youtube.com/watch?v=XnAmpBkjkg8",
          note: "Companion session on building dependable systems and separating baseline observation from root-cause diagnosis.",
        },
        {
          id: "ref-l2-ibm",
          title: "What Are the 4 Types of Data Analytics? (Descriptive, Diagnostic, Predictive, Prescriptive)",
          source: "IBM Think · Analytics Foundations",
          url: "https://www.ibm.com/think/topics/data-analytics",
          note: "Industry taxonomy mapping directly to Lesson 1.2's four questions: What happened, Why, What next, and What if.",
        },
        {
          id: "ref-l2-hbr",
          title: "To Make Better Decisions, Ask Better Questions First",
          source: "Harvard Business Review",
          url: "https://hbr.org/2018/05/the-surprising-power-of-questions",
          note: "Why clarifying stakeholder intent before running an analysis prevents wasted work and builds executive trust.",
        },
      ],
    },
    prevLesson: { id: "course-03-module-01-l1", anchor: "#l1", title: "What a company is paying an analyst to do" },
    nextLesson: { id: "course-03-module-01-l3", anchor: "#l3", title: "The request behind the request" },
  },
  {
    id: "course-03-module-01-l3",
    anchor: "#l3",
    moduleId: "course-03-module-01",
    order: 3,
    code: "Lesson 1.3",
    title: "The request behind the request",
    estimatedMinutes: 9,
    xpValue: 100,
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · LESSON 1.3",
      title: "The request behind the request",
      subtitle: "Run a crisp five-minute intake conversation that turns a busy manager's worry into a precise, answerable question.",
      variant: "teal-accent",
    },
    hookIntro: [
      "Chidi will rarely give you a clean, analysis-ready question. He is not being difficult — he is busy, translating a ==business worry== into words on the fly.",
      "Your job in the ==first five minutes== of any request is to surface the hidden decisions buried inside his words before you write a single query.",
    ],
    pullQuote: "The words in a request are rarely precise. Your job is to make them precise before you start, not while you're halfway through the query.",
    caseStudy: {
      id: "case-study-l3",
      eyebrow: "The Intake, Worked",
      title: "Turning One Vague Message Into Three High-Leverage Questions",
      lead: "Watch how three short questions back prevent two hours of wasted work on the wrong definition.",
      comparison: {
        leftLabel: "Chidi's message",
        leftBody: "\"Can you look into why our margins feel tight this quarter? Finance is asking questions.\"",
        rightLabel: "Your three questions back",
        rightBody: "\"Happy to look into it. Three quick things first: (1) Margin on revenue, or margin per branch, or a specific category? (2) 'This quarter' vs. last quarter, or vs. this quarter last year? (3) Is Finance asking about a number they've already seen, or is this open-ended?\"",
        rightTone: "positive",
      },
      takeaway: "When there's no time to ask (e.g., Chidi enters a supplier meeting in 20 minutes), state your interpretation out loud: \"Reading this as overall gross margin, this quarter vs. same quarter last year, since that's what usually comes up with Finance — will send in 20 minutes, flag if you meant something else.\"",
    },
    pillars: {
      id: "pillars-l3",
      sectionTitle: "Why Each Intake Question Changes the Work",
      intro: "Those three questions are not stalling — each one fundamentally changes what you go and build.",
      items: [
        {
          id: "pillar-l3-granularity",
          heading: "1. Metric Granularity",
          body: "Margin-on-revenue overall is a one-line answer; margin per category, per branch, is a multi-hour project.",
          question: "Which exact cut of the metric matches the decision on the table?",
        },
        {
          id: "pillar-l3-comparison",
          heading: "2. Comparison Window",
          body: "Quarter-on-quarter versus year-on-year changes which comparison is even meaningful for a grocery business with obvious seasonality.",
          question: "Does seasonality make last quarter a misleading baseline?",
        },
        {
          id: "pillar-l3-origin",
          heading: "3. Whose Number Is It?",
          body: "\"Finance already has a number\" versus \"open-ended\" tells you whether you are validating someone else's figure or building one from scratch.",
          question: "Are we reconciling an existing number or exploring from zero?",
        },
      ],
    },
    asideNote: {
      eyebrow: "Why this is worth the ten extra minutes",
      body: "The alternative — building the wrong analysis and finding out after two hours of work — costs far more than ten minutes of intake. Every hour you save Sahara Mart by asking a sharp clarifying question up front is an hour Chidi notices, even if he never says so directly.",
    },
    outcomes: {
      id: "outcomes-l3",
      sectionTitle: "Keep This · Lesson 1.3 Takeaways",
      lead: "By the end of Lesson 1.3, make these three intake habits automatic:",
      items: [
        "Every vague request has **hidden decisions** buried in it — which metric, which comparison, whose number. Surface them before you build.",
        "When there's no time to ask, **state your interpretation out loud** and let it be corrected, rather than silently guessing.",
        "**Three sharp questions up front** are cheaper than two hours on the wrong analysis.",
      ],
    },
    reflectionPrompts: [
      "What hidden decisions are usually buried in requests from your own team or clients?",
      "How would you compress your intake into a **single explicit sentence** if a meeting starts in 20 minutes?",
    ],
    actionPrompt: {
      eyebrow: "Do this now — 5 minutes",
      body: "Take the vague request \"sales feel slow\" and write the three clarifying questions you'd send back before starting any analysis. Keep them — you'll compare them against the drill at the end of this module.",
    },
    prevLesson: { id: "course-03-module-01-l2", anchor: "#l2", title: "The four questions every analysis answers" },
    nextLesson: { id: "course-03-module-01-l4", anchor: "#l4", title: "Scoping: what you will and won't answer, in writing" },
  },
  {
    id: "course-03-module-01-l4",
    anchor: "#l4",
    moduleId: "course-03-module-01",
    order: 4,
    code: "Lesson 1.4",
    title: "Scoping: what you will and won't answer, agreed in writing",
    estimatedMinutes: 8,
    xpValue: 100,
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · LESSON 1.4",
      title: "Scoping: what you will and won't answer, agreed in writing",
      subtitle: "Intake gets you a precise question. Scoping gets you agreement on where the work stops — before \"just one more thing\" doubles your afternoon.",
      variant: "dark-geometric",
    },
    hookIntro: [
      "Skipping scoping is the single most common reason analyst work overruns, because **\"just quickly check one more thing\"** is nearly always said with total sincerity and never actually takes five minutes.",
      "Before opening a spreadsheet, send one short ==scope line== confirming what is included, what is explicitly excluded, and when it will land.",
    ],
    caseStudy: {
      id: "case-study-l4",
      eyebrow: "What a Scope Line Looks Like",
      title: "Without a Scope Line, Versus With One",
      lead: "After the margin intake, send one short message: \"Scope: overall gross margin, this quarter vs. same quarter last year, all nine branches combined. Not covering per-branch or per-category breakdown — flag if you need that too and I'll size it separately. Back to you by end of day.\"",
      comparison: {
        leftLabel: "No scope agreed",
        leftBody: "You deliver overall margin. Chidi replies: \"Great, can you also break it down by branch? And by category, actually that's what Finance really wants.\" Now on hour four of what felt like a twenty-minute favor.",
        rightLabel: "Scope agreed up front",
        rightBody: "You deliver overall margin exactly as scoped. Chidi replies: \"This is useful — can you also do it by branch?\" You reply: \"Sure, that's about half a day given the per-branch cost allocation — want it today or is tomorrow fine?\"",
        rightTone: "positive",
      },
      takeaway: "The work is identical in both scenarios. The difference is that with a scope line, the extra time is visible, agreed, and nobody feels overworked or surprised.",
    },
    pillars: {
      id: "pillars-l4",
      sectionTitle: "The Three Parts of a Clean Scope Line",
      intro: "One short message before you start does three jobs simultaneously.",
      items: [
        {
          id: "pillar-l4-included",
          heading: "1. What's Included",
          body: "Name the exact metric, comparison window, and coverage (overall gross margin, this quarter vs. same quarter last year, all nine branches combined).",
          question: "Does the recipient know the exact deliverable they will receive?",
        },
        {
          id: "pillar-l4-excluded",
          heading: "2. What's Explicitly Out",
          body: "State what is not covered (per-branch or per-category breakdown) so nobody assumes it is coming for free inside the same ask.",
          question: "What follow-up ask is most likely to creep in if you don't name it now?",
        },
        {
          id: "pillar-l4-time",
          heading: "3. Delivery Time",
          body: "Give a clear landing time (by end of day) so any additional ask becomes a visible second request with its own time estimate.",
          question: "Is the deadline realistic without sacrificing accuracy?",
        },
      ],
    },
    asideNote: {
      eyebrow: "This isn't about protecting your time from Chidi",
      body: "It reads that way at first, but it's really about protecting the relationship. An analyst who quietly absorbs scope creep for a few months either burns out or starts resenting requests that were never unreasonable individually. Naming the boundary early keeps every future \"yes\" an honest one.",
    },
    outcomes: {
      id: "outcomes-l4",
      sectionTitle: "Keep This · Lesson 1.4 Takeaways",
      lead: "By the end of Lesson 1.4, lock in these scoping principles:",
      items: [
        "A **scope line** names what's included, what's explicitly not, and when it'll land — three short pieces of information, one short message.",
        "New asks that arrive mid-analysis are **not failures of scoping** — they're exactly what scoping is designed to surface, so size them separately rather than absorbing them.",
        "Clear boundaries **protect the relationship** as much as your calendar.",
      ],
    },
    reflectionPrompts: [
      "What is a recent task where **\"just one more quick check\"** quietly doubled your effort?",
      "Draft a **one-sentence scope line** for your current highest-priority task using included / excluded / delivery time.",
    ],
    prevLesson: { id: "course-03-module-01-l3", anchor: "#l3", title: "The request behind the request" },
    nextLesson: { id: "course-03-module-01-drill", anchor: "#drill", title: "Drill: Five vague requests, five scoped questions" },
  },
  {
    id: "course-03-module-01-drill",
    anchor: "#drill",
    moduleId: "course-03-module-01",
    order: 5,
    code: "Module 1 Drill",
    title: "Five vague requests, five scoped questions",
    estimatedMinutes: 45,
    xpValue: 150,
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · APPLIED MILESTONE",
      badge: "Milestone",
      title: "Five vague requests, five scoped questions",
      subtitle: "Five real, lightly anonymised messages from Chidi's analyst request channel. Sort, scope, and confirm every one before Module 2.",
      variant: "teal-accent",
    },
    projectMeta: {
      weight: "Weight: 2 · Module 01 Graded Milestone",
      windowLabel: "Project over — Cohort 02 window closed (Nov 10, 2026 – Nov 24, 2026) · Practice review available",
      windowStatus: "closed",
      qaReviewTimestamp: "Manual QA review requested on Dec 19, 2026 at 09:15 UTC",
    },
    nutshell: {
      title: "In a nutshell…",
      metrics: [
        { label: "Manual QA review", value: "Pending rubric sign-off" },
        { label: "Auto QA checks", value: "dynamic" },
        { label: "Altogether", value: "dynamic" },
      ],
      overallComment: {
        state: "warning",
        author: "Auto QA · Milestone Checker",
        passBody:
          "All mandatory milestone checks passed. Your five requests include explicit question types, scoped metrics, comparison windows, and scope confirmation lines.",
        warningBody:
          "Good progress on the milestone brief. Finish checking off your five scoped questions and scope confirmation lines to reach 100.0% readiness before unlocking Module 02.",
        failedBody:
          "Milestone checks are not yet completed. Review Chidi's five requests below and confirm your question type, scoped metric, and confirmation line for each.",
      },
    },
    tasks: [
      {
        id: "drill-task-0",
        index: 0,
        title: "Sort all five Sahara Mart requests by question type",
        badge: "mandatory",
        description:
          "Map Requests 1–5 to What happened, Why, What next, or What if and note when a baseline check must happen first.",
        checks: [
          {
            id: "drill-t0-c1",
            label: "Tag Lekki stockout (Req 1) and Abuja discounting (Req 5) with baseline-first checks.",
            defaultPassed: false,
          },
          {
            id: "drill-t0-c2",
            label: "Identify Ikorodu tenth branch (Req 3) as a What-if simulation with trade-offs.",
            defaultPassed: false,
          },
        ],
      },
      {
        id: "drill-task-1",
        index: 1,
        title: "Write five scoped questions with explicit metrics and baselines",
        badge: "mandatory",
        description:
          "Eliminate ambiguity (such as units vs. revenue in Request 4) so any two analysts would run the exact same query.",
        checks: [
          {
            id: "drill-t1-c1",
            label: "Specify exact metric, branch coverage, and comparison window for all five requests.",
            defaultPassed: false,
          },
          {
            id: "drill-t1-c2",
            label: "Attach a clear one-line scope confirmation naming what is in, out, and when it lands.",
            defaultPassed: false,
          },
        ],
      },
    ],
    hookIntro: [
      "For each of the five requests below, write: **(1)** which of the four question types it really is, **(2)** the precise, scoped question you'd go and answer, and **(3)** one line you'd send back to Chidi confirming that scope before you start.",
    ],
    caseStudy: {
      id: "case-study-drill",
      eyebrow: "Drill Brief",
      title: "How to Complete the Module 1 Drill",
      lead: "Don't rush to guess a single \"perfect\" answer — several reasonable versions exist for each message. Practice spotting what's missing before you ever open a spreadsheet.",
      bullets: [
        "Classify each message as What happened, Why, What next, or What if.",
        "Name the missing metric, time window, comparison baseline, or decision.",
        "Draft a crisp one-line scope confirmation with what's in, what's out, and when it lands.",
      ],
      takeaway: "This habit — catching missing metrics, baselines, and decisions on first read — is the foundation the entire course is built on.",
    },
    drillRequests: [
      {
        id: "req-1",
        label: "Request 1",
        timestamp: "Sent 8:41am, Monday",
        quote: "\"The Lekki branch keeps running out of stock on the popular items and I don't know why. Can you look into it?\"",
        hint: "No metric, no time window named",
      },
      {
        id: "req-2",
        label: "Request 2",
        timestamp: "Sent 2:15pm, Wednesday",
        quote: "\"Board meeting is Thursday. Need something on how we're tracking against this year's targets.\"",
        hint: "Deadline given, metric and comparison unclear",
      },
      {
        id: "req-3",
        label: "Request 3",
        timestamp: "Sent 11:02am, Friday",
        quote: "\"If we opened a tenth branch in Ikorodu, would it actually make money, or would it just cannibalise Lekki and Yaba?\"",
        hint: "A decision not yet made",
      },
      {
        id: "req-4",
        label: "Request 4",
        timestamp: "Sent 9:20am, Tuesday",
        quote: "\"Quick one — what were our top 5 selling items last week across all branches?\"",
        hint: "Sounds simple, but \"top selling\" by units or by revenue is not stated",
      },
      {
        id: "req-5",
        label: "Request 5",
        timestamp: "Sent 4:50pm, Thursday",
        quote: "\"Finance thinks we're over-discounting at Abuja. Can you check if that's actually true and if it's costing us money?\"",
        hint: "A suspicion someone else already holds",
      },
    ],
    pillars: {
      id: "pillars-drill",
      sectionTitle: "Three Checks for Every Drill Answer",
      items: [
        {
          id: "pillar-drill-type",
          heading: "1. Question Type",
          body: "Confirm whether Chidi is asking What happened, Why, What next, or What if — and whether a baseline check must come first.",
          question: "Did I separate the baseline fact from the causal investigation?",
        },
        {
          id: "pillar-drill-scoped",
          heading: "2. Scoped Question",
          body: "Specify the exact metric (units vs. revenue, stockout rate, net margin), branch coverage, and comparison window.",
          question: "Could two different analysts read my scoped question and run the same query?",
        },
        {
          id: "pillar-drill-confirm",
          heading: "3. Confirmation Line",
          body: "Write one short reply naming what's included, what's excluded, and when Chidi will receive it.",
          question: "Does my reply prevent silent scope creep before work begins?",
        },
      ],
    },
    asideNote: {
      eyebrow: "What this drill is testing",
      body: "Not whether you can guess the \"correct\" scoped question — several reasonable versions exist for each request. It's testing whether you can consistently spot the missing metric, missing comparison point, or missing decision in a request that sounds complete on first read. That habit is the foundation this entire course is built on top of.",
    },
    outcomes: {
      id: "outcomes-drill",
      sectionTitle: "Before Module 2 · Readiness Checklist",
      lead: "Confirm you have produced all three artifacts across all five requests:",
      items: [
        "**Five sorted requests** mapped to the four analysis question types.",
        "**Five scoped questions** with explicit metrics, comparison windows, and decisions attached.",
        "**Five one-line scope confirmations** ready to send to Chidi before opening a spreadsheet.",
      ],
      closingNote: "Module 2 opens Sahara Mart's actual sales spreadsheets — the ones branch managers keep sending Chidi that break every time someone inserts a column.",
    },
    reflectionPrompts: [
      "Which of the five requests felt **deceptively simple** on first read (like Request 4)?",
      "Where did you spot a **hidden assumption** or a **missing comparison baseline**?",
    ],
    actionPrompt: {
      eyebrow: "Before module 2",
      body: "Use the notes box below (or the Submit drill answer bar if signed in) to draft your five sorted requests, five scoped questions, and five one-line confirmations.",
    },
    prevLesson: { id: "course-03-module-01-l4", anchor: "#l4", title: "Scoping: what you will and won't answer, in writing" },
    nextLesson: { id: "course-03-module-02", anchor: "#l1", title: "Module 02: Excel That Holds Up Under Pressure", href: "/course-03-module-02" },
  },
];

/* ---------- Shared Course-Wide Persistence Adapter ---------- */

function formatRichText(str) {
  return escapeHtml(str)
    .replace(/==([^=]+)==/g, "<mark>$1</mark>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function findLessonByAnchor(anchor) {
  return LESSONS.find((l) => l.anchor === anchor) || null;
}

function initCourseApp() {
  const root = document.getElementById("savanna-lms-root");
  if (!root) return;
  applyCourseTheme("course-03");

  let store = loadCourseStore();
  const savedDone = Array.isArray(store.completedLessonsByModule[MODULE_ID])
    ? store.completedLessonsByModule[MODULE_ID]
    : null;
  const hashLesson = findLessonByAnchor(window.location.hash);
  const initialLesson =
    hashLesson ||
    findLessonByAnchor(store.lastVisitedByModule[MODULE_ID]) ||
    LESSONS[0];

  const initialCompleted = savedDone
    ? savedDone
    : LESSONS.filter((l) => l.order < initialLesson.order).map((l) => l.id);

  const initialSubGroups = {};
  (CURRENT_MODULE.subGroups || []).forEach((sg) => {
    initialSubGroups[sg.id] = sg.defaultOpen !== false;
  });

  const state = {
    activeLessonId: initialLesson.id,
    completedLessonIds: [...new Set(initialCompleted)],
    notesByLessonId: { ...store.notesByLessonId },
    taskChecksByLessonId: { ...(store.taskChecksByLessonId || {}) },
    openReferencesByLessonId: {},
    sidebarModuleOpen: true,
    openSubGroups: initialSubGroups,
    mobileMenuOpen: false,
    milestoneFeedback: null,
  };

  function getLessonTaskChecks(lesson) {
    if (Array.isArray(state.taskChecksByLessonId[lesson.id])) {
      return state.taskChecksByLessonId[lesson.id];
    }
    const defaults = [];
    (lesson.tasks || []).forEach((t) => {
      (t.checks || []).forEach((c) => {
        if (c.defaultPassed) defaults.push(c.id);
      });
    });
    return defaults;
  }

  function getLessonTaskScoreSummary(lesson) {
    const tasks = lesson.tasks || [];
    const passedIds = getLessonTaskChecks(lesson);
    let totalChecks = 0;
    let passedChecks = 0;
    tasks.forEach((t) => {
      (t.checks || []).forEach((c) => {
        totalChecks += 1;
        if (passedIds.includes(c.id)) passedChecks += 1;
      });
    });
    const pct = totalChecks > 0 ? (passedChecks / totalChecks) * 100 : 0;
    return { totalChecks, passedChecks, pct };
  }

  function persist() {
    const active = LESSONS.find((l) => l.id === state.activeLessonId) || LESSONS[0];
    store.completedLessonsByModule[MODULE_ID] = [...new Set(state.completedLessonIds)];
    store.lastVisitedByModule[MODULE_ID] = active.anchor;
    store.notesByLessonId = { ...store.notesByLessonId, ...state.notesByLessonId };
    store.taskChecksByLessonId = { ...(store.taskChecksByLessonId || {}), ...state.taskChecksByLessonId };
    saveCourseStore(store);
  }

  function getProgressMetrics() {
    const total = LESSONS.length;
    const done = LESSONS.filter((l) => state.completedLessonIds.includes(l.id)).length;
    const percent = Math.round((done / total) * 100);
    const course = getCourseSummary(store);
    return { percent, done, total, ...course };
  }

  function resolveStatus(lessonId) {
    if (lessonId === state.activeLessonId) return "active";
    if (state.completedLessonIds.includes(lessonId)) return "completed";
    return "upcoming";
  }

  function renderReadingPage(lesson, metrics) {
    return `
      ${renderContextHeader({
        modMeta: MOD_META,
        modPercent: metrics.percent,
        completedModulesCount: metrics.completedModulesCount,
        totalModules: metrics.totalModules,
        modCompleted: isModuleCompleted(store, MODULE_ID),
      })}
      ${renderBanner(lesson)}
      ${renderProjectMetaStack(lesson)}
      ${renderNutshellCard(lesson)}
      ${renderTasks(lesson)}
      ${renderDeadlineCallout({
        label: "Lesson Pace & Completion Rules",
        rules: [
          `**Anchor:** \`${lesson.anchor}\` · **Estimated time:** ${lesson.estimatedMinutes} minutes (**+${lesson.xpValue} pts**).`,
          "**Sequential unlock:** Finishing Module 01 unlocks **Module 02: Excel That Holds Up Under Pressure** across all Course 03 pages.",
        ],
      })}
      ${renderHookIntro(lesson)}
      ${renderVideoEmbed(lesson)}
      ${renderCaseStudy(lesson.caseStudy)}
      ${renderPillars(lesson.pillars)}
      ${renderAside(lesson.asideNote, lesson)}
      ${renderOutcomes(lesson.outcomes)}
    `;
  }

  function renderBanner(lesson) {
    return `
      <header class="lms-editorial-header">
        <div class="lms-editorial-kicker">
          <span>${escapeHtml(lesson.banner.eyebrow)}</span>
          <span class="lms-anchor-tag lms-tabular">${escapeHtml(lesson.anchor)} · ${lesson.estimatedMinutes} min</span>
        </div>
        <h1 class="lms-editorial-h1">${escapeHtml(lesson.banner.title)}</h1>
      </header>
      ${renderInstructionBanner({
        eyebrow: `${lesson.code} · Interactive Study Guide`,
        title: `${lesson.code}: ${lesson.title}`,
        subtitle: lesson.banner.subtitle,
        avatarText: lesson.code.replace("Lesson ", ""),
        actionLabel: "Jump to field example ↓",
        targetId: lesson.caseStudy.id,
      })}
    `;
  }

  function renderProjectMetaStack(lesson) {
    const meta = lesson.projectMeta;
    if (!meta) return "";
    const winStatus = meta.windowStatus === "closed" ? "closed" : "open";
    return `
      <section class="lms-meta-stack" aria-label="Project metadata and QA review status">
        <div class="lms-meta-strip" data-strip="weight">
          <span class="lms-meta-icon" aria-hidden="true">⚖</span>
          <span class="lms-meta-strip-text lms-tabular"><strong>${escapeHtml(meta.weight)}</strong></span>
        </div>
        <div class="lms-meta-strip" data-strip="window" data-status="${winStatus}">
          <span class="lms-meta-icon" aria-hidden="true">${winStatus === "closed" ? "⏱" : "📅"}</span>
          <span class="lms-meta-strip-text lms-tabular">${escapeHtml(meta.windowLabel)}</span>
        </div>
        <div class="lms-meta-strip" data-strip="qa">
          <span class="lms-meta-icon" aria-hidden="true">✓</span>
          <span class="lms-meta-strip-text lms-tabular">${escapeHtml(meta.qaReviewTimestamp)}</span>
        </div>
      </section>
    `;
  }

  function renderNutshellCard(lesson) {
    const ns = lesson.nutshell;
    if (!ns) return "";
    const summary = getLessonTaskScoreSummary(lesson);
    const pctText = `${summary.pct.toFixed(1)}%`;
    const checksText = `${summary.passedChecks}/${summary.totalChecks} checks (${pctText})`;

    let commentState = ns.overallComment?.state || "pass";
    if (summary.totalChecks > 0) {
      commentState = summary.pct >= 80 ? "pass" : summary.pct >= 40 ? "warning" : "failed";
    }
    const commentPill =
      commentState === "pass" ? "Passed" : commentState === "warning" ? "In Progress" : "Action Needed";
    const commentBody =
      commentState === "pass"
        ? ns.overallComment?.passBody || ns.overallComment?.body || ""
        : commentState === "warning"
          ? ns.overallComment?.warningBody || ns.overallComment?.body || ""
          : ns.overallComment?.failedBody || ns.overallComment?.body || "";

    const metricsHtml = (ns.metrics || [])
      .map((m) => {
        let val = m.value;
        if (val === "dynamic") {
          val = /altogether/i.test(m.label) ? pctText : checksText;
        }
        return `
          <li class="lms-nutshell-metric-row">
            <span>${escapeHtml(m.label)}</span>
            <span class="lms-nutshell-metric-val lms-tabular">${escapeHtml(val)}</span>
          </li>`;
      })
      .join("");

    return `
      <section class="lms-nutshell-card" aria-labelledby="nutshell-${escapeHtml(lesson.id)}">
        <div class="lms-nutshell-header">
          <h2 class="lms-nutshell-title" id="nutshell-${escapeHtml(lesson.id)}">${escapeHtml(ns.title || "In a nutshell…")}</h2>
          <span class="lms-task-score-pill lms-tabular" data-complete="${summary.pct === 100 ? "true" : "false"}">${pctText}</span>
        </div>
        <div class="lms-nutshell-body">
          <ul class="lms-nutshell-metrics">${metricsHtml}</ul>
          ${
            ns.overallComment
              ? `<div class="lms-overall-comment" data-state="${commentState}" role="status">
                   <div class="lms-overall-comment-head">
                     <span class="lms-overall-comment-label">Overall comment${ns.overallComment.author ? ` · ${escapeHtml(ns.overallComment.author)}` : ""}</span>
                     <span class="lms-overall-comment-pill">${commentPill}</span>
                   </div>
                   <p class="lms-overall-comment-body">${escapeHtml(commentBody)}</p>
                 </div>`
              : ""
          }
        </div>
      </section>
    `;
  }

  function renderTasks(lesson) {
    if (!lesson.tasks || !lesson.tasks.length) return "";
    const passedIds = getLessonTaskChecks(lesson);

    return `
      <section class="lms-tasks-section" aria-label="Mandatory tasks and check scores">
        <h2 class="lms-section-heading">Tasks</h2>
        ${lesson.tasks
          .map((task) => {
            const total = task.checks.length;
            const passed = task.checks.filter((c) => passedIds.includes(c.id)).length;
            const pct = total > 0 ? (passed / total) * 100 : 0;
            const pctStr = `${pct.toFixed(1)}%`;
            const badge = task.badge || "mandatory";
            return `
              <article class="lms-task-card" id="${escapeHtml(task.id)}">
                <header class="lms-task-header">
                  <div class="lms-task-title-wrap">
                    <h3 class="lms-task-title lms-tabular">${task.index}. ${escapeHtml(task.title)}</h3>
                    <span class="lms-task-badge" data-badge="${escapeHtml(badge)}">${escapeHtml(badge)}</span>
                  </div>
                  <div class="lms-task-score-meta lms-tabular">
                    <span class="lms-task-score-pill" data-complete="${pct === 100 ? "true" : "false"}">Score: ${pctStr}</span>
                    <span class="lms-task-score-pill" data-complete="${pct === 100 ? "true" : "false"}">Checks completed: ${pctStr}</span>
                  </div>
                </header>
                <div class="lms-task-body">
                  <p class="lms-task-desc">${escapeHtml(task.description)}</p>
                  <ul class="lms-task-checks">
                    ${task.checks
                      .map((chk) => {
                        const isPassed = passedIds.includes(chk.id);
                        return `
                          <li>
                            <button
                              type="button"
                              class="lms-task-check-btn"
                              data-toggle-task-check="${escapeHtml(chk.id)}"
                              data-task-lesson="${escapeHtml(lesson.id)}"
                              aria-pressed="${isPassed ? "true" : "false"}"
                            >
                              <span class="lms-task-check-box" aria-hidden="true">${isPassed ? "✓" : ""}</span>
                              <span>${escapeHtml(chk.label)}</span>
                            </button>
                          </li>`;
                      })
                      .join("")}
                  </ul>
                </div>
              </article>`;
          })
          .join("")}
      </section>
    `;
  }

  function renderHookIntro(lesson) {
    const paras = lesson.hookIntro.map((p) => `<p>${formatRichText(p)}</p>`).join("");
    const quote = lesson.pullQuote ? `<p>${escapeHtml(lesson.pullQuote)}</p>` : "";
    return `<section class="lms-hook-intro" aria-label="Lesson introduction">${layoutProse(paras + quote)}</section>`;
  }

  function renderVideoEmbed(lesson) {
    return renderVideoEmbedCard(lesson.video);
  }

  function renderReferencesAccordion(lesson) {
    const refs = lesson.references;
    if (!refs || !Array.isArray(refs.items) || !refs.items.length) return "";
    const isOpen =
      typeof state.openReferencesByLessonId[lesson.id] === "boolean"
        ? state.openReferencesByLessonId[lesson.id]
        : !!refs.defaultOpen;
    const triggerId = `${refs.id}-trigger`;
    const panelId = `${refs.id}-panel`;
    const countLabel = `${refs.items.length} ${refs.items.length === 1 ? "source" : "sources"}`;

    return `
      <section class="lms-references-drawer" id="${escapeHtml(refs.id)}" data-open="${isOpen ? "true" : "false"}">
        <button
          type="button"
          id="${escapeHtml(triggerId)}"
          class="lms-references-trigger"
          data-toggle-references="${escapeHtml(lesson.id)}"
          aria-expanded="${isOpen ? "true" : "false"}"
          aria-controls="${escapeHtml(panelId)}"
        >
          <span class="lms-references-trigger-left">
            <span class="lms-references-title">${escapeHtml(refs.title || "References")}</span>
            <span class="lms-references-count lms-tabular">${escapeHtml(countLabel)}</span>
          </span>
          <span class="lms-references-icon" aria-hidden="true">${isOpen ? "−" : "+"}</span>
        </button>
        <div
          id="${escapeHtml(panelId)}"
          class="lms-references-panel"
          role="region"
          aria-labelledby="${escapeHtml(triggerId)}"
          ${isOpen ? "" : "hidden"}
        >
          <ol class="lms-references-list">
            ${refs.items
              .map(
                (item) => `
                  <li class="lms-reference-item">
                    <div class="lms-reference-head">
                      <a
                        class="lms-reference-link"
                        href="${escapeHtml(item.url)}"
                        target="_blank"
                        rel="noopener noreferrer"
                      >${escapeHtml(item.title)} ↗</a>
                      <span class="lms-reference-source">${escapeHtml(item.source)}</span>
                    </div>
                    ${item.note ? `<p class="lms-reference-note">${escapeHtml(item.note)}</p>` : ""}
                  </li>`,
              )
              .join("")}
          </ol>
        </div>
      </section>
    `;
  }

  function renderCaseStudy(cs) {
    const bulletsHtml =
      cs.bullets && cs.bullets.length
        ? `<ul class="lms-case-bullets">${cs.bullets.map((b) => `<li>${formatRichText(b)}</li>`).join("")}</ul>`
        : "";

    const matrixHtml =
      cs.matrix && cs.matrix.length
        ? `<div class="lms-matrix-grid">${cs.matrix
            .map(
              (row) => `
                <div class="lms-matrix-row">
                  <span class="lms-matrix-term">${escapeHtml(row.term)}</span>
                  <span class="lms-matrix-example">${escapeHtml(row.example)}</span>
                  <span class="lms-matrix-guidance">${escapeHtml(row.guidance)}</span>
                </div>`,
            )
            .join("")}</div>`
        : "";

    const comparisonHtml = cs.comparison
      ? `<div class="lms-comparison-grid">
           <div class="lms-comparison-card">
             <span class="lms-comparison-label">${escapeHtml(cs.comparison.leftLabel)}</span>
             <p class="lms-comparison-body">${escapeHtml(cs.comparison.leftBody)}</p>
             ${cs.comparison.leftNote ? `<p class="lms-comparison-note">${escapeHtml(cs.comparison.leftNote)}</p>` : ""}
           </div>
           <div class="lms-comparison-card" data-tone="${cs.comparison.rightTone || "warning"}">
             <span class="lms-comparison-label">${escapeHtml(cs.comparison.rightLabel)}</span>
             <p class="lms-comparison-body">${escapeHtml(cs.comparison.rightBody)}</p>
             ${cs.comparison.rightNote ? `<p class="lms-comparison-note">${escapeHtml(cs.comparison.rightNote)}</p>` : ""}
           </div>
         </div>`
      : "";

    return `
      <section class="lms-case-study" id="${cs.id}" aria-labelledby="${cs.id}-title">
        ${cs.eyebrow ? `<span class="lms-case-eyebrow">${escapeHtml(cs.eyebrow)}</span>` : ""}
        <h2 class="lms-case-title" id="${cs.id}-title">${escapeHtml(cs.title)}</h2>
        <div class="lf-case">
          ${withNames(`<p class="lms-case-lead">${escapeHtml(cs.lead)}</p>${bulletsHtml}${matrixHtml}${comparisonHtml}`)}
        </div>
        <p class="lms-case-takeaway"><mark>Key takeaway:</mark> ${withNames(escapeHtml(cs.takeaway))}</p>
      </section>
    `;
  }

  function renderDrillRequests(lesson) {
    if (!lesson.drillRequests || !lesson.drillRequests.length) return "";
    return `
      <section aria-label="Five vague requests">
        <h2 class="lms-section-heading">Chidi's Five Requests</h2>
        <div class="lms-drill-list">
          ${lesson.drillRequests
            .map(
              (req) => `
                <article class="lms-drill-card" id="${req.id}">
                  <div class="lms-drill-head">
                    <strong>${escapeHtml(req.label)}</strong>
                    <span>${escapeHtml(req.timestamp)}</span>
                  </div>
                  <div class="lms-drill-body">
                    <p class="lms-drill-quote">${escapeHtml(req.quote)}</p>
                    <span class="lms-drill-hint">${escapeHtml(req.hint)}</span>
                  </div>
                </article>`,
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function renderPillars(pillars) {
    return `
      <section class="lms-pillars-section" id="${pillars.id}" aria-labelledby="${pillars.id}-title">
        ${pillars.sectionTitle ? `<h2 class="lms-section-heading" id="${pillars.id}-title">${escapeHtml(pillars.sectionTitle)}</h2>` : ""}
        ${pillars.intro ? `<p class="lms-section-intro">${escapeHtml(pillars.intro)}</p>` : ""}
        <div class="lms-pillars-grid">
          ${pillars.items
            .map(
              (item) => `
                <article class="lms-pillar-card">
                  <div class="lms-pillar-head">${escapeHtml(item.heading)}</div>
                  <p class="lms-pillar-body">${formatRichText(item.body)}</p>
                  <div class="lms-pillar-question-wrap">
                    <span class="lms-pillar-question-label">Question</span>
                    <p class="lms-pillar-question">${escapeHtml(item.question)}</p>
                  </div>
                </article>`,
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function renderAside(aside, lesson) {
    if (!aside) return "";
    // Highlight critical analytical phrases cleanly inside the green left-accent Reminder card
    const highlighted = aside.body
      .replace(/(what happened|footfall-versus-revenue check|ten minutes of intake|protecting the relationship|missing metric|missing comparison point|missing decision)/gi, "[[$1]]");
    return renderReminderCard(
      `Remember! ${aside.eyebrow}:`,
      highlighted,
      `Anchor: ${lesson.anchor} · Estimated ${lesson.estimatedMinutes} min · Progress auto-syncs across Course 03`,
    );
  }

  function renderMilestoneContent(lesson) {
    const brief = lesson.caseStudy;
    const steps = `
      <ol class="numlist">
        <li><strong>Classify each request</strong><ul class="list">
          <li>Label each of Chidi's 5 messages as <strong>What happened</strong>, <strong>Why</strong>, <strong>What next</strong>, or <strong>What if</strong>.</li>
          <li>Flag any request that silently jumps to <em>Why</em> before verifying <em>What happened</em>.</li>
        </ul></li>
        <li><strong>Write the scoped question and confirmation line</strong><ul class="list">
          <li>Specify the exact metric (units vs. revenue, stockout rate, net margin), branch scope, and time comparison.</li>
          <li>Draft one reply line stating what is included, what is explicitly excluded, and when it lands.</li>
        </ul></li>
      </ol>`;
    const intro = lesson.hookIntro.map((p) => `<p>${formatRichText(p)}</p>`).join("");
    const source = document.createElement("div");
    source.innerHTML = intro + steps;
    return `
      ${layoutMilestone(source)}
      ${renderBar(
        "Brief:",
        brief.title,
        `<p>${escapeHtml(brief.lead)}</p>
         <ul class="list">${brief.bullets.map((b) => `<li>${formatRichText(b)}</li>`).join("")}</ul>
         <p><strong>Key takeaway:</strong> ${escapeHtml(brief.takeaway)}</p>`,
      )}
      ${renderDrillRequests(lesson)}
      ${renderTasks(lesson)}
      ${renderBar(
        "Check:",
        lesson.pillars.sectionTitle,
        lesson.pillars.items
          .map((i) => `<p><strong>${escapeHtml(i.heading)}.</strong> ${formatRichText(i.body)} <em>${escapeHtml(i.question)}</em></p>`)
          .join(""),
      )}
      ${renderBar("Note:", lesson.asideNote.eyebrow, `<p>${escapeHtml(lesson.asideNote.body)}</p>`)}
      ${renderOutcomes(lesson.outcomes)}
    `;
  }

  function renderOutcomes(outcomes) {
    return `
      <section class="lms-outcomes" id="${outcomes.id}" aria-labelledby="${outcomes.id}-title">
        <h2 class="lms-section-heading" id="${outcomes.id}-title">${escapeHtml(outcomes.sectionTitle)}</h2>
        ${outcomes.lead ? `<p class="lms-section-intro">${escapeHtml(outcomes.lead)}</p>` : ""}
        <ol class="lms-outcomes-list">
          ${outcomes.items
            .map(
              (item, idx) => `
                <li class="lms-outcomes-item">
                  <span class="lms-outcome-badge lms-tabular" aria-hidden="true">${idx + 1}.</span>
                  <span class="lms-outcome-text">${formatRichText(item)}</span>
                </li>`,
            )
            .join("")}
        </ol>
        ${outcomes.closingNote ? `<p class="lms-section-intro">${escapeHtml(outcomes.closingNote)}</p>` : ""}
      </section>
    `;
  }

  function renderReflection(lesson) {
    const noteValue = state.notesByLessonId[lesson.id] || "";
    const actionHtml = lesson.actionPrompt
      ? `<div class="lms-action-strip">
           <span class="lms-action-strip-label">${escapeHtml(lesson.actionPrompt.eyebrow)}</span>
           ${escapeHtml(lesson.actionPrompt.body)}
         </div>`
      : "";
    return `
      <section class="lms-reflection" aria-labelledby="reflection-${lesson.id}">
        <h2 class="lms-reflection-title" id="reflection-${lesson.id}">Ask Yourself</h2>
        <ul class="lms-reflection-list">
          ${lesson.reflectionPrompts.map((p) => `<li>${formatRichText(p)}</li>`).join("")}
        </ul>
        ${actionHtml}
        <div class="lms-note-box">
          <label class="lms-note-label" for="note-${lesson.id}">
            <span>Your Lesson Notes</span>
            <span class="lms-note-saved" id="note-status-${lesson.id}">${noteValue ? "Saved locally" : "Auto-saves to browser"}</span>
          </label>
          <textarea
            id="note-${lesson.id}"
            class="lms-note-textarea"
            data-note-lesson="${lesson.id}"
            placeholder="Jot down your takeaway, clarifying questions, or scope line..."
          >${escapeHtml(noteValue)}</textarea>
        </div>
      </section>
    `;
  }

  function renderPager(lesson) {
    const isCompleted = state.completedLessonIds.includes(lesson.id);
    const modCompleted = isModuleCompleted(store, MODULE_ID);
    const isLastLesson = !lesson.nextLesson || !!lesson.nextLesson.href;
    const nextUnlocked = NEXT_MODULE ? modCompleted || isModuleUnlocked(store, NEXT_MODULE.id) : false;

    const previewHtml = !isLastLesson
      ? `<div class="lms-next-preview">
           <div class="lms-next-preview-meta">
             <span class="lms-next-preview-eyebrow">Up Next in ${escapeHtml(MOD_META.code)}</span>
             <span class="lms-next-preview-title">${escapeHtml(lesson.nextLesson.title)}</span>
           </div>
           <button type="button" class="lms-btn lms-btn-primary" data-pager-action="next">Continue →</button>
         </div>`
      : NEXT_MODULE
        ? `<div class="lms-next-preview" data-module-unlock="${nextUnlocked ? "unlocked" : "locked"}">
             <div class="lms-next-preview-meta">
               <span class="lms-next-preview-eyebrow">${nextUnlocked ? "✓ Next Module Unlocked" : "🔒 Finish Module 01 to Unlock Next"}</span>
               <span class="lms-next-preview-title">${escapeHtml(NEXT_MODULE.code)}: ${escapeHtml(NEXT_MODULE.title)}</span>
             </div>
             ${
               nextUnlocked
                 ? `<a class="lms-btn lms-btn-primary" href="${NEXT_MODULE.href}">Start ${escapeHtml(NEXT_MODULE.code)} →</a>`
                 : `<button type="button" class="lms-btn lms-btn-complete" data-pager-action="complete-module">✓ Complete Module 01 & Unlock Module 02</button>`
             }
           </div>`
        : "";

    return `
      <nav class="lms-pager" aria-label="Lesson navigation">
        ${previewHtml}
        <div class="lms-footer-ribbon" aria-hidden="true"></div>
        <div class="lms-pager-controls">
          <button type="button" class="lms-btn lms-btn-back" data-pager-action="prev" ${lesson.prevLesson ? "" : "disabled"}>« Back</button>
          <div class="lms-pager-right-actions">
            ${
              isLastLesson
                ? `<button type="button" class="lms-btn lms-btn-complete-crimson" data-pager-action="complete-module" data-completed="${modCompleted ? "true" : "false"}" aria-pressed="${modCompleted ? "true" : "false"}">
                     ${modCompleted ? "✓ Module 01 Completed" : "✓ Mark as complete"}
                   </button>`
                : `<button type="button" class="lms-btn lms-btn-complete-crimson" data-pager-action="toggle-complete" data-completed="${isCompleted ? "true" : "false"}" aria-pressed="${isCompleted ? "true" : "false"}">
                     ${isCompleted ? "✓ Completed" : "✓ Mark as complete"}
                   </button>`
            }
            ${
              !isLastLesson
                ? `<button type="button" class="lms-btn lms-btn-next" data-pager-action="next">Next »</button>`
                : NEXT_MODULE
                  ? `<button type="button" class="lms-btn lms-btn-next" data-pager-action="next-module" ${nextUnlocked ? "" : "disabled"}>
                       ${nextUnlocked ? `${escapeHtml(NEXT_MODULE.code)} »` : `🔒 ${escapeHtml(NEXT_MODULE.code)}`}
                     </button>`
                  : ""
            }
          </div>
        </div>
      </nav>
    `;
  }

  function renderLessonRow(l) {
    const status = resolveStatus(l.id);
    const isCompleted = state.completedLessonIds.includes(l.id);
    const icon = status === "completed" || isCompleted ? "✓" : "";
    const statusLabel =
      status === "active" && isCompleted
        ? "Active · Completed"
        : status === "completed"
          ? "Completed"
          : status === "active"
            ? "Active"
            : "Not started";
    return `
      <li>
        <button
          type="button"
          class="lms-lesson-item"
          data-status="${status}"
          data-completed="${isCompleted ? "true" : "false"}"
          data-select-lesson="${l.id}"
          data-select-anchor="${l.anchor}"
          ${status === "active" ? 'aria-current="page"' : ""}
        >
          <span class="lms-lesson-item-text">
            <span>${escapeHtml(l.title)}</span>
            <span class="lms-lesson-item-meta lms-tabular">${escapeHtml(l.code)} · ${l.estimatedMinutes} min</span>
          </span>
          <span class="lms-lesson-state-icon" aria-label="${statusLabel}" title="${statusLabel}">${icon}</span>
        </button>
      </li>`;
  }

  function renderSidebarModules() {
    const modCompleted = isModuleCompleted(store, MODULE_ID);
    const nextUnlocked = NEXT_MODULE ? modCompleted || isModuleUnlocked(store, NEXT_MODULE.id) : false;

    const moduleBodyHtml =
      Array.isArray(CURRENT_MODULE.subGroups) && CURRENT_MODULE.subGroups.length
        ? `<div class="lms-subgroups-wrap">
             ${CURRENT_MODULE.subGroups
               .map((sg) => {
                 const isOpen = state.openSubGroups[sg.id] !== false;
                 return `
                   <div class="lms-subgroup" data-open="${isOpen ? "true" : "false"}">
                     <button
                       type="button"
                       class="lms-subgroup-trigger"
                       data-toggle-subgroup="${escapeHtml(sg.id)}"
                       aria-expanded="${isOpen ? "true" : "false"}"
                     >
                       <span>${escapeHtml(sg.title)}</span>
                       <span class="lms-subgroup-chevron" aria-hidden="true">▾</span>
                     </button>
                     <ul class="lms-subgroup-list">${sg.lessons.map(renderLessonRow).join("")}</ul>
                   </div>`;
               })
               .join("")}
           </div>`
        : `<ul class="lms-lesson-list">${CURRENT_MODULE.lessons.map(renderLessonRow).join("")}</ul>`;

    const nextCard = NEXT_MODULE
      ? nextUnlocked
        ? `<div class="lms-next-module-card" data-unlocked="true">
             <span class="lms-next-mod-eyebrow">✓ Unlocked Next</span>
             <strong class="lms-next-mod-title">${escapeHtml(NEXT_MODULE.code)}: ${escapeHtml(NEXT_MODULE.title)}</strong>
             <a class="lms-btn lms-btn-primary lms-btn-full" href="${NEXT_MODULE.href}">Continue to ${escapeHtml(NEXT_MODULE.code)} →</a>
           </div>`
        : `<div class="lms-next-module-card" data-unlocked="false">
             <span class="lms-next-mod-eyebrow">🔒 Locked · Next Up</span>
             <strong class="lms-next-mod-title">${escapeHtml(NEXT_MODULE.code)}: ${escapeHtml(NEXT_MODULE.title)}</strong>
             <p class="lms-next-mod-copy">Complete Module 01 to unlock Module 02.</p>
             <button type="button" class="lms-btn lms-btn-complete lms-btn-full" data-pager-action="complete-module">✓ Mark Module 01 Complete</button>
           </div>`
      : "";

    return `
      <div class="lms-module-group" data-open="${state.sidebarModuleOpen ? "true" : "false"}">
        <button type="button" class="lms-module-trigger" data-toggle-module="${CURRENT_MODULE.id}" aria-expanded="${state.sidebarModuleOpen ? "true" : "false"}">
          <span class="lms-module-trigger-meta">
            <span class="lms-module-code">${escapeHtml(CURRENT_MODULE.code)}</span>
            <span class="lms-module-name">${escapeHtml(CURRENT_MODULE.title)}</span>
          </span>
          <span class="lms-module-chevron" aria-hidden="true">▾</span>
        </button>
        ${moduleBodyHtml}
      </div>
      ${nextCard}
    `;
  }

  function render() {
    const restoreOpenBars = rememberOpenBars(root);
    const lesson = LESSONS.find((l) => l.id === state.activeLessonId) || LESSONS[0];
    const metrics = getProgressMetrics();

    // Preserve all original anchors in the DOM so deep links (#l1, #l2, #l3, #l4, #drill) never 404
    const anchorSentinels = LESSONS.map(
      (l) => `<span id="${l.anchor.slice(1)}" class="lms-anchor-sentinel" aria-hidden="true"></span>`,
    ).join("");

    const isMilestone = lesson.anchor === "#drill";
    root.innerHTML = `
      <header class="lms-topbar" role="banner">
        <div class="lms-topbar-inner">
          <div class="lms-topbar-left">
            <button
              type="button"
              class="lms-mobile-toggle"
              data-mobile-toggle="true"
              aria-label="Toggle course navigation"
              aria-expanded="${state.mobileMenuOpen ? "true" : "false"}"
            >☰</button>
            <div class="lms-brand-block">
              <div class="lms-track-eyebrow">
                <a href="${TRACK.portalHref}">← Portal</a>
                <span>·</span>
                <span>${escapeHtml(TRACK.trackEyebrow)}</span>
              </div>
              <div class="lms-course-title-row">
                <span class="lms-course-title">${escapeHtml(TRACK.courseTitle)}</span>
                <span class="lms-status-pill">${escapeHtml(TRACK.badgeLabel)}</span>
              </div>
            </div>
          </div>

          <div class="lms-topbar-progress" aria-label="Module completion progress">
            <div class="lms-progress-meta lms-tabular">
              <span>${escapeHtml(MOD_META.code)}: <strong>${metrics.percent}%</strong> (${metrics.done}/${metrics.total})</span>
              <span class="lms-progress-target">Course: ${metrics.completedModulesCount}/${metrics.totalModules}</span>
            </div>
            <div class="lms-progress-track" role="progressbar" aria-valuenow="${metrics.percent}" aria-valuemin="0" aria-valuemax="100">
              <div class="lms-progress-fill" style="width:${metrics.percent}%"></div>
            </div>
          </div>

          <div class="lms-topbar-right">
            <span class="lms-xp-badge lms-tabular">
              <span class="lms-xp-dot" aria-hidden="true"></span>
              ${metrics.earnedCourseXp} pts
            </span>
            <a id="dd-nav" class="lms-auth-link" href="${window.DD && window.DD.user ? "/account" : "/login"}">
              ${window.DD && window.DD.user ? "My courses" : "Sign in"}
            </a>
            <a class="lms-avatar-pill" href="${window.DD && window.DD.user ? "/account" : "/login"}" title="Account">
              ${escapeHtml(getAvatarInitials())}
            </a>
          </div>
        </div>
      </header>

      <div class="lms-backdrop" data-open="${state.mobileMenuOpen ? "true" : "false"}" data-close-mobile="true"></div>

      <div class="lms-shell">
        <aside class="lms-sidebar" data-mobile-open="${state.mobileMenuOpen ? "true" : "false"}" aria-label="Module lessons">
          <div class="lms-sidebar-heading">
            <span>${escapeHtml(MOD_META.code)} Outline</span>
            <button type="button" class="lms-sidebar-close" data-close-mobile="true" aria-label="Close navigation">×</button>
          </div>
          ${renderSidebarModules()}
        </aside>

        <main class="lms-main">
          ${anchorSentinels}
          <article class="lms-reading-column"${isMilestone ? " data-milestone" : ""} data-active-lesson="${lesson.anchor}">
            ${
              isMilestone
                ? renderMilestonePage({
                    moduleId: MODULE_ID,
                    modMeta: MOD_META,
                    heading: `${MOD_META.code} Milestone: ${lesson.title}`,
                    taskLabel: lesson.code,
                    guideTitle: "How to complete this milestone",
                    duration: `${lesson.estimatedMinutes} minutes`,
                    weight: 150,
                    nextModule: NEXT_MODULE,
                    modCompleted: isModuleCompleted(store, MODULE_ID),
                    submission: (store.submissionsByModule && store.submissionsByModule[MODULE_ID]) || null,
                    feedback: state.milestoneFeedback,
                    checksPercent: getLessonTaskScoreSummary(lesson).pct,
                    contentHtml: renderMilestoneContent(lesson),
                  })
                : renderReadingPage(lesson, metrics)
            }
            ${renderReflection(lesson)}
            ${renderReferencesAccordion(lesson)}
            ${
              isMilestone
                ? renderModuleCheckpointCard(
                    buildModuleCheckpointData({
                      courseId: "course-03",
                      moduleId: MODULE_ID,
                      modMeta: MOD_META,
                      nextModule: NEXT_MODULE,
                      modCompleted: isModuleCompleted(store, MODULE_ID),
                      modPercent: metrics.percent,
                      portalHref: TRACK.portalHref,
                    }),
                  )
                : ""
            }
            ${renderPager(lesson)}
          </article>
        </main>
      </div>
    `;
    restoreOpenBars();
  }

  function navigateToLesson(lessonId, anchor, scrollToTop = true) {
    const target = LESSONS.find((l) => l.id === lessonId || l.anchor === anchor);
    if (!target) return;

    state.activeLessonId = target.id;
    state.sidebarModuleOpen = true;
    state.mobileMenuOpen = false;
    persist();

    if (window.location.hash !== target.anchor) {
      if (window.history && window.history.pushState) {
        window.history.pushState(null, "", target.anchor);
      } else {
        window.location.hash = target.anchor;
      }
    }

    render();
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function markLessonDone(lessonId) {
    if (!state.completedLessonIds.includes(lessonId)) {
      state.completedLessonIds.push(lessonId);
      persist();
    }
  }

  function restoreFocus(selector) {
    if (!selector) return;
    const target = root.querySelector(selector);
    if (target && typeof target.focus === "function") {
      target.focus();
    }
  }

  root.addEventListener("change", (event) => {
    const current = LESSONS.find((l) => l.id === state.activeLessonId) || LESSONS[0];
    handleMilestoneEvent({
      event,
      store,
      courseId: "course-03",
      moduleId: MODULE_ID,
      lessonId: current.id,
      modCompleted: isModuleCompleted(store, MODULE_ID),
      onFeedback: (fb) => {
        state.milestoneFeedback = fb;
      },
      onMutated: () => render(),
    });
  });

  root.addEventListener("click", (event) => {
    const currentLesson = LESSONS.find((l) => l.id === state.activeLessonId) || LESSONS[0];
    if (
      handleMilestoneEvent({
        event,
        store,
        courseId: "course-03",
        moduleId: MODULE_ID,
        lessonId: currentLesson.id,
        modCompleted: isModuleCompleted(store, MODULE_ID),
        onFeedback: (fb) => {
          state.milestoneFeedback = fb;
        },
        onMutated: () => render(),
      })
    ) {
      return;
    }

    const el = event.target.closest(
      "[data-select-lesson], [data-toggle-module], [data-toggle-subgroup], [data-toggle-task-check], [data-toggle-references], [data-mobile-toggle], [data-close-mobile], [data-pager-action]",
    );
    if (!el) return;

    if (el.hasAttribute("data-mobile-toggle")) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
      restoreFocus(state.mobileMenuOpen ? "[data-close-mobile]" : "[data-mobile-toggle]");
      return;
    }

    if (el.hasAttribute("data-close-mobile")) {
      state.mobileMenuOpen = false;
      render();
      restoreFocus("[data-mobile-toggle]");
      return;
    }

    if (el.hasAttribute("data-toggle-module")) {
      const modId = el.getAttribute("data-toggle-module");
      state.sidebarModuleOpen = !state.sidebarModuleOpen;
      render();
      restoreFocus(`[data-toggle-module="${modId}"]`);
      return;
    }

    if (el.hasAttribute("data-toggle-subgroup")) {
      const sgId = el.getAttribute("data-toggle-subgroup");
      state.openSubGroups[sgId] = state.openSubGroups[sgId] === false;
      render();
      restoreFocus(`[data-toggle-subgroup="${sgId}"]`);
      return;
    }

    if (el.hasAttribute("data-toggle-task-check")) {
      const checkId = el.getAttribute("data-toggle-task-check");
      const lessonId = el.getAttribute("data-task-lesson");
      const lesson = LESSONS.find((l) => l.id === lessonId);
      if (!lesson) return;
      const currentChecks = getLessonTaskChecks(lesson);
      const nextChecks = currentChecks.includes(checkId)
        ? currentChecks.filter((id) => id !== checkId)
        : [...currentChecks, checkId];
      state.taskChecksByLessonId[lessonId] = nextChecks;
      persist();
      render();
      restoreFocus(`[data-toggle-task-check="${checkId}"]`);
      return;
    }

    if (el.hasAttribute("data-toggle-references")) {
      const lessonId = el.getAttribute("data-toggle-references");
      const lesson = LESSONS.find((l) => l.id === lessonId);
      const currentOpen =
        typeof state.openReferencesByLessonId[lessonId] === "boolean"
          ? state.openReferencesByLessonId[lessonId]
          : !!lesson?.references?.defaultOpen;
      state.openReferencesByLessonId[lessonId] = !currentOpen;
      render();
      restoreFocus(`[data-toggle-references="${lessonId}"]`);
      return;
    }

    if (el.hasAttribute("data-select-lesson")) {
      const lessonId = el.getAttribute("data-select-lesson");
      const anchor = el.getAttribute("data-select-anchor");
      navigateToLesson(lessonId, anchor, true);
      restoreFocus(`[data-select-lesson="${lessonId}"]`);
      return;
    }

    if (el.hasAttribute("data-pager-action")) {
      const action = el.getAttribute("data-pager-action");
      const current = LESSONS.find((l) => l.id === state.activeLessonId) || LESSONS[0];

      if (action === "toggle-complete") {
        if (state.completedLessonIds.includes(current.id)) {
          state.completedLessonIds = state.completedLessonIds.filter((id) => id !== current.id);
        } else {
          state.completedLessonIds.push(current.id);
          window.DDMotion?.celebrate({ small: true, x: event.clientX || undefined, y: event.clientY || undefined });
        }
        persist();
        render();
        return;
      }

      if (action === "complete-module") {
        const allIds = LESSONS.map((l) => l.id);
        state.completedLessonIds = [...new Set([...state.completedLessonIds, ...allIds])];
        const firstTime = !isModuleCompleted(store, MODULE_ID);
        markModuleCompletedAndUnlockNext(store, MODULE_ID, allIds);
        render();
        if (firstTime) celebrateModuleComplete(getModuleMeta(MODULE_ID), NEXT_MODULE);
        return;
      }

      if (action === "next-module" && NEXT_MODULE) {
        if (isModuleCompleted(store, MODULE_ID) || isModuleUnlocked(store, NEXT_MODULE.id)) {
          window.location.href = NEXT_MODULE.href;
        }
        return;
      }

      if (action === "next" && current.nextLesson) {
        markLessonDone(current.id);
        if (current.nextLesson.href) {
          if (isModuleCompleted(store, MODULE_ID) || isModuleUnlocked(store, NEXT_MODULE?.id)) {
            window.location.href = current.nextLesson.href;
          }
        } else {
          navigateToLesson(current.nextLesson.id, current.nextLesson.anchor, true);
        }
        return;
      }

      if (action === "prev" && current.prevLesson) {
        navigateToLesson(current.prevLesson.id, current.prevLesson.anchor, true);
      }
    }
  });

  root.addEventListener("input", (event) => {
    const textarea = event.target.closest("[data-note-lesson]");
    if (!textarea) return;
    const lessonId = textarea.getAttribute("data-note-lesson");
    state.notesByLessonId[lessonId] = textarea.value;
    persist();
    const statusEl = document.getElementById(`note-status-${lessonId}`);
    if (statusEl) statusEl.textContent = "Saved locally";
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.mobileMenuOpen) {
      state.mobileMenuOpen = false;
      render();
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "ddd_lms_course_v2:course-03") {
      store = loadCourseStore();
      state.completedLessonIds = Array.isArray(store.completedLessonsByModule[MODULE_ID])
        ? [...store.completedLessonsByModule[MODULE_ID]]
        : state.completedLessonIds;
      render();
    }
  });

  window.addEventListener("hashchange", () => {
    const target = findLessonByAnchor(window.location.hash);
    if (target && target.id !== state.activeLessonId) {
      state.activeLessonId = target.id;
      state.sidebarModuleOpen = true;
      persist();
      render();
    }
  });

  // Ensure URL hash reflects active lesson on initial load without polluting history
  if (!window.location.hash && window.history && window.history.replaceState) {
    window.history.replaceState(null, "", initialLesson.anchor);
  }

  persist();
  render();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCourseApp);
} else {
  initCourseApp();
}
