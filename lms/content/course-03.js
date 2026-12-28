/* Sub-modules, Knowledge Checks and recap flip cards for Course 03. The format is explained in course-01.js. */
export default {
  "course-03-module-01": {
    subs: [
      { title: "What an Analyst Is For", lessons: ["l1", "l2"], quiz: [
        ["What is a company paying an analyst to do?", "Settle an argument or catch a problem in time", "Produce as many charts as possible", "Learn every new tool", "Agree with the managers", "Numbers matter because they help the business reach a decision it can trust, in time to act."],
        ["\"Sales aren't moving at Yaba.\" What should you do first?", "Confirm what happened with an actual number", "Explain why it happened", "Forecast next month", "Recommend a fix before the problem grows", "Never go straight to \"why\" before you confirm \"what happened\"."],
        ["What does a good forecast depend on?", "A confirmed cause", "A colourful dashboard", "The longest report", "A manager's guess", "A forecast is only as good as the cause it is built on."],
      ] },
      { title: "Scope the Question", lessons: ["l3", "l4"], quiz: [
        ["Chidi has no time to answer your questions. What should you do?", "State your interpretation and invite correction", "Choose the most likely meaning and say nothing", "Refuse the request", "Send every number you have", "Saying your interpretation out loud lets him correct it before it causes a problem."],
        ["Which three things belong in a scope line?", "What is included, what is not and when it will arrive", "Your name, role and rate", "The tool, the font and the file size", "What caused the problem and what it will cost to fix", "A scope line gives three short pieces of information in one short message."],
        ["Chidi asks for a branch breakdown after you deliver the agreed work. How should you treat it?", "As a new request with its own time estimate", "As free extra work, to keep the relationship good", "As a failure of your scoping", "As a reason to stop", "New requests are normal, so size them separately and keep the extra time visible."],
      ] },
    ],
  },
  "course-03-module-02": {
    recap: { lesson: "l3", title: "Three formulas, one pattern", cards: [
      ["SUMIFS", "Adds up a column for the rows that meet every condition. Use it for \"how much revenue?\""],
      ["COUNTIFS", "Counts the rows that meet every condition. Use it for \"how many transactions?\""],
      ["AVERAGEIFS", "Averages a column for the rows that meet every condition, with the same pattern as SUMIFS."],
    ] },
    subs: [
      { title: "Formulas That Hold Up", lessons: ["l1", "l2", "l3"], quiz: [
        ["Why should you convert a list to a Table before writing formulas?", "Its ranges grow automatically with new rows", "It makes the file smaller", "It hides the raw data", "It removes duplicate rows as you type them", "Table ranges grow with the data, while hard-coded cell ranges do not."],
        ["Which lookup should you use by default?", "XLOOKUP", "VLOOKUP with a column number", "Manual searching", "IFERROR on its own", "VLOOKUP counts columns by position, so an inserted column can break it."],
        ["How do you total revenue for Lekki or Yaba?", "Add two SUMIFS together", "Put both branches in one SUMIFS condition", "Use one COUNTIFS", "Use AVERAGEIFS twice", "SUMIFS joins its conditions as AND, so an OR needs separate SUMIFS added together."],
      ] },
      { title: "Summaries and Clean Imports", lessons: ["l4", "l5"], quiz: [
        ["What should you decide before building a pivot table?", "The question it must answer", "The colour of the headers", "How many fields to include", "The name of the file", "Let the question decide which field goes where."],
        ["Which cleaning steps belong in Power Query?", "Any step you repeat by hand", "Steps you will do only once", "Changes to the raw export file", "Steps you cannot explain", "Power Query records the step once and replays it at every refresh."],
        ["Power Query shows an error because the export format changed. How should you see this?", "As useful, because it stops bad data", "As a reason to hide errors", "As a reason to stop using it", "As proof that the data is correct", "A clear error stops bad data before it reaches a report."],
      ] },
      { title: "Audit and Hand Over", lessons: ["l6", "l7"], quiz: [
        ["How do you prevent misspelled branch names?", "Use a dropdown list", "Send a reminder email", "Lock the whole workbook", "Correct them each month", "Dropdown validation works well when the valid values are a known, fixed list."],
        ["You find a wrong figure in the raw data. What should you do?", "Log the correction with who and why", "Type over it", "Delete the row", "Change the font colour only", "Never overtype a raw figure, because the original value would be lost."],
        ["How should worksheets be named?", "For what they contain", "In the order you built them", "Sheet1, Sheet2, Sheet3", "After the person who built them", "Names based on content, plus a README tab, help another person use the workbook."],
      ] },
    ],
  },
  "course-03-module-03": {
    recap: { lesson: "l4", title: "Three clauses, three jobs", cards: [
      ["WHERE", "Filters rows before they are grouped. Use it to exclude VOID transactions."],
      ["GROUP BY", "Collects the remaining rows into groups, such as one group for each branch."],
      ["HAVING", "Filters the groups after the totals are calculated, such as products with more than 500 sold."],
    ] },
    subs: [
      { title: "Query the Right Rows", lessons: ["l1", "l2", "l3"], quiz: [
        ["What should you know about a table before you query it?", "What one row means", "Who created it", "How many colours it uses", "Its file size", "If you do not know what one row represents, every count and total can be wrong."],
        ["Which date filter avoids errors at the end of a range?", ">= start AND < end", "<= end only", "> start AND <= end", "= start OR = end", "An exclusive end date avoids including or missing the boundary by mistake."],
        ["The row count rises after a JOIN. What does that suggest?", "Rows were multiplied, so totals are suspect", "New sales were added while the query was running", "The data was cleaned", "The query ran faster", "A join that matches several rows multiplies every total built on it, with no warning."],
      ] },
      { title: "Group, Rank and Structure", lessons: ["l4", "l5", "l6"], quiz: [
        ["What is the difference between WHERE and HAVING?", "WHERE filters rows, and HAVING filters groups", "WHERE filters groups, and HAVING filters rows", "They do the same job", "HAVING sorts the results", "WHERE works before aggregation and HAVING works after it."],
        ["What does PARTITION BY do in a window function?", "Restarts the calculation for each group", "Deletes duplicate rows from each group", "Sorts the final result", "Joins two tables", "It resets the rank or running total within each group."],
        ["How should you name a CTE?", "For what it produces", "For how it was built", "With a single letter", "With today's date", "A name that describes the result makes the query readable for the next person."],
      ] },
      { title: "Speed and Interviews", lessons: ["l7", "l8"], quiz: [
        ["What is a simple way to make a query do less work?", "Filter before the JOIN", "Filter after the JOIN", "Use SELECT * every time", "Add more tables", "Filtering early means the database matches fewer rows it would later discard."],
        ["Why avoid SELECT * on large tables?", "It reads columns you do not need", "It changes the order of the columns", "It removes rows", "It is not valid SQL", "Selecting only the columns you need keeps queries cheaper as tables grow."],
        ["What should you say aloud in a SQL interview?", "Your decisions and assumptions", "Only the syntax", "Nothing until you finish", "How quickly you can type", "Stating assumptions lets a listener catch a wrong one before it causes an error."],
      ] },
    ],
  },
  "course-03-module-04": {
    recap: { lesson: "l4", title: "Drop, fix or flag?", cards: [
      ["Drop", "An exact duplicate row. Removing it loses no information."],
      ["Fix", "A value with one clear correct form, such as a number stored as text or a date in the wrong format."],
      ["Flag", "Anything the data alone cannot settle, such as a missing SKU or a strange outlier. A person must decide."],
    ] },
    subs: [
      { title: "Inspect the Data", lessons: ["l1", "l2", "l3"], quiz: [
        ["Sahara Mart has nine branches, but the Branch column has fourteen values. What is the likely reason?", "Inconsistent spelling", "Five new branches", "Missing dates", "Too many sales", "More distinct values than the real count almost always means inconsistent spelling."],
        ["Two rows look identical. What should you do?", "Read them before deciding", "Delete one at once", "Delete both", "Add them together", "Identical-looking rows are not always duplicates, because two real sales can look the same."],
        ["What happens to a number stored as text?", "Most totals silently leave it out", "It is counted twice", "It turns into a date", "It causes a clear error", "Check column types after every import, because the missing value gives no warning."],
      ] },
      { title: "Decide and Defend", lessons: ["l4", "l5"], quiz: [
        ["A sales row has no SKU and nobody knows the right one. What should you do?", "Flag it", "Guess the most common SKU", "Drop it", "Leave it unmarked", "When the correct value cannot be known from the data, flag it for a person to decide."],
        ["Which problem can you safely fix yourself?", "Extra spaces in a branch name", "An unexplained outlier", "A missing SKU", "A sign that does not match its reason", "Fix only values that have one clear correct form."],
        ["What should a cleaning log record?", "What changed, why and the original value", "Only the final number", "The time you spent", "The tools you have installed", "Without a log you cannot defend the number, even if it is correct."],
      ] },
    ],
  },
  "course-03-module-05": {
    subs: [
      { title: "Describe Data Honestly", lessons: ["l1", "l2"], quiz: [
        ["What should you show beside an average?", "The median or a measure of spread", "A second average from another branch", "A 3D chart", "The file name", "A single average can hide more than it shows."],
        ["Two branches have the same average sales. What can you conclude?", "Very little until you check the spread", "They perform in the same way", "They have the same customers", "One of the numbers is wrong", "Data with identical averages can describe very different situations."],
        ["Why can averaging branch averages mislead?", "It differs from averaging the underlying data", "Averages cannot be added", "It always removes the largest branch from the result", "It always gives zero", "An average of averages is a different calculation, so know which one you are using."],
      ] },
      { title: "Make Careful Claims", lessons: ["l3", "l4", "l5"], quiz: [
        ["Two numbers rise together. What does that prove?", "Only that they move together", "That one causes the other", "That the data is wrong", "That both will keep rising", "A causal claim is stronger and needs separate evidence."],
        ["How do you judge whether one week's change is meaningful?", "Compare it with that branch's normal weekly variation", "Trust your instinct", "Compare it with the best week of the largest branch", "Ask the loudest manager", "One week is a sample of one, so compare it with several earlier periods."],
        ["What should you check first in an A/B test?", "Whether the groups were comparable before it started", "Whether the trial group's result looks good enough", "Which group had the better name", "Whether the chart is clear", "If the groups were different at the start, a later difference proves little."],
      ] },
    ],
  },
  "course-03-module-06": {
    recap: { lesson: "l2", title: "Three parts of a data model", cards: [
      ["Fact table", "Holds the numbers, with one row for each transaction. It is the largest table and grows every day."],
      ["Dimension table", "Describes what you group or filter by, such as branches, products or dates. It stays small."],
      ["Relationship", "Connects the two, so one filter applies in the same way to every visual on the page."],
    ] },
    subs: [
      { title: "Build the Model", lessons: ["l1", "l2"], quiz: [
        ["What does a fact table hold?", "The numbers, with a row for each transaction", "A list of branches", "The report's colours", "The names and descriptions of all the products", "A fact table holds the numbers and grows constantly, while dimension tables stay small."],
        ["Why keep branch names in their own table?", "A change is made in one place", "It makes the report colourful", "It hides the branch from users", "It removes the need for filters", "If a branch is renamed, you update one row instead of thousands."],
        ["How should you create relationships in Power BI?", "Build and check each one in Model view", "Trust what Power BI detects", "Avoid them completely", "Match tables by row order", "Power BI may guess wrongly from column names, which makes totals wrong."],
      ] },
      { title: "Write Measures", lessons: ["l3", "l4"], quiz: [
        ["Which should you use by default in DAX?", "A measure", "A calculated column", "A copied table", "A typed number", "A measure recalculates for whatever filter is applied, which makes the dashboard interactive."],
        ["What do time intelligence measures need?", "A real Calendar table", "A larger screen", "Raw dates in the fact table only", "A daily export", "Build a Calendar table instead of relying on the dates in the fact table."],
        ["Why use DIVIDE instead of the / operator?", "It avoids errors when the denominator is zero", "It is easier to spell", "It rounds every result to two decimal places", "It works only on dates", "DIVIDE handles a zero denominator safely."],
      ] },
      { title: "Design, Share and Defend", lessons: ["l5", "l6", "l7"], quiz: [
        ["What belongs at the top of a manager's dashboard page?", "Three or four KPI cards", "A long table of transactions", "Your contact details", "Every chart you built", "The page is designed for a ten-second glance, so the headline numbers come first."],
        ["What does Row-Level Security allow?", "One report that shows each audience its own data", "A separate copy of the report for each branch", "Faster refreshes", "Printing without a password", "It avoids maintaining a separate copy of the report for each audience."],
        ["Someone says the dashboard is wrong. What should you ask first?", "What number they expected, and where it came from", "Who else agrees with them", "Whether they understand how the measures were written", "Whether they can wait a week", "Start with the expected number, then check the filters, then trace back to the raw data."],
      ] },
    ],
  },
  "course-03-module-07": {
    recap: { lesson: "l2", title: "Four pandas operations", cards: [
      ["Load", "pd.read_csv() brings the file into a DataFrame. Tell it which columns are dates."],
      ["Filter", "Keep only the rows you want, such as SALE transactions. It does the job of WHERE in SQL."],
      ["Group", "groupby() works like GROUP BY in SQL or a pivot table in Excel."],
      ["Inspect", "df.shape, df.head() and df.dtypes show the size, the first rows and the column types."],
    ] },
    subs: [
      { title: "Start with pandas", lessons: ["l1", "l2", "l3"], quiz: [
        ["When is Python the better choice?", "When a task repeats or outgrows a spreadsheet", "When a non-technical person must edit the output", "For every small calculation", "When you need a quick table by hand", "Python suits repeated, large or complex tasks, while Excel suits output that others will edit."],
        ["What should you check straight after loading a file?", "df.dtypes", "The chart colours", "The file's author", "The screen size", "Checking types catches dates and numbers that were loaded as text."],
        ["You want to keep every row from your main table when merging. What should you use?", "how='left'", "how='inner'", "No join type at all", "how='cross'", "A left merge keeps every row from the main table, even when there is no match."],
      ] },
      { title: "Scripts and Quick Charts", lessons: ["l4", "l5"], quiz: [
        ["How should cleaning logic be organised?", "In a named function with a clear input and output", "As separate steps copied into each new monthly file", "In one long line", "Only in your notes", "A named function is easier to rerun, test and share."],
        ["What shows that a script is truly reusable?", "Someone else can run it on new data", "It worked once on your laptop", "It is very long", "It has no comments", "The real test is another person running it, without help, on new data."],
        ["What are exploratory charts for?", "Finding things out quickly", "Presenting to the board", "Decorating the report", "Replacing the analysis", "They are made for speed, and a finding worth sharing gets a new chart for its audience."],
      ] },
      { title: "Automate and Track", lessons: ["l6", "l7"], quiz: [
        ["What does \"automated\" mean in this module?", "No manual step anywhere in the process", "You run the script each morning", "The file is emailed to you first", "A colleague checks every row", "The script reads the data, handles problems and delivers the output without you."],
        ["A branch file is missing. What should the script do?", "Log a clear error", "Stop silently", "Invent the numbers", "Use last month's data without saying so", "A failure should be visible, so that someone can fix it."],
        ["What should a .gitignore file keep out of version control?", "Real data", "Your scripts", "Commit messages", "The README", "Keep real data out from your very first script."],
      ] },
    ],
  },
  "course-03-module-08": {
    recap: { lesson: "l1", title: "When to trust an AI tool", cards: [
      ["Drafting", "Strong. It writes a likely query, formula or script quickly from a short description."],
      ["Explaining", "Strong. It can describe unfamiliar code and suggest approaches you had not considered."],
      ["Knowing your data", "Weak. It does not know your schema or business rules unless you show it."],
      ["Checking itself", "Weak. It often misses its own logical errors and sounds confident either way."],
    ] },
    subs: [
      { title: "Draft and Prove", lessons: ["l1", "l2"], quiz: [
        ["What does a confident AI answer tell you about its accuracy?", "Nothing", "That it is correct", "That it was checked", "That it used your data", "These tools sound confident whether they are right or wrong."],
        ["Why might an AI-drafted query give a wrong total?", "It was never told about the VOID filter", "It cannot add up more than one column", "It always sorts the rows", "It uses too few columns", "A drafted query often lacks context that nobody gave it."],
        ["How should you test a formula drafted by AI?", "Try it on a small case you can check by hand", "Run it on everything at once", "Ask the tool whether it is sure of the answer", "Check that it is short", "A small case that you can verify shows whether the logic is right."],
      ] },
      { title: "Reconcile and Protect", lessons: ["l3", "l4", "l5"], quiz: [
        ["What are the three parts of the reconciliation habit?", "A sanity estimate, a second method and a spot-check", "Three different AI tools that give the same answer", "Three copies of the same query", "A title, a chart and a table", "Agreement between checks built separately is real evidence."],
        ["Which is a strong, low-risk use of AI?", "Explaining someone else's query", "Writing new logic without checks", "Choosing the business rule", "Approving the final number", "Explaining code is much safer than trusting new logic, and you should still check it briefly."],
        ["You need help debugging a query on customer data. What can you safely paste?", "Made-up sample data with the same structure", "The real customer table", "Only the first hundred customers", "Staff salaries without names", "Fake data with the same structure tests the logic without exposing anyone."],
      ] },
    ],
  },
  "course-03-module-09": {
    recap: { lesson: "l2", title: "Match the chart to the claim", cards: [
      ["Comparing categories", "Use a bar chart. The biggest branch is clear before anyone reads a label."],
      ["Change over time", "Use a line chart. The shape of the trend is the point."],
      ["Parts of a whole", "Use a stacked bar, and only when you need it. A pie with more than four slices is hard to read."],
      ["One headline number", "Use a large number with a comparison. You may not need a chart."],
    ] },
    subs: [
      { title: "Shape the Message", lessons: ["l1", "l2", "l3"], quiz: [
        ["What should you write before you make a chart?", "The finding, in one sentence", "The chart title only", "A list of colours", "The full report", "The sentence decides the chart, and never the other way round."],
        ["Which visual best shows change over time?", "A line chart", "A pie chart", "A single number", "A 3D chart", "A line chart shows the shape of the trend, which is the point of the claim."],
        ["What should an executive summary begin with?", "The finding", "The method", "The history of the project", "The limits of the data", "Lead with the finding, so that nobody has to read to the end to learn it."],
      ] },
      { title: "Handle Doubt and Pushback", lessons: ["l4", "l5", "l6"], quiz: [
        ["How should you present a number you are not certain about?", "Say what is uncertain and what would settle it", "Hide the doubt", "Add vague warnings to every line", "Leave the number out", "Clear, specific uncertainty builds more trust than false confidence."],
        ["Someone says, \"That doesn't look right.\" What is the best response?", "\"Let me check.\"", "\"It is definitely correct.\"", "\"You are right, it is wrong.\"", "\"Please ask me next month.\"", "Do not defend or concede immediately, and check where people can see you."],
        ["The data cannot answer the question asked. What should you do?", "Offer a smaller question it can answer", "Say \"I can't\" and stop", "Give your best guess and present it as fact", "Change the data", "Naming the smaller question keeps the conversation useful and honest."],
      ] },
    ],
  },
  "course-03-module-10": {
    subs: [
      { title: "Run Your Work", lessons: ["l1", "l2"], quiz: [
        ["What should a short analysis document record?", "The question, source, key decisions and location", "Every formula you tried and how long each one took", "Your working hours", "Only the final chart", "These details let you rerun the work in a few minutes."],
        ["Which work should you document?", "Work you would regret forgetting", "Everything, in full detail", "Nothing, to save time", "Only work that failed", "Document selectively, because recording everything is not realistic."],
        ["What does a visible request queue help with?", "Agreeing on the order of work", "Hiding late requests", "Avoiding new requests", "Working longer hours", "A shared queue turns \"everything is urgent\" into an honest conversation about order."],
      ] },
      { title: "Show Your Work", lessons: ["l3", "l4"], quiz: [
        ["What makes a strong analyst portfolio?", "Three focused case studies", "A list of every query you have written", "Twenty dashboards", "A page of tool logos", "Three case studies that show problem, approach and consequence are stronger than a long list."],
        ["What should each case study state?", "What changed because of the work", "How difficult the tools were", "How many hours it took", "The names of your colleagues", "State the actual consequence as well as the tools you used."],
        ["What is a take-home interview task really testing?", "Your judgement", "Your typing speed", "Your knowledge of shortcuts", "Your design software", "It tests data quality, communication and clear assumptions as well as working code."],
      ] },
    ],
  },
};
