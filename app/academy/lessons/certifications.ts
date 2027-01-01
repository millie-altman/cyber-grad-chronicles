import type { AcademyModule } from "../academyData";

export const certifications: AcademyModule = {
  slug: "certifications",
  number: "08",
  title: "Certifications",
  description: "Choose certifications with purpose, study in a way that fits your real life, and keep what you earn.",
  image: "/images/academy/academy-certifications.png",
  lessons: [
    {
      slug: "what-certifications-can-do",
      title: "What Certifications Can—and Cannot—Do",
      introduction: "Certifications are part of my story, and they didn't hand me a job. In this lesson, you'll learn what to expect from one before you spend your money.",
      sections: [
        {
          title: "What they do well",
          body: [
            "A good certification gives you an organized path through a big subject. It teaches you the vocabulary, gives you a goal, and shows that you passed an assessment. Some employers and government roles ask for specific ones, so they can also help you get past the first filter.",
            "They can be especially helpful if you're changing careers and wondering what to learn first.",
          ],
        },
        {
          title: "What they can't do",
          body: [
            "A certification shows that you understand certain concepts. It doesn't show how you investigate a strange log or explain a problem to a worried coworker. Experience and projects do that.",
            "I hold several, and I still sent out hundreds of applications before someone said yes. I'm not telling you this to discourage you. I'd just rather you hear it from me now than wonder later what you did wrong.",
          ],
        },
        {
          title: "Pair each one with proof",
          body: [
            "Instead of collecting the next certificate right away, use the last one. Studying logs? Investigate some in a lab. Studying access control? Design roles for a pretend company and write about your choices.",
          ],
          tips: [
            "Check real postings for the role you want before you choose.",
            "Add up the full cost: exam, materials, a possible retake, and renewal.",
            "Look for funding. Military spouses may qualify for programs such as the SpouseWorks Scholarship (formerly MyCAA).",
            "Describe your credentials exactly as they are.",
          ],
        },
      ],
      keyTerms: [
        { term: "Certification", definition: "A credential showing that you passed a defined assessment." },
        { term: "Certificate program", definition: "A course or series that awards a certificate when you complete it." },
        { term: "Exam objectives", definition: "The official list of topics an exam covers." },
      ],
      keyTakeaways: "A certification can open a door, and your skills carry you through it. Choose one for a reason, then build something with what you learned.",
      takeaway: "Finish this sentence before you pay for anything: “This certification will help me ______, and I'll show what I learned by ______.”",
    },
    {
      slug: "choose-your-first-certification",
      title: "Choose Your First Certification",
      introduction: "The list of certifications is long, and everyone online has an opinion. In this lesson, you'll compare common starting points and choose based on your own goal.",
      sections: [
        {
          title: "Three common starting points",
          body: [
            "The Google Cybersecurity Certificate on Coursera is a beginner program that expects no prior experience. It moves through security foundations, risk, networks, Linux, SQL, detection, and Python, with practice along the way. It's a certificate program, so you finish coursework rather than sit one supervised exam.",
            "ISC2's Certified in Cybersecurity, or CC, is an entry-level certification with an exam. CompTIA Security+ covers more ground and appears in many job postings. CompTIA recommends some hands-on experience first, but it isn't required.",
          ],
        },
        {
          title: "A note on Security+ versions",
          body: [
            "Exams get updated. CompTIA launched the newest Security+ exam, SY0-801, on November 17, 2026. The previous version, SY0-701, is scheduled to retire on June 11, 2027 for the English exam. Both lead to the same Security+ certification.",
            "If you're already deep into SY0-701 materials and can test before then, finishing may make sense. If you're just starting, compare your timeline with that date and consider the newer version. Confirm the current details with CompTIA before you buy a book or a voucher.",
          ],
        },
        {
          title: "Match it to your situation",
          body: [
            "Brand new and unsure whether you'll like this? Begin with something low-cost and hands-on. Applying to jobs that name Security+? Go toward that. Working in networking or support already? A networking certification may help you more right now.",
            "I've earned the Google certificate, Security+, and CySA+. That worked for me, but my list isn't your assignment.",
          ],
          tips: [
            "Search 20 postings in your area or for remote roles, and count which certifications appear.",
            "Read the official exam objectives before you decide.",
            "Ask about student, military, or employer discounts.",
            "Choose one. You can always choose another later.",
          ],
        },
      ],
      keyTerms: [
        { term: "Entry-level certification", definition: "A credential designed for people who are new to a field." },
        { term: "Exam version", definition: "The code that identifies which set of objectives you'll be tested on." },
        { term: "Voucher", definition: "A prepaid code used to register for an exam." },
      ],
      keyTakeaways: "The right first certification is the one that fits your goal, your budget, and your season of life. Pick one and begin.",
      takeaway: "Compare two certifications in a small table: cost, prerequisites, renewal, and how often they appear in postings you'd apply for.",
      sources: [
        { label: "Google Cybersecurity Certificate on Coursera", url: "https://www.coursera.org/professional-certificates/google-cybersecurity" },
        { label: "ISC2: Certified in Cybersecurity", url: "https://www.isc2.org/certifications/cc" },
        { label: "CompTIA Security+", url: "https://www.comptia.org/en-us/certifications/security/" },
      ],
    },
    {
      slug: "make-a-study-plan",
      title: "Make a Sustainable Study Plan",
      introduction: "The best study plan is one you can still follow during a hard week. In this lesson, you'll build a plan that makes room for your actual life.",
      sections: [
        {
          title: "Start with the official objectives",
          body: [
            "Download the exam objectives and mark each topic green, yellow, or red: I can explain this, I've seen this, or this is new. Now you know where your time should go.",
            "Many exams also publish how much each domain counts. A topic that's worth more and still red deserves the first spot on your calendar.",
          ],
        },
        {
          title: "Small sessions, often",
          body: [
            "Short, regular sessions usually help you remember more than one long weekend of cramming. This is called spaced practice. Close the book and explain the idea from memory, too. If you get stuck, you've found what to review.",
            "Try a simple rhythm. On day one, learn a topic. On day two, practice it. On day three, teach it to a friend, a pet, or an empty kitchen.",
          ],
        },
        {
          title: "Plan for life to happen",
          body: [
            "Kids get sick. Orders change. Some weeks, you're just tired. Leave one open session each week so that missing a day doesn't knock over the whole plan.",
            "Rest isn't the opposite of progress. It's part of how you learn. You can be disciplined without being hard on yourself.",
          ],
          tips: [
            "Book study time on your calendar like an appointment.",
            "Choose one main resource and one backup, not seven.",
            "Pick an exam date once most topics are yellow or green.",
            "Protect your sleep, especially the night before.",
          ],
        },
      ],
      keyTerms: [
        { term: "Spaced practice", definition: "Spreading study sessions out over time to improve memory." },
        { term: "Active recall", definition: "Remembering information without looking at it first." },
        { term: "Domain weight", definition: "The share of an exam that covers a particular area." },
      ],
      keyTakeaways: "Consistency beats intensity. Study what you don't know yet, test your memory, and leave room to be human.",
      takeaway: "Schedule three 25-minute sessions this week: learn one topic, practice it, then explain it from memory. Leave one open slot for catching up.",
    },
    {
      slug: "turn-objectives-into-practice",
      title: "Turn Study Objectives into Practice",
      introduction: "Recognizing a word on a flash card and using the idea are two different skills. In this lesson, you'll turn an exam objective into something you can do.",
      sections: [
        {
          title: "Look at the verb",
          body: [
            "Exam objectives usually begin with a verb, and it tells you what's expected. “Explain” means you can describe it in your own words. “Compare” means you know how two things differ and when you'd choose each. “Given a scenario” means you'll have to apply it.",
            "If the objective says “compare” and you've only memorized definitions, you're halfway there.",
          ],
        },
        {
          title: "Make a ten-minute exercise",
          body: [
            "You don't need an expensive lab for every topic. Access control? Sketch who can do what in a pretend clinic. Networking? Draw the path of a web request. Incident response? Write a playbook for a lost laptop. Hashing? Hash a file, change one character, and hash it again.",
            "Keep it small enough to finish. A completed ten-minute exercise teaches you more than an ambitious lab you never start.",
          ],
        },
        {
          title: "Explain it back",
          body: [
            "When you're done, answer three questions without your notes. What did I do? Why did it work? When wouldn't it work?",
            "The last one is where the learning gets deeper. These short explanations can also grow into portfolio pieces, so save them.",
          ],
          tips: [
            "Write the objective, the exercise, and any open questions in one place.",
            "Practice only on systems you own or are allowed to use.",
            "Following a walkthrough is fine. Afterward, try it again without one.",
          ],
        },
      ],
      keyTerms: [
        { term: "Learning objective", definition: "A statement of what you should be able to do after studying." },
        { term: "Performance-based question", definition: "An exam question that asks you to complete a task or solve a problem." },
        { term: "Walkthrough", definition: "A step-by-step guide to completing an exercise." },
      ],
      keyTakeaways: "Let the verb tell you how deep to go, then do something small with the idea. If you can explain when it wouldn't work, you understand it.",
      takeaway: "Choose one objective from your exam. Write a ten-minute exercise for it, do it, and answer the three questions.",
    },
    {
      slug: "review-practice-questions",
      title: "Learn from Practice Questions",
      introduction: "A practice score can lift you up or ruin your evening. In this lesson, you'll learn to treat it as information and find out what it's trying to tell you.",
      sections: [
        {
          title: "Every miss has a reason",
          body: [
            "Before you read the explanation, write down why you chose your answer. Then name the type of mistake. Maybe you didn't know the concept. Maybe you missed a word like “first” or “best.” Maybe you rushed, or you knew two terms and mixed them up.",
            "Each type has a different fix. More studying won't help if the problem was reading too fast.",
          ],
        },
        {
          title: "Study the wrong answers, too",
          body: [
            "Try this one: a company wants to restore files after a ransomware attack. What helps most, a firewall, a tested backup, or a password policy? The tested backup. But stop and ask when the others would be right. A firewall filters traffic. A password policy strengthens sign-ins.",
            "One question just reviewed three topics. Check the ones you guessed correctly as well. A lucky guess is still a gap.",
          ],
        },
        {
          title: "Know what a score means",
          body: [
            "Seeing the same questions over and over can raise your score without improving your understanding. Use a variety of sources, and mix in labs and explanations from memory.",
            "Stay away from “brain dumps,” which are collections of leaked exam questions. Using them breaks exam rules and can cost you the certification. It also leaves you unprepared for the work, and you deserve better than that.",
          ],
          tips: [
            "Keep an error log with the topic, your reasoning, and the fix.",
            "Try a missed topic again a few days later.",
            "Take at least one full, timed practice test.",
            "Look at the trend, not one bad night.",
          ],
        },
      ],
      keyTerms: [
        { term: "Distractor", definition: "A believable wrong answer on a multiple-choice question." },
        { term: "Error log", definition: "A record of missed questions and what they taught you." },
        { term: "Brain dump", definition: "Leaked exam content that violates testing rules." },
      ],
      keyTakeaways: "A wrong answer is a map to what comes next. Find the reason, fix that, and let the score be feedback rather than a verdict.",
      takeaway: "Take five practice questions. For each one, write why the right answer is right and when one of the wrong answers would be right.",
    },
    {
      slug: "exam-day-with-confidence",
      title: "Exam Day with a Little More Calm",
      introduction: "You've studied. Now your brain would like to forget everything in the parking lot. In this lesson, you'll make a simple plan for the day so nerves have less to work with.",
      sections: [
        {
          title: "The day before",
          body: [
            "Confirm the time, time zone, location, and accepted identification. If you're testing online, run the system check on the same computer and network, and clear your desk according to the provider's rules.",
            "Then review lightly and stop. One more late chapter rarely helps as much as sleep does. If you need testing accommodations, request them well before you schedule, because approval can take time.",
          ],
        },
        {
          title: "During the exam",
          body: [
            "Read the last line of the question first, so you know what it's asking. Look for words like “first,” “best,” “most,” and “not.” Remove the answers you know are wrong, then choose from what's left.",
            "If a question is eating your time, mark it and move on if the exam allows. Some adaptive exams don't let you go back, so learn the format ahead of time. Performance-based questions often take longer, and some people save them for the end.",
          ],
        },
        {
          title: "Either way, you're okay",
          body: [
            "If your mind goes blank, put your feet on the floor and take one slow breath. Answer an easier question to get moving again.",
            "If you pass, celebrate before you ask yourself what's next. If you don't, write down the topics that felt shaky while they're fresh, and check the retake policy. It's disappointing, and it's also a very detailed study guide. You can be proud of the work and sad about the result at the same time.",
          ],
          tips: [
            "Bring accepted ID that matches your registration.",
            "Arrive or sign in early.",
            "Eat something and bring a layer.",
            "Plan something nice for afterward, whatever the score.",
          ],
        },
      ],
      keyTerms: [
        { term: "Adaptive exam", definition: "An exam that adjusts its questions based on your answers." },
        { term: "Proctor", definition: "The person who supervises an exam, in person or online." },
        { term: "Retake policy", definition: "The rules for when and how you can take an exam again." },
      ],
      keyTakeaways: "Take care of the details early so you can save your energy for the questions. One exam measures one day, not your future.",
      takeaway: "Make a one-page exam-day checklist with your ID, time, location, format, and one thing you'll do for yourself afterward.",
    },
    {
      slug: "keep-your-certification-current",
      title: "Keep Your Certification Current",
      introduction: "Passing is a big moment, and then the clock starts quietly. In this lesson, you'll learn how renewal works so an expiration date never surprises you.",
      sections: [
        {
          title: "Why certifications expire",
          body: [
            "Security changes, so many certifications ask you to show that you're keeping up. You usually earn credits by continuing to learn. Depending on the organization, they may be called continuing education units, or CEUs, or continuing professional education credits, or CPEs.",
            "Certificate programs can be different. Some, like a course certificate, may not expire at all. Check the rules for each one you hold.",
          ],
        },
        {
          title: "An example: CompTIA",
          body: [
            "CompTIA certifications that renew run on a three-year cycle. As of December 2026, Security+ asks for 50 CEUs in that time, and CySA+ asks for 60. There are also fees to plan for.",
            "Earning a higher-level certification can sometimes renew a lower one, so look at that before you collect credits you don't need. Requirements change, so confirm yours in your certification account.",
          ],
        },
        {
          title: "Let your regular learning count",
          body: [
            "You may already be doing qualifying activities. Training courses, webinars, conferences, teaching, and college classes can count when they relate to the exam's topics.",
            "Fifty credits in the last month sounds awful. Over three years, it's less than an hour and a half a month. Submit them as you go, and future you gets to relax.",
          ],
          tips: [
            "Put the expiration date on your calendar with a six-month reminder.",
            "Save proof right away: certificates, agendas, and dates.",
            "Set aside a little money for renewal fees.",
            "Let one go if it no longer serves your goals. You're allowed to.",
          ],
        },
      ],
      keyTerms: [
        { term: "CEU", definition: "Continuing education unit: a credit used to renew certain certifications." },
        { term: "CPE", definition: "Continuing professional education: the term some organizations use for renewal credits." },
        { term: "Renewal cycle", definition: "The period you have to meet renewal requirements." },
      ],
      keyTakeaways: "Renewal is easy to manage in small pieces and stressful at the last minute. Track it lightly, and let it support the learning you'd do anyway.",
      takeaway: "Look up the renewal rules for one certification you have or want. Write down the cycle, the credits, and the cost.",
      sources: [{ label: "CompTIA: Earn continuing education units", url: "https://www.comptia.org/en-us/resources/ce/learn/earn-continuing-education-units-ceus/" }],
    },
  ],
};
