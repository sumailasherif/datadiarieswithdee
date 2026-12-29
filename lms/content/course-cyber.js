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
  "course-cyber-module-02": {
    subs: [
      { title: "Strong Passwords", lessons: ["l1", "l2"], quiz: [
        ["Which password is the strongest choice?", "Four unrelated words that you use nowhere else", "A short word with a capital letter and a symbol", "Your birth year and your surname", "The same strong password on every account", "Length matters more than symbols, and every important account needs its own password."],
        ["When should you change a password?", "When you think it may have leaked", "On the first day of every month", "Whenever you buy a new phone", "Never, whatever happens", "Current advice is to change a password when there is a sign that it has leaked."],
        ["Your password manager does not offer to fill in your bank password. What should you do?", "Check the web address carefully", "Type the password in quickly", "Turn the manager off", "Use a shorter password", "A manager remembers the exact address, so this can be a sign of a fake site."],
      ] },
      { title: "A Second Step and a Way Back", lessons: ["l3", "l4"], quiz: [
        ["Which second step protects you best against a fake login page?", "A passkey", "A code by text message", "A code read out over the phone", "Your date of birth", "A passkey works only on the real site, so there is nothing for a fake page to steal."],
        ["A login code arrives, but you are not signing in. What should you do?", "Share it with nobody and change your password", "Send it to the person who asks for it", "Type it in to make it stop", "Ignore it every time", "Someone may already have your password, so change it on the real site."],
        ["Your phone suddenly has no service, but friends on the same network do. What comes first?", "Call your network from another phone", "Wait until tomorrow", "Buy a new charger", "Post about it on social media", "It may be a SIM swap, and your network can block the number."],
      ] },
    ],
  },
  "course-cyber-module-03": {
    subs: [
      { title: "Spot the Trick", lessons: ["l1", "l2"], quiz: [
        ["Why is good spelling not proof that a message is safe?", "Writing tools help attackers produce clean text", "Real companies never check spelling", "Spelling only matters in emails", "Attackers always write badly", "Look at what the message asks you to do, not at how well it is written."],
        ["Who owns the site at mybank.com.secure-login.net/help?", "secure-login.net", "mybank.com", "help", "com.secure", "The owner is the part just before the first single slash."],
        ["What does the padlock in a browser tell you?", "The connection is private", "The company is honest", "The site is run by your bank", "The page has been checked by the police", "A fake site can have a padlock too."],
      ] },
      { title: "Check It Another Way", lessons: ["l3", "l4"], quiz: [
        ["Your supplier's WhatsApp sends a new payment number. What should you do?", "Call the number you have always used", "Reply in the same chat to ask", "Pay a small amount first", "Pay, because the photo is correct", "A copied photo is easy, so confirm new payment details by a route you already trust."],
        ["Which is a safe second route?", "The number printed on your bank card", "The number in the suspicious message", "The link in the suspicious email", "The caller's offer to transfer you", "Contact details inside the message were put there by the sender."],
        ["You typed your password into a fake page. What comes first?", "Change it on the real site, and anywhere else you used it", "Delete the message and hope", "Wait to see whether anything happens", "Close the browser and forget it", "Acting quickly matters more than being embarrassed."],
      ] },
    ],
  },
  "course-cyber-module-04": {
    subs: [
      { title: "Look After the Device", lessons: ["l1", "l2"], quiz: [
        ["Why should you install updates soon?", "They repair mistakes that attackers know about", "They make the battery bigger", "They delete old photos", "They are required by your network", "Once a repair is public, attackers know about the mistake too."],
        ["A web page says, \"Your phone is infected, update now.\" What should you do?", "Close it and check your phone's own settings", "Tap it quickly", "Enter your password to confirm", "Call the number on the page", "Real updates come from the device's settings or app store."],
        ["Why should you hide message previews on the lock screen?", "A thief could read your login codes", "It makes messages arrive faster", "It saves mobile data", "It stops all spam", "Codes shown on a locked screen can be used without unlocking the phone."],
      ] },
      { title: "Apps and Networks", lessons: ["l3", "l4"], quiz: [
        ["A calculator app asks for your contacts. What is the best answer?", "Refuse, because it does not need them", "Allow it, because it is only a calculator", "Allow it once a week", "Send it only a few contacts", "Ask whether the app needs the permission to do its job."],
        ["A caller asks you to install a screen-sharing app so that they can help. What is most likely?", "It is an attempt to steal from you", "It is normal bank procedure", "It is a free phone check", "It is a system update", "Screen sharing can let a stranger see or control what you do."],
        ["You need to send mobile money while using café Wi-Fi. What is the simplest safe choice?", "Use your own mobile data", "Ask the café for its password", "Use the strongest open network", "Turn the brightness down", "Your own data avoids fake networks and fake login pages."],
      ] },
    ],
  },
  "course-cyber-module-05": {
    subs: [
      { title: "Spot the Scam, Check the Payment", lessons: ["l1", "l2"], quiz: [
        ["Someone calls and says they sent you money by mistake. What should you do?", "Check your own balance, and let the provider handle it", "Send it back straight away", "Give them your PIN so that they can take it", "Send half of it back", "The message may be fake, and the provider has a process for real mistakes."],
        ["What proves that a customer has paid?", "Your own balance, opened on your own phone", "A screenshot", "A forwarded message", "The customer's phone", "Pictures and texts are easy to fake."],
        ["What do most scams ask for in the end?", "Money, a secret or buttons that a stranger dictates", "Your opinion", "A meeting in a public place", "Your favourite colour", "The stories change, but the ending is usually one of these three."],
      ] },
      { title: "Protect and Respond", lessons: ["l3", "l4"], quiz: [
        ["Who needs to know your wallet PIN?", "Nobody except you", "The agent who helps you", "Staff who call from the network", "A close relative", "No real staff member needs your PIN."],
        ["You have just been scammed. What comes first?", "Stop, and contact your provider", "Argue with the thief", "Pay a fee to unlock the money", "Wait for the weekend to pass", "Speed matters, because stolen money is moved on quickly."],
        ["Someone offers to recover your lost money for a fee. What is it likely to be?", "A second scam", "A free government service", "A normal bank charge", "A police officer's duty", "Real authorities do not ask for a fee to recover stolen money."],
      ] },
    ],
  },
  "course-cyber-module-06": {
    subs: [
      { title: "Know It and Copy It", lessons: ["l1", "l2"], quiz: [
        ["What is the safest thing to do with ID scans you no longer need?", "Delete them", "Keep them just in case", "Move them to a chat", "Print extra copies", "Data that you do not keep cannot be stolen."],
        ["Why should you unplug an external drive after a backup?", "Ransomware can lock a connected drive", "It makes the files smaller", "The drive forgets its password", "It uses mobile data", "A drive that stays connected can be damaged by the same attack."],
        ["How do you know that a backup works?", "You restore a file from it", "It has a green tick", "The drive is new", "It was expensive", "Restoring one file is the only real proof."],
      ] },
      { title: "Share It Carefully, Keep the Law", lessons: ["l3", "l4"], quiz: [
        ["Which sharing setting suits a private file?", "Only named people", "Anyone with the link", "Everyone in the organisation", "Public on the web", "A link can be forwarded, and you will not know who opened it."],
        ["You must send a spreadsheet without the phone numbers. What should you do?", "Make a copy and remove the column", "Hide the column", "Make the text white", "Ask people not to look", "Hidden data can be shown again, so remove it from the copy."],
        ["Under Act 843, what must an organisation do after a breach of personal data?", "Notify the Commission and the people affected as soon as reasonably practicable", "Wait a year before telling anyone", "Tell only its own staff", "Delete its website", "Section 31 sets out this duty."],
      ] },
    ],
  },
  "course-cyber-module-07": {
    subs: [
      { title: "Notice and Contain", lessons: ["l1", "l2"], quiz: [
        ["When should you start to write things down?", "As soon as you suspect a problem", "After everything is fixed", "Only if the police ask", "At the end of the month", "Under stress people forget the order of events, so record times from the start."],
        ["What does it mean to contain an incident?", "Stop it from getting worse", "Find out who did it", "Buy a new laptop", "Tell the newspapers", "Close the tap first, and look for the cause afterwards."],
        ["You changed the password on a stolen email account. What else must you check?", "Forwarding rules, recovery details and connected apps", "The colour theme", "The number of unread emails", "The size of your photos", "An attacker may have left another way to return."],
      ] },
      { title: "Recover and Learn", lessons: ["l3", "l4"], quiz: [
        ["What should you do before you restore everything?", "Find and close the way in", "Announce that all is well", "Delete your notes", "Return to the old password", "If the way in stays open, the attacker can return."],
        ["What belongs in a message to affected customers?", "What happened, what was exposed and what they should do", "A guess about who did it", "Only an apology", "A promise that it can never happen again", "Plain facts and a clear next step protect people and keep their trust."],
        ["What is the best result of the review afterwards?", "One change, with a person and a date", "A long list of people to blame", "A decision to forget it", "A promise to be careful", "Fix the gap instead of blaming the person."],
      ] },
    ],
  },
  "course-cyber-module-08": {
    subs: [
      { title: "People and Access", lessons: ["l1", "l2"], quiz: [
        ["An assistant leaves on friendly terms. When should their access end?", "The same day", "When someone remembers", "After a month", "Only if there is a problem", "Do it for everyone on the day they leave, so that it is never personal."],
        ["What is the main problem with one shared login?", "You cannot tell who did what", "It is always slower", "It uses more electricity", "Customers can see it", "Separate logins show who acted, and let you remove one person."],
        ["Which payments should need two people?", "Large ones, and changes to a supplier's account", "Every small purchase", "Only payments made at night", "None, if the owner is busy", "A second person helps to catch both mistakes and tricks."],
      ] },
      { title: "Rules and Records", lessons: ["l3", "l4"], quiz: [
        ["Which rule can be checked?", "Two-step login is on for the shop email", "Be careful with passwords", "Staff should behave responsibly", "Think about security", "For every rule, ask how you would know that it is true."],
        ["What should never appear in your security record?", "Passwords and PINs", "Dates", "Names of accounts", "What you did", "A record with passwords in it would help a thief."],
        ["What makes a monthly check work?", "A fixed time and a named person", "Expensive software", "Checking only after a problem", "Reading staff's private messages", "A regular check finds small problems before they grow."],
      ] },
    ],
  },
};
