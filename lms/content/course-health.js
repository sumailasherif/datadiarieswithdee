/* Sub-modules and Knowledge Checks for AI in Health. The format is explained in course-01.js. */
export default {
  "course-health-module-01": {
    subs: [
      { title: "Know the Tool", lessons: ["l1", "l2"], quiz: [
        ["A tool scores how likely a patient is to miss an appointment. Which kind of AI is it?", "Predictive", "Rules-based", "Generative", "None of these", "It learned a pattern from past visits and gives a score, not a fact."],
        ["What is a hallucination?", "Something false that the tool states with confidence", "A picture made by a computer", "A slow internet connection", "A question that the tool refuses to answer", "The false parts are written in the same calm style as the true ones."],
        ["What is automation bias?", "People stop checking because the machine is usually right", "A machine prefers one brand", "People refuse to use any machine", "A tool works only during the day", "Tools that are often right make their mistakes harder to notice."],
      ] },
      { title: "Choose the Task", lessons: ["l3", "l4"], quiz: [
        ["Which task is suitable for a general chat tool?", "Drafting a notice about new visiting hours", "Choosing a medicine for a child", "Deciding which patient is seen first", "Explaining a real patient's test result", "A mistake in the notice is easy to see and does little harm."],
        ["What should you ask first about any task?", "What is the worst result if it is wrong?", "How new is the tool?", "How long is the answer?", "Who else is using it?", "The effect of a mistake matters more than how clever the tool is."],
        ["What makes a good first task?", "It is easy to check and does little harm", "It is hard to check but saves a lot of time", "It uses real patient notes", "It affects a treatment", "You must be able to judge the result before anybody uses it."],
      ] },
    ],
  },
  "course-health-module-02": {
    subs: [
      { title: "Why It Is Special", lessons: ["l1", "l2"], quiz: [
        ["Why does health data need extra care?", "Once it is known, nobody can take it back", "It takes up more storage", "It is always written by hand", "It changes every day", "You can replace a bank card, but not a private health history."],
        ["A register has an empty temperature. What does it mean?", "We do not know the temperature", "The temperature was zero", "The patient was healthy", "The visit did not happen", "Missing is not zero. Filling it with 0 would change the average."],
        ["Which detail could identify a person without a name?", "Age, small town and date of visit together", "The word \"clinic\"", "The colour of the register", "The number of pages", "A combination of small details can point to one person."],
      ] },
      { title: "Clean and Protect", lessons: ["l3", "l4"], quiz: [
        ["The register shows an age of 340. What should you do?", "Mark it \"check\" and ask the clinic", "Change it to 34", "Change it to 40", "Delete the whole register", "Probably is not enough. A guess becomes a fact that somebody relies on."],
        ["What does a change log show?", "What was changed, from what, to what, and why", "Who has the best handwriting", "The price of the software", "The weather on the day", "Another person should be able to follow every change back to the original."],
        ["Which request is safe for a public AI tool?", "\"Write a reminder template with blanks for the name and date\"", "\"Write a reminder to Abena M., folder 2231\"", "\"Summarise these ten patient notes\"", "\"Here is our ward register. Tidy it up\"", "A template with blanks gives you the help without sharing anybody's details."],
      ] },
    ],
  },
  "course-health-module-03": {
    subs: [
      { title: "Break It Down and Check", lessons: ["l1", "l2"], quiz: [
        ["What is a claim?", "One statement that can be true or false", "A long paragraph", "A picture in a leaflet", "A polite question", "A list of claims is much easier to check than smooth text."],
        ["Which claims should you check first?", "Numbers, strong words, instructions and references", "The shortest ones", "The ones that you agree with", "The ones at the end", "These do the most harm when they are wrong, and they are easy to invent."],
        ["You ask the same chat tool, \"Are you sure?\" Is that a check?", "No, you must compare it with a trusted source", "Yes, if it says yes", "Yes, if you ask twice", "Yes, if it apologises", "The tool may apologise and give you a new wrong answer."],
      ] },
      { title: "Judge and Decide", lessons: ["l3", "l4"], quiz: [
        ["Fifty of 1,000 people are ill. A tool says \"no\" to everybody. How accurate is it?", "95%, and it finds nobody", "50%, and it finds half", "5%, and it finds everybody", "0%, and it is always wrong", "It is right about the 950 healthy people and misses all 50 who are ill."],
        ["A screening tool flags a person. What does that mean?", "There is a reason to test", "The person is certainly ill", "The person needs treatment today", "The person has recovered", "A flag is not a diagnosis. Many flagged people may be healthy."],
        ["You cannot find a source for one claim in a leaflet. What should you do?", "Leave the claim out", "Keep it, because it sounds right", "Make the letters smaller", "Ask the tool to say it more strongly", "\"Not found\" means unsupported, so do not use it."],
      ] },
    ],
  },
  "course-health-module-04": {
    subs: [
      { title: "Where Unfairness Hides", lessons: ["l1", "l2"], quiz: [
        ["Why did the American hospital tool treat Black patients unfairly?", "It used past spending to guess who was ill", "It was switched off at night", "It could not read English", "It used too much electricity", "Less had been spent on equally ill Black patients, so they looked healthier than they were."],
        ["A tool finds 18 of 30 ill rural patients. What share does it miss?", "40%", "18%", "30%", "60%", "It misses 12 of 30, and 12 ÷ 30 is 40%."],
        ["Why should you split results by group?", "A good total can hide a group that is failed", "It makes the table longer", "Totals are always wrong", "Small groups never matter", "The total mostly describes the largest group."],
      ] },
      { title: "Who Is Missing", lessons: ["l3", "l4"], quiz: [
        ["You delete every incomplete row. What can go wrong?", "One group may almost disappear", "The file becomes too large", "The dates change", "Nothing, because the table looks clean", "If rural rows have more gaps, deleting them removes rural patients."],
        ["A tool writes smooth Twi. What does that prove?", "Only that it is fluent, not that it is correct", "That a doctor checked it", "That it is safe for patients", "That it understands Ghana's health system", "A fluent speaker must check the meaning, and a qualified person must approve health information."],
        ["How does the \"there and back\" test work?", "A fluent speaker says the translation back in English", "You run the tool twice at night", "You translate it into five languages", "You ask the tool to mark itself", "If the meaning has changed on the way back, the translation is not safe."],
      ] },
    ],
  },
  "course-health-module-05": {
    subs: [
      { title: "Law and Principles", lessons: ["l1", "l2"], quiz: [
        ["What does section 41 of Act 843 let a person do?", "Object to serious decisions made only by machines", "Use any AI tool without rules", "See other people's records", "Avoid every kind of decision", "The person can also ask for a decision to be considered again. There are exceptions."],
        ["Patients gave their data for care. Can it be used to train a tool?", "Not automatically, because that is a different purpose", "Yes, always", "Yes, if the tool is free", "Yes, if nobody asks", "Data collected for one purpose is not free for another."],
        ["How should you use the WHO's six principles?", "Turn each one into a question for the team", "Print them and forget them", "Use them instead of the law", "Show them only to suppliers", "A question in a meeting changes more than a poster on a wall."],
      ] },
      { title: "Responsibility in Practice", lessons: ["l3", "l4"], quiz: [
        ["Someone must approve 200 summaries in an hour. What kind of check is this?", "A rubber stamp", "A careful review", "A laboratory test", "A legal requirement", "A real check needs time, training and permission to say no."],
        ["What must you know before a tool starts?", "Who can stop it, and how", "Who has the newest phone", "How famous the supplier is", "How many pages the manual has", "If something goes wrong, there is no time to find out."],
        ["The answer to the data question is \"we do not know\". What next?", "Stop until you know", "Start, and find out later", "Ask the tool", "Skip the question", "For care and data, not knowing means that you stop."],
      ] },
    ],
  },
};
