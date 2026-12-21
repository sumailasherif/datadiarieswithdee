import type { CourseLesson, CourseModule, CourseTrackMeta } from "../types/course";

export const COURSE_03_TRACK: CourseTrackMeta = {
  courseId: "course-03",
  trackEyebrow: "Course 03 · Data Analytics Track",
  courseTitle: "How to Be a Top-Notch Data Analyst",
  badgeLabel: "Free Preview",
  portalHref: "/emberlern",
};

export const COURSE_03_MODULES: CourseModule[] = [
  {
    id: "course-03-module-01",
    code: "Module 01",
    title: "What the Job Actually Is",
    href: "/course-03-module-01",
    isCurrentPage: true,
    lessons: [
      {
        id: "course-03-module-01-l1",
        anchor: "#l1",
        code: "1.1",
        title: "What a company is paying an analyst to do",
        estimatedMinutes: 9,
        status: "completed",
      },
      {
        id: "course-03-module-01-l2",
        anchor: "#l2",
        code: "1.2",
        title: "The four questions every analysis answers",
        estimatedMinutes: 9,
        status: "active",
      },
      {
        id: "course-03-module-01-l3",
        anchor: "#l3",
        code: "1.3",
        title: "The request behind the request",
        estimatedMinutes: 9,
        status: "upcoming",
      },
      {
        id: "course-03-module-01-l4",
        anchor: "#l4",
        code: "1.4",
        title: "Scoping: what you will and won't answer, in writing",
        estimatedMinutes: 8,
        status: "upcoming",
      },
      {
        id: "course-03-module-01-drill",
        anchor: "#drill",
        code: "Drill",
        title: "Five vague requests, five scoped questions",
        estimatedMinutes: 45,
        status: "upcoming",
      },
    ],
  },
  {
    id: "course-03-module-02",
    code: "Module 02",
    title: "Excel That Holds Up Under Pressure",
    href: "/course-03-module-02",
    lessons: [],
  },
  {
    id: "course-03-module-03",
    code: "Module 03",
    title: "SQL for Answering Questions",
    href: "/course-03-module-03",
    lessons: [],
  },
  {
    id: "course-03-module-04",
    code: "Module 04",
    title: "Cleaning Data, and Knowing When to Trust It",
    href: "/course-03-module-04",
    isLocked: true,
    lessons: [],
  },
  {
    id: "course-03-module-05",
    code: "Module 05",
    title: "The Statistics You Actually Use",
    href: "/course-03-module-05",
    isLocked: true,
    lessons: [],
  },
  {
    id: "course-03-module-06",
    code: "Module 06",
    title: "Power BI: From Dataset to Decision Surface",
    href: "/course-03-module-06",
    isLocked: true,
    lessons: [],
  },
];

export const MODULE_01_NAV: CourseModule = COURSE_03_MODULES[0];

export const MODULE_01_LESSONS: CourseLesson[] = [
  {
    id: "course-03-module-01-l1",
    anchor: "#l1",
    moduleId: "course-03-module-01",
    order: 1,
    code: "Lesson 1.1",
    title: "What a company is paying an analyst to do",
    estimatedMinutes: 9,
    xpValue: 100,
    status: "completed",
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · LESSON 1.1",
      title: "What a company is paying an analyst to do",
      subtitle:
        "Four lessons, about 35 minutes. Turn a vague manager request into a scoped question with a metric, a time window, and a decision attached.",
      variant: "dark-geometric",
    },
    hookIntro: [
      "Meet **Chidi Umeh**, Head of Operations at **Sahara Mart** — a nine-branch grocery chain across Lagos, Ibadan, and Abuja that grew from two branches to nine in four years.",
      "Chidi has hired you as his first dedicated analyst (three days a week to start) to make the numbers trustworthy enough that the **Monday morning WhatsApp argument** stops happening.",
    ],
    pullQuote:
      "Nobody hires an analyst to produce numbers. They hire one to end an argument, or to catch a problem before it becomes a crisis.",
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
        leftBody:
          "Chidi: \"Can you tell me why Ibadan's numbers dropped last week?\" — Three days later, you attach a 40-tab workbook with every metric for every branch, no summary, and no answer.",
        leftNote:
          "Technically responsive, but Chidi now has to do the analysis himself — the exact work he hired you to remove from his week.",
        rightLabel: "Failure Mode 2 · The over-confident guesser",
        rightBody:
          "Same afternoon: \"Ibadan's down because of the new competitor store.\" No query shown, no number attached, delivered as fact.",
        rightNote:
          "Chidi cannot use a claim he can't check. The first time a guess is wrong, trust disappears.",
        rightTone: "warning",
      },
      takeaway:
        "The version that works sits between both: \"Ibadan branch revenue fell 14% week-on-week. Two-thirds of that is explained by three fewer trading days after a generator fault closed the store Tuesday–Wednesday. The remaining third looks like lower basket size on open days — I want a day to confirm that before I say why.\"",
    },
    pillars: {
      id: "pillars-l1",
      sectionTitle: "How an Analyst Earns Trust",
      intro:
        "Notice what that balanced response does: it delivers a checkable number, separates proof from hypothesis, and states what extra time buys.",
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
    nextLesson: {
      id: "course-03-module-01-l2",
      anchor: "#l2",
      title: "The four questions every analysis answers",
    },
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
    status: "active",
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · LESSON 1.2",
      title: "The four questions every analysis answers",
      subtitle:
        "Almost every request you will ever get, however it is worded, is really one of four questions. Sort the request before you touch a tool.",
      variant: "dark-geometric",
    },
    hookIntro: [
      "Learning to sort a vague request into one of **four question types** is most of the battle, because each one calls for a completely different kind of answer.",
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
          guidance:
            "A description of the past. Answer with a number and a comparison point; do not explain unless asked.",
        },
        {
          term: "2. Why?",
          example: "\"Why did Ibadan drop?\"",
          guidance:
            "A cause behind a past number. Answer by ruling things out, not by guessing the first plausible story.",
        },
        {
          term: "3. What next?",
          example: "\"Are we going to hit the Q4 target?\"",
          guidance:
            "A forecast. Answer with a range and the assumption behind it, never a single confident number.",
        },
        {
          term: "4. What if?",
          example: "\"What happens if we drop the loyalty discount?\"",
          guidance:
            "A simulation of a decision not yet made. Answer by showing the trade-off, not by recommending.",
        },
      ],
      takeaway:
        "Answering \"why\" when a stakeholder only wanted \"what happened\" — or forecasting before confirming the cause — wastes days and erodes credibility.",
    },
    pillars: {
      id: "pillars-l2",
      sectionTitle: "Worked Pass: A Real Sahara Mart Request",
      intro:
        "Branch managers posted this in WhatsApp last month: \"Something is wrong with the Yaba branch, sales just aren't moving like before.\" Sorted properly, it decomposes into three steps in strict order:",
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
      closingNote:
        "Next up: turning a busy manager's rough wording into a clean, analysis-ready question in five minutes.",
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
    prevLesson: {
      id: "course-03-module-01-l1",
      anchor: "#l1",
      title: "What a company is paying an analyst to do",
    },
    nextLesson: {
      id: "course-03-module-01-l3",
      anchor: "#l3",
      title: "The request behind the request",
    },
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
    status: "upcoming",
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · LESSON 1.3",
      title: "The request behind the request",
      subtitle:
        "Run a crisp five-minute intake conversation that turns a busy manager's worry into a precise, answerable question.",
      variant: "teal-accent",
    },
    hookIntro: [
      "Chidi will rarely give you a clean, analysis-ready question. He is not being difficult — he is busy, translating a **business worry** into words on the fly.",
      "Your job in the **first five minutes** of any request is to surface the hidden decisions buried inside his words before you write a single query.",
    ],
    pullQuote:
      "The words in a request are rarely precise. Your job is to make them precise before you start, not while you're halfway through the query.",
    caseStudy: {
      id: "case-study-l3",
      eyebrow: "The Intake, Worked",
      title: "Turning One Vague Message Into Three High-Leverage Questions",
      lead: "Watch how three short questions back prevent two hours of wasted work on the wrong definition.",
      comparison: {
        leftLabel: "Chidi's message",
        leftBody:
          "\"Can you look into why our margins feel tight this quarter? Finance is asking questions.\"",
        rightLabel: "Your three questions back",
        rightBody:
          "\"Happy to look into it. Three quick things first: (1) Margin on revenue, or margin per branch, or a specific category? (2) 'This quarter' vs. last quarter, or vs. this quarter last year? (3) Is Finance asking about a number they've already seen, or is this open-ended?\"",
        rightTone: "positive",
      },
      takeaway:
        "When there's no time to ask (e.g., Chidi enters a supplier meeting in 20 minutes), state your interpretation out loud: \"Reading this as overall gross margin, this quarter vs. same quarter last year, since that's what usually comes up with Finance — will send in 20 minutes, flag if you meant something else.\"",
    },
    pillars: {
      id: "pillars-l3",
      sectionTitle: "Why Each Intake Question Changes the Work",
      intro:
        "Those three questions are not stalling — each one fundamentally changes what you go and build.",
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
    prevLesson: {
      id: "course-03-module-01-l2",
      anchor: "#l2",
      title: "The four questions every analysis answers",
    },
    nextLesson: {
      id: "course-03-module-01-l4",
      anchor: "#l4",
      title: "Scoping: what you will and won't answer, in writing",
    },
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
    status: "upcoming",
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · LESSON 1.4",
      title: "Scoping: what you will and won't answer, agreed in writing",
      subtitle:
        "Intake gets you a precise question. Scoping gets you agreement on where the work stops — before \"just one more thing\" doubles your afternoon.",
      variant: "dark-geometric",
    },
    hookIntro: [
      "Skipping scoping is the single most common reason analyst work overruns, because **\"just quickly check one more thing\"** is nearly always said with total sincerity and never actually takes five minutes.",
      "Before opening a spreadsheet, send one short **scope line** confirming what is included, what is explicitly excluded, and when it will land.",
    ],
    caseStudy: {
      id: "case-study-l4",
      eyebrow: "What a Scope Line Looks Like",
      title: "Without a Scope Line, Versus With One",
      lead: "After the margin intake, send one short message: \"Scope: overall gross margin, this quarter vs. same quarter last year, all nine branches combined. Not covering per-branch or per-category breakdown — flag if you need that too and I'll size it separately. Back to you by end of day.\"",
      comparison: {
        leftLabel: "No scope agreed",
        leftBody:
          "You deliver overall margin. Chidi replies: \"Great, can you also break it down by branch? And by category, actually that's what Finance really wants.\" Now on hour four of what felt like a twenty-minute favor.",
        rightLabel: "Scope agreed up front",
        rightBody:
          "You deliver overall margin exactly as scoped. Chidi replies: \"This is useful — can you also do it by branch?\" You reply: \"Sure, that's about half a day given the per-branch cost allocation — want it today or is tomorrow fine?\"",
        rightTone: "positive",
      },
      takeaway:
        "The work is identical in both scenarios. The difference is that with a scope line, the extra time is visible, agreed, and nobody feels overworked or surprised.",
    },
    pillars: {
      id: "pillars-l4",
      sectionTitle: "The Three Parts of a Clean Scope Line",
      intro:
        "One short message before you start does three jobs simultaneously.",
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
    prevLesson: {
      id: "course-03-module-01-l3",
      anchor: "#l3",
      title: "The request behind the request",
    },
    nextLesson: {
      id: "course-03-module-01-drill",
      anchor: "#drill",
      title: "Drill: Five vague requests, five scoped questions",
    },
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
    status: "upcoming",
    banner: {
      eyebrow: "COURSE 03 · MODULE 01 · APPLIED DRILL",
      title: "Five vague requests, five scoped questions",
      subtitle:
        "Five real, lightly anonymised messages from Chidi's analyst request channel. Sort, scope, and confirm every one before Module 2.",
      variant: "teal-accent",
    },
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
      takeaway:
        "This habit — catching missing metrics, baselines, and decisions on first read — is the foundation the entire course is built on.",
    },
    drillRequests: [
      {
        id: "req-1",
        label: "Request 1",
        timestamp: "Sent 8:41am, Monday",
        quote:
          "\"The Lekki branch keeps running out of stock on the popular items and I don't know why. Can you look into it?\"",
        hint: "No metric, no time window named",
      },
      {
        id: "req-2",
        label: "Request 2",
        timestamp: "Sent 2:15pm, Wednesday",
        quote:
          "\"Board meeting is Thursday. Need something on how we're tracking against this year's targets.\"",
        hint: "Deadline given, metric and comparison unclear",
      },
      {
        id: "req-3",
        label: "Request 3",
        timestamp: "Sent 11:02am, Friday",
        quote:
          "\"If we opened a tenth branch in Ikorodu, would it actually make money, or would it just cannibalise Lekki and Yaba?\"",
        hint: "A decision not yet made",
      },
      {
        id: "req-4",
        label: "Request 4",
        timestamp: "Sent 9:20am, Tuesday",
        quote:
          "\"Quick one — what were our top 5 selling items last week across all branches?\"",
        hint: "Sounds simple, but \"top selling\" by units or by revenue is not stated",
      },
      {
        id: "req-5",
        label: "Request 5",
        timestamp: "Sent 4:50pm, Thursday",
        quote:
          "\"Finance thinks we're over-discounting at Abuja. Can you check if that's actually true and if it's costing us money?\"",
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
      closingNote:
        "Module 2 opens Sahara Mart's actual sales spreadsheets — the ones branch managers keep sending Chidi that break every time someone inserts a column.",
    },
    reflectionPrompts: [
      "Which of the five requests felt **deceptively simple** on first read (like Request 4)?",
      "Where did you spot a **hidden assumption** or a **missing comparison baseline**?",
    ],
    actionPrompt: {
      eyebrow: "Before module 2",
      body: "Use the notes box below (or the Submit drill answer bar if signed in) to draft your five sorted requests, five scoped questions, and five one-line confirmations.",
    },
    prevLesson: {
      id: "course-03-module-01-l4",
      anchor: "#l4",
      title: "Scoping: what you will and won't answer, in writing",
    },
    nextLesson: {
      id: "course-03-module-02",
      anchor: "#l1",
      title: "Module 02: Excel That Holds Up Under Pressure",
      href: "/course-03-module-02",
    },
  },
];

export const LESSON_02_DATA: CourseLesson = MODULE_01_LESSONS[1];
