/* The words for every course's Welcome module, one entry per course.
   ==words== are highlighted, **words** are bold. lms/runtime/welcome-page.js draws the pages.

   stops: the road map. [module page id, lessons, title, goal, what the learner makes]
   Use null as the page id while a module is still being written.
   ready: statements the learner rates. [statement, tip shown when they answer "Not yet"]
   quiz: the correct answer comes first, the last item explains why. Answers are shuffled on the page. */

const support = {
  short: "Customer Support",
  hook: {
    title: "The message at 11:58pm",
    image: "hook",
    lines: [
      "It is two minutes to midnight. Tolu's first trial shift for Bumi Naturals, a Lagos skincare brand, is nearly over, and ==one more message arrives==.",
      "\"Where is my order?\" It looks simple. A chatbot would send the tracking link and close the ticket. Then Tolu scrolls up and sees that this is the customer's **third message this month**.",
      "The first two were answered quickly and politely. Nobody noticed that ==the parcel had never moved==.",
    ],
    choice: ["Two ways to answer", [
      ["Close the ticket", "Send the tracking link again. The queue looks clear and the reply is fast. The customer orders from someone else next time."],
      ["Keep the customer", "Check the delivery, own the delay and say what happens next. It takes four minutes longer, and the customer stays."],
    ]],
    close: "Software can write the first reply. This course teaches you ==the second one==.",
  },
  overview: {
    headline: "You are about to learn how to keep customers, not just close tickets.",
    intro: [
      "Welcome. You do not need any remote work experience to start. You need curiosity, some patience and ==a few quiet hours each week==.",
      "You will work through one realistic brand from the first message to a full, messy queue. Every module ends with something you make.",
    ],
    build: [
      ["A decision log", "Sixty waiting tickets sorted in an hour, with a reason for every choice."],
      ["Three replies to angry customers", "One email, one live chat and one public review, all within policy."],
      ["Help articles people can follow", "Clear answers written for someone who is already stressed."],
      ["A reviewed set of AI replies", "Ten chatbot drafts checked, with the invented promises corrected."],
      ["An honest weekly report", "One page that explains a difficult week without hiding it."],
      ["Your rate and your agreement", "A price based on your real costs, and a one-page agreement."],
    ],
    gain: [
      "Stay calm and useful when a customer is angry.",
      "Know when to hold a policy and when to make an exception.",
      "Supervise a chatbot instead of competing with it.",
      "Show an employer proof of your work before your first client.",
    ],
    close: "Take it one lesson at a time. The queue looks smaller once you know where to start.",
  },
  why: {
    title: "Why Customer Support?",
    banner: "People remember how a problem was handled",
    stat: ["1 in 3", "people say they would leave a brand they love after ==just one bad experience==.", "PwC, Future of Customer Experience (2018 survey, 12 countries)", "https://www.pwc.com/us/en/services/consulting/library/consumer-intelligence-series/future-of-customer-experience.html", "heart"],
    pillars: [
      ["Judgement", "See what a complaint is really about, and decide what is fair."],
      ["Trust", "Handle private details with care and do what you said you would do."],
      ["Staying power", "Keep the customer, spot the pattern and tell the founder about it."],
    ],
    ask: ["When did a company last keep you as a customer after a mistake? What did the person do?", "What would you like a customer to say about you after a hard conversation?"],
  },
  dimensions: [
    ["The task", "Sorting tickets, writing replies, updating the help centre and reporting the numbers."],
    ["The judgement", "Seeing the worry behind the message, choosing when to bend a rule and knowing when to ask for help."],
  ],
  stops: [
    ["course-04-module-01", 5, "What a support rep is paid to do", "See why brands pay people to keep customers.", ["Five job posts, read and compared", "One sentence that describes your service"]],
    ["course-02-module-02", 5, "The ticket queue", "Turn a full queue into a clear plan in ten minutes.", ["Sixty tickets sorted with a decision log", "A handover for the next rep"]],
    ["course-02-module-03", 5, "The angry customer", "Calm a difficult conversation and keep the customer.", ["Replies to an email, a live chat and a public review"]],
    ["course-02-module-04", 5, "Support channels", "Give the same clear answer on every channel.", ["One complaint answered on four channels"]],
    ["course-02-module-05", 5, "Refunds and policy", "Read a policy carefully and make a fair decision.", ["Ten refund decisions with replies", "A list of cases to escalate"]],
    ["course-02-module-06", 5, "The knowledge base", "Turn repeated questions into answers people can find.", ["Three help articles", "One pattern reported to the founder"]],
    ["course-02-module-07", 5, "Working with AI support tools", "Supervise a chatbot and catch what it invents.", ["Ten AI replies reviewed and corrected"]],
    ["course-02-module-08", 5, "Metrics and honest reporting", "Know what the numbers show and what they hide.", ["An honest report on a difficult week"]],
    ["course-02-module-09", 5, "Running your own business", "Set a rate that covers your real costs.", ["Your rate", "A one-page agreement"]],
    ["course-02-module-10", 5, "Your first three clients", "Reach real businesses with proof of your work.", ["Twenty messages sent and recorded"]],
    ["course-02-capstone", 0, "The backlog", "Manage a difficult week for a new brand and explain your choices.", ["A cleared backlog", "Three help articles", "A weekly report", "A five-minute walkthrough"]],
  ],
  toolkit: [
    ["Decision log", "Write down what you did with each ticket and why. You start it in Module 02."],
    ["Voice file", "A short record of how the brand speaks, so every reply sounds like the same company."],
    ["Three-check routine", "Three quick checks for any reply drafted by AI, from Module 07."],
    ["Weekly report page", "One page for the founder: what happened, why and what to change."],
  ],
  tools: "A phone or laptop, internet access and somewhere to write. A free document and spreadsheet app is enough.",
  ready: [
    ["I can write a short, polite message in English.", "Read your message aloud before you send it. The lessons give you example replies to work from."],
    ["I can stay calm when someone is upset with me.", "Module 03 gives you three steps to follow, so you do not have to rely on patience alone."],
    ["I can open a spreadsheet and type in a list.", "Open a free spreadsheet app and list five things you did today. That is all you need to start."],
    ["I can set aside two or three quiet hours a week.", "Choose one fixed time now, even 30 minutes. Short, regular sessions work well."],
    ["I can ask for help when I am not sure.", "Good reps do this every day. Lesson 1.4 shows you how to say it well."],
  ],
  quiz: [
    ["What is this course mainly teaching you to do?", "Keep customers by using good judgement", "Reply faster than a chatbot", "Memorise scripts for every question", "Close as many tickets as possible", "Fast replies help, but brands pay people for the judgement that keeps customers."],
    ["When does the next module open?", "When you pass the Knowledge Checks and mark the module complete", "After seven days", "As soon as you open the first lesson", "When someone grades your work", "You move at your own pace, and the Knowledge Checks show you are ready."],
    ["What do you do at the end of each module?", "Make something practical and submit it", "Sit a timed exam", "Pay for the next module", "Watch a long video", "Every module ends with a milestone based on a realistic situation."],
    ["What should you leave out of anything you share or submit?", "Real customer details and passwords", "Your own opinions", "Any mistakes you made", "The reasons for your decisions", "Private information stays private. Use made-up names instead."],
  ],
};

export default {
  "course-01": {
    short: "Virtual Assistance",
    hook: {
      title: "Still answering emails at 11:40pm",
      image: "hook",
      lines: [
        "Adaeze is a therapist. She sees eleven clients a week, and she is good at her work. ==The work around her work== is what is falling apart.",
        "On Tuesday she was still answering emails at 11:40pm. On Thursday she missed a message from a woman who had **waited three weeks to write it**. By Sunday, that woman had booked with someone else.",
        "On Friday, Adaeze noticed she had not sent an invoice ==in six weeks==.",
      ],
      choice: ["Two assistants, one Monday morning", [
        ["\"What should I do today?\"", "Adaeze has to stop, think and explain. She now has one more job: managing her assistant."],
        ["\"I read the last two weeks of your inbox.\"", "\"Three things take up your mornings. I would like to start with the first.\" Adaeze only has to say yes."],
      ]],
      close: "Both assistants work hard. Only one makes Adaeze's life easier. This course teaches you to be ==the second one==.",
    },
    overview: {
      headline: "You are about to become the assistant a client does not want to lose.",
      intro: [
        "Welcome. You do not need any remote work experience to start. If you can read an inbox and notice a pattern, ==you already have the first skill==.",
        "You will practise on realistic, untidy situations, because that is how clients test new assistants. Every module ends with something you make.",
      ],
      build: [
        ["A sorted inbox", "Sixty messy messages handled in an hour, with a log of your decisions."],
        ["A repaired calendar", "A double-booked week fixed across three time zones."],
        ["A folder system anyone can use", "Four hundred loose files organised, with a one-page map."],
        ["A research report", "Clear findings, each labelled with how sure you are."],
        ["One working automation", "A repeated task handled by a tool, with instructions for someone else."],
        ["Your rate and your agreement", "A price based on your real costs, and a one-page agreement."],
      ],
      gain: [
        "Bring a client proposals instead of questions.",
        "Use AI tools safely and check what they produce.",
        "Say no, ask for help and report a mistake with confidence.",
        "Find and approach your first three clients.",
      ],
      close: "Start small and keep going. Clients trust people who are steady, and you can practise that from today.",
    },
    why: {
      title: "Why Virtual Assistance?",
      banner: "Clients pay for time and peace of mind",
      stat: ["3.45 million", "people work as secretaries and administrative assistants ==in the United States alone==. Every one of those jobs is about helping someone else do theirs.", "US Bureau of Labor Statistics, 2024 figures", "https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm", "users"],
      pillars: [
        ["Judgement", "Know which of forty emails could become a serious problem."],
        ["Discretion", "Keep salaries, health matters and unannounced plans private."],
        ["Independence", "Set your own rate, choose your clients and work from where you are."],
      ],
      ask: ["When did you last run out of time and wish someone could help? What would you have handed over first?", "What do people already ask you to organise for them?"],
    },
    dimensions: [
      ["The task", "Inboxes, calendars, files, meeting notes and research. The things a job post lists."],
      ["The judgement", "What is urgent, what is private, what to ask and what to decide. The things a client remembers."],
    ],
    stops: [
      ["course-01-module-01", 5, "What a client is actually buying", "Read a job post and understand the person who wrote it.", ["Five job posts, read and compared", "One sentence that describes your service"]],
      ["course-01-module-02", 5, "The inbox", "Take over a busy inbox without missing anything important.", ["Sixty messages sorted with a decision log", "An end-of-day summary"]],
      ["course-01-module-03", 5, "The calendar", "Book across time zones without mistakes.", ["A double-booked week, corrected", "A note explaining what moved and why"]],
      ["course-01-module-04", 5, "Files and shared knowledge", "Build a folder system that other people can use.", ["Four hundred files organised", "A one-page map"]],
      ["course-01-module-05", 5, "Meetings", "Turn a long discussion into actions with names and dates.", ["Meeting notes", "An action list", "A follow-up message"]],
      ["course-01-module-06", 5, "Research and data", "Answer a vague request with facts you have checked.", ["A research brief", "A finished sheet", "A five-line summary"]],
      ["course-01-module-07", 5, "Working with AI tools", "Let a tool do the routine part, then check its work.", ["One automation", "Instructions someone else can follow"]],
      ["course-01-module-08", 5, "Communication and discretion", "Write the messages most people avoid.", ["Three difficult messages"]],
      ["course-01-module-09", 5, "Running your own business", "Set a rate that covers your real costs.", ["Your rate", "A one-page agreement"]],
      ["course-01-module-10", 5, "Your first three clients", "Contact real people with proof of your work.", ["Twenty messages sent and recorded"]],
      ["course-01-capstone", 0, "One busy week with a new client", "Manage a difficult week and explain your choices.", ["A sorted inbox and calendar", "A folder map", "A research report", "A five-minute walkthrough"]],
    ],
    toolkit: [
      ["Drill files", "The 60-message inbox and the untidy calendar for Modules 02 and 03. Save them from the course overview page.", "/course-01"],
      ["Template pack", "The service sentence, voice file, calendar key and reschedule messages, ready to fill in. Also on the overview page.", "/course-01"],
      ["Voice file", "A short record of how your client writes, so your replies sound like them."],
      ["Three-way check", "A quick routine for checking work you did not do yourself, from Module 07."],
    ],
    tools: "A laptop is best, and a phone works for reading. You also need internet access and a free document and spreadsheet app.",
    ready: [
      ["I can write a short, clear email.", "Read your message aloud before you send it. The template pack gives you wording to start from."],
      ["I can open a spreadsheet and type in a list.", "Open a free spreadsheet app and list five things you did today. That is all you need to start."],
      ["I can keep other people's information private.", "Lesson 2.1 shows you safe ways to get access and what never to write down."],
      ["I can set aside two or three quiet hours a week.", "Choose one fixed time now, even 30 minutes. Short, regular sessions work well."],
      ["I can ask for help when I am not sure.", "Module 08 shows you what to decide yourself and what to ask."],
    ],
    quiz: [
      ["What do clients pay a good assistant for?", "Time and peace of mind", "Fast typing", "Being online all day", "Saying yes to every request", "The tasks are how you help. What the client wants is time and fewer worries."],
      ["When does the next module open?", "When you pass the Knowledge Checks and mark the module complete", "After seven days", "As soon as you open the first lesson", "When someone grades your work", "You move at your own pace, and the Knowledge Checks show you are ready."],
      ["What do you do at the end of each module?", "Make something practical and submit it", "Sit a timed exam", "Pay for the next module", "Watch a long video", "Every module ends with a milestone based on a realistic, untidy situation."],
      ["What should you leave out of anything you share or submit?", "Real client details and passwords", "Your own opinions", "Any mistakes you made", "The reasons for your decisions", "Private information stays private. Use made-up names instead."],
    ],
  },

  "course-02": support,
  "course-04": support,

  "course-03": {
    short: "Data Analytics",
    hook: {
      title: "Whose numbers are right?",
      image: "hook",
      lines: [
        "Every Monday morning, the WhatsApp group at Sahara Mart starts to argue. Nine branch managers in Lagos, Ibadan and Abuja, ==nine sets of sales numbers==.",
        "Chidi runs operations. One manager says sales are up. Another says the report is wrong. Someone sends a workbook with **forty tabs**, and nobody can find the answer in it.",
        "Chidi has a decision to make by noon. He does not need another spreadsheet. ==He needs to know what to believe.==",
      ],
      choice: ["Two replies to \"Why did Ibadan drop?\"", [
        ["The confident guess", "\"A competitor opened nearby.\" It sounds sure. There is no number behind it, and it may be wrong."],
        ["The useful answer", "\"Down 14%. Two-thirds is from days the store was closed. The rest looks like smaller baskets, and I need one more day to confirm.\""],
      ]],
      close: "The second reply is short, honest and easy to act on. This course teaches you to ==write that reply==.",
    },
    overview: {
      headline: "You are about to go from opening a spreadsheet to giving an answer people act on.",
      intro: [
        "Welcome. You do not need a maths degree or any code to start. If you can type in a cell, ==you can begin today==.",
        "You will work for one example company, Sahara Mart, through all ten modules. The same messy records keep coming back, as they do in a real job.",
      ],
      build: [
        ["A workbook that cleans itself", "Last week's messy export becomes a summary that updates with new data."],
        ["Eight answers in SQL", "Real business questions, each with a line saying exactly what the number counts."],
        ["A one-page dashboard", "Built in Power BI, and checked back to the raw data."],
        ["A Python report script", "A Monday report that runs from one command."],
        ["A finding told three ways", "A two-sentence message, a one-page memo and three slides."],
        ["A portfolio case study", "Your strongest piece of work, written in under 400 words."],
      ],
      gain: [
        "Turn a vague request into a clear question.",
        "Use Excel, SQL, Power BI and Python, and know when to choose each one.",
        "Spot a number that is misleading before it reaches a manager.",
        "Explain a result in plain words, including what you are unsure about.",
      ],
      close: "You will get some numbers wrong here. That is the point. It is the safest place to learn how to catch them.",
    },
    why: {
      title: "Why Data Analytics?",
      banner: "Good decisions start with a number you can trust",
      stat: ["81%", "of 328 data analyst job descriptions ==asked for Excel==. SQL appeared in 60%, Power BI in 43% and Python in 41%. You will learn them in that order.", "The job-description study used on the course overview page", "/course-03", "chart"],
      pillars: [
        ["Clear questions", "Find out what someone needs to decide before you open a file."],
        ["Honest numbers", "Check your work, and say what the data cannot show."],
        ["Plain answers", "Explain the result so that a busy person can act on it."],
      ],
      ask: ["Which number do you look at most often in your work or life? How do you know it is right?", "What decision would be easier for you if you had one clear answer?"],
    },
    dimensions: [
      ["The tool", "Excel, SQL, Power BI and Python. The skills an employer lists in a job post."],
      ["The thinking", "What to ask, what to check, and how to say what you found. The skills that make people trust you."],
    ],
    stops: [
      ["course-03-module-01", 4, "What the job actually is", "Turn a vague message into a question you can answer.", ["Five clear questions, scoped in writing"]],
      ["course-03-module-02", 7, "Excel that holds up", "Build a workbook that survives new data.", ["A self-cleaning sales workbook", "A summary for each branch"]],
      ["course-03-module-03", 8, "SQL for answering questions", "Ask a database a question and trust the reply.", ["Eight business questions answered"]],
      ["course-03-module-04", 5, "Cleaning data", "Decide what to drop, what to fix and what to flag.", ["Nine data problems found", "A note on how the total changed"]],
      ["course-03-module-05", 5, "The statistics you use", "Spot a confident claim that does not hold up.", ["Three claims rewritten honestly"]],
      ["course-03-module-06", 7, "Power BI", "Design one page a manager can read in ten seconds.", ["A one-page operations dashboard"]],
      ["course-03-module-07", 7, "Python", "Replace a manual report with a script.", ["A Monday report script", "A three-line guide"]],
      ["course-03-module-08", 5, "Working with AI", "Use AI for a first draft, then prove it is correct.", ["Ten AI queries and formulas checked"]],
      ["course-03-module-09", 6, "Communicating the answer", "Say what you found so that people act on it.", ["A message, a memo and three slides"]],
      ["course-03-module-10", 4, "The analyst's operating system", "Organise your work and show it to employers.", ["A portfolio case study"]],
      ["course-03-capstone", 0, "Six days before the board meeting", "Investigate why deliveries are late, and present what you find.", ["A scoping note", "A cleaned delivery log", "A one-page finding", "A five-minute walkthrough"]],
    ],
    toolkit: [
      ["Scope line", "One sentence that says what you will answer, what you will not and when. From Lesson 1.4."],
      ["Assumption log", "A list of every choice you made while cleaning data, so you can defend the number later."],
      ["Three-way check", "A habit that catches invented numbers when AI has helped with the work."],
      ["Portfolio folder", "Keep each finished milestone in one place. Module 10 turns the best one into a case study."],
    ],
    tools: "A laptop and internet access. You will use Excel, a SQL tool, Power BI Desktop (Windows only) and Python. Module 01 needs no software at all.",
    ready: [
      ["I can open a spreadsheet and type in a cell.", "Open a free spreadsheet app and list five things you bought this week with their prices. You are ready."],
      ["I can work out a simple percentage.", "Search for \"percentage calculator\" and try three. Module 05 explains the rest in plain words."],
      ["I have a laptop I can install software on.", "Start with Module 01, which needs no software. Use that time to arrange access to a laptop."],
      ["I can set aside two or three quiet hours a week.", "Choose one fixed time now, even 30 minutes. Short, regular sessions work well."],
      ["I am comfortable saying \"I am not sure yet\".", "Lesson 9.4 teaches you how to say it well. Good analysts say it often."],
    ],
    quiz: [
      ["What makes an analyst's answer useful?", "It is checked, clear and easy to act on", "It has as many charts as possible", "It arrives without any doubts mentioned", "It uses the newest tool", "People need an answer they can trust and use, including what is still uncertain."],
      ["When does the next module open?", "When you pass the Knowledge Checks and mark the module complete", "After seven days", "As soon as you open the first lesson", "When someone grades your work", "You move at your own pace, and the Knowledge Checks show you are ready."],
      ["In which order does the course teach the tools?", "Excel, SQL, Power BI, Python", "Python, SQL, Excel, Power BI", "Power BI, Python, Excel, SQL", "SQL, Python, Power BI, Excel", "The order follows how often employers ask for each tool."],
      ["What should you leave out of anything you share or submit?", "Real customer data and passwords", "Your assumptions", "Any mistakes you made", "The question you were asked", "Private information stays private. Your assumptions should always be included."],
    ],
  },

  "course-cyber": {
    short: "Cyber Security",
    hook: {
      title: "\"I have nothing worth stealing\"",
      image: "hook",
      lines: [
        "Efua owns a small shop. Three members of staff share ==one till phone and its PIN==. It has worked well for two years.",
        "In March, one of them left for another job. It was friendly. There was cake. **Nobody changed the PIN.**",
        "Nothing bad has happened. But today, someone who does not work there ==can still open the phone that takes the shop's money==.",
      ],
      choice: ["Two ways to think about it", [
        ["\"We are too small to hack.\"", "Most attackers do not choose people one by one. They try thousands at once and wait for an easy one."],
        ["\"What would hurt us most?\"", "Change the PIN whenever someone leaves. It costs nothing and takes one minute."],
      ]],
      close: "You do not need to be technical to be safer. You need to ==see your accounts the way an attacker does==.",
    },
    overview: {
      headline: "You are about to learn how to protect your phone, your money and your work.",
      intro: [
        "Welcome. This is a beginner course, so there is ==no technical background needed==. You will use the accounts and devices you already have.",
        "There are ==eight modules and a capstone==. Modules 1 to 3 open without an account, and a free account opens the rest.",
      ],
      build: [
        ["A map of your digital life", "The accounts, devices and files that matter most to you."],
        ["Your own threat model", "What you have, what would hurt and what to fix first."],
        ["A ranked list of fixes", "Serious and likely problems first."],
        ["A business security check", "At least eight risks found in a real or realistic small business."],
        ["A one-page action plan", "The top five fixes, who does each one and by when."],
      ],
      gain: [
        "Recognise the five ways attackers get in.",
        "Protect your email and phone number first, because they open everything else.",
        "Know what to fix this week and what can wait.",
        "Help family, friends or a small business do the same.",
      ],
      close: "One small fix today is better than a perfect plan next year.",
    },
    why: {
      title: "Why Cyber Security?",
      banner: "Most attacks begin with a person, not a computer",
      stat: ["62%", "of data breaches ==involved a person==, such as someone who was tricked or reused a password. Everyday habits matter.", "Verizon 2026 Data Breach Investigations Report", "https://www.verizon.com/business/resources/reports/dbir/", "shield"],
      pillars: [
        ["Protect your money", "Keep mobile money, banking and payments under your control."],
        ["Protect your name", "Stop someone from asking your contacts for money as you."],
        ["Protect your work", "Keep customer details and shared accounts safe."],
      ],
      ask: ["If you lost your phone today, which account would worry you most?", "Who else knows a PIN or password that you use?"],
    },
    dimensions: [
      ["The tool", "Password managers, two-step login, updates, backups and screen locks."],
      ["The habit", "Pausing before you click, checking who is asking and changing access when someone leaves."],
    ],
    stops: [
      ["course-cyber-module-01", 4, "Why attackers want what you have", "See your own accounts the way an attacker does.", ["Your threat model", "A ranked list of what to protect first"]],
      ["course-cyber-module-02", 4, "Passwords and two-step login", "Password managers, passkeys, recovery options and SIM-swap risk.", ["Three secured accounts", "A recovery plan that works without your phone"]],
      ["course-cyber-module-03", 4, "Phishing and social engineering", "Fake messages, calls and links, and the habit of checking first.", ["Six messages, checked and judged", "A short warning for a relative"]],
      ["course-cyber-module-04", 4, "Phones, laptops and Wi-Fi", "Updates, screen locks, app permissions and public networks.", ["A device check-up report"]],
      ["course-cyber-module-05", 4, "Mobile money and online fraud", "Common scams in Ghana, and how to confirm a payment.", ["A payment routine for a seller", "A first-hour plan"]],
      ["course-cyber-module-06", 4, "Protecting data and privacy", "Backups, sharing settings and the Data Protection Act, 2012.", ["A data list", "A short privacy notice"]],
      ["course-cyber-module-07", 4, "When something goes wrong", "Contain, recover, report and learn.", ["An incident record", "Two clear messages to customers"]],
      ["course-cyber-module-08", 4, "Securing a small business", "Staff habits, shared accounts and simple policies.", ["An access list", "A one-page policy", "A monthly check"]],
      ["course-cyber-capstone", 0, "Security check-up for a small business", "Find the risks in a small business and plan the fixes.", ["At least eight rated risks", "A one-page action plan"]],
    ],
    toolkit: [
      ["Threat model table", "Three columns: what I have, what would hurt, first fix. You build it in Lesson 1.4 and keep using it."],
      ["The five ways in", "Tricked, reused, unpatched, exposed and inside. Name the way in, then choose the fix."],
      ["Priority guide", "Serious and likely this week. Everything else can be planned."],
      ["Action plan page", "One page with the fix, the person and the date. You make it in the capstone."],
    ],
    tools: "Your own phone is enough. A laptop helps with the capstone. You need internet access and somewhere to write.",
    ready: [
      ["I know which email address my main accounts use.", "Search your inbox for \"password reset\". The results show which services use that address."],
      ["I have a lock on my phone.", "Set one now, before Module 01. It takes one minute."],
      ["I can find the security settings in my email account.", "Open your email account and look for \"Security\". You only need to find the page, not change anything yet."],
      ["I can set aside one or two quiet hours a week.", "Choose one fixed time now, even 20 minutes. Short, regular sessions work well."],
      ["I am willing to change a habit.", "Pick one small change to try this week. The lessons help you choose the most useful one."],
    ],
    quiz: [
      ["Who do most attackers target?", "Thousands of people at once, waiting for an easy one", "Only rich people", "Only large companies", "Only people who work in technology", "Being small or having little money does not protect you."],
      ["Which two things should you protect first?", "Your email and your phone number", "Your photos and your music", "Your games and your wallpapers", "Your browser tabs and bookmarks", "They give access to most of your other accounts."],
      ["What do you do at the end of Module 01?", "Make something practical and submit it", "Sit a timed exam", "Pay for the next module", "Watch a long video", "Every finished module ends with a milestone based on a real situation."],
      ["What should you leave out of anything you share or submit?", "Real passwords, PINs and customer details", "Your own opinions", "Any mistakes you made", "The reasons for your decisions", "Never write a real password or PIN in your work. Use made-up names too."],
    ],
  },
};
