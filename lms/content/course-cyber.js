/* Sub-modules and Knowledge Checks for the Cyber Security course. The format is explained in course-01.js. */
export default {
  "course-cyber-module-01": {
    subs: [
      { title: "Why Attackers Choose People", lessons: ["l1", "l2"], quiz: [
        ["How do most attackers find their victims?", "They send the same attack to thousands of people", "They research one rich person at a time", "They choose only large companies", "They wait for victims to contact them", "Attacks usually go to many people at once, so having little money does not protect you."],
        ["Which two things should you protect first?", "Your email and phone number", "Your photos and music", "Your browser history and bookmarks", "Your games and wallpapers", "Your email and phone number give access to most of your other accounts."],
        ["Why do attackers often target people instead of technology?", "It is the cheaper and easier route", "It is always legal", "Technology has no weaknesses", "People have more storage", "Persuading a tired person takes one believable phone call, while breaking strong protection takes skill and time."],
      ] },
      { title: "Map Your Own Risk", lessons: ["l3", "l4"], quiz: [
        ["A password leaks from one site and is tried on your email. Which way in is this?", "Reused", "Unpatched", "Exposed", "Inside", "Using one password in several places lets a single leak open other accounts."],
        ["Which three questions build a threat model?", "What do I have, who might misuse it, what happens then?", "What does it cost, who sells it, where is it?", "Who am I, where am I, what time is it?", "Which app, which phone, which network?", "A threat model lists what you need to protect and what could go wrong."],
        ["Which risks should you fix first?", "Serious and likely", "Minor and unlikely", "Minor but likely", "Serious but unlikely", "Fix serious and likely risks this week, and plan the rest."],
      ] },
    ],
  },
};
