import type { AcademyModule } from "../academyData";

export const careers: AcademyModule = {
  slug: "careers",
  number: "07",
  title: "Careers",
  description: "Explore security roles, try the tools analysts use, and build proof of your skills before anyone gives you the title.",
  image: "/images/academy/careers-academy.png",
  lessons: [
    {
      slug: "cybersecurity-career-paths",
      title: "Cybersecurity Career Paths",
      introduction: "There isn't one door into cybersecurity, and there isn't one kind of person who belongs here. In this lesson, you'll explore common roles and find a starting point that fits you.",
      sections: [
        {
          title: "Many jobs, one mission",
          body: [
            "Security analysts, often working in a security operations center, or SOC, monitor alerts and investigate. Governance, risk, and compliance specialists connect rules to real decisions. Threat intelligence analysts study adversaries. Engineers build and maintain defenses. Incident responders step in when something goes wrong.",
            "Titles vary a lot between companies. Read the responsibilities, not just the name at the top.",
          ],
        },
        {
          title: "The path may bend",
          body: [
            "I pictured my first technology job as something directly in cybersecurity. After hundreds of applications, the door that opened was IT operations in Fairbanks. At first glance, it looked like a detour.",
            "It turned out to be a foundation. I learned how devices, vendors, budgets, and people fit together, and you can't protect an environment you don't understand. Help desk, systems administration, networking, and compliance can all lead toward security.",
          ],
        },
        {
          title: "You aren't starting from zero",
          body: [
            "Entry-level postings often ask for experience, and that's frustrating. I won't tell you that hard work guarantees an offer, because plenty of people are already working hard.",
            "What you can do is translate what you have. Retail teaches de-escalation. Teaching builds clear communication. Military spouse life teaches you to rebuild and adapt. Be accurate, and don't minimize it.",
          ],
          tips: [
            "Pick one role to research before you try to learn everything.",
            "Compare several postings and look for repeated skills.",
            "Include adjacent IT roles in your search.",
            "Notice what you enjoy. It's useful information.",
          ],
        },
      ],
      keyTerms: [
        { term: "SOC", definition: "Security operations center: a team that monitors for and responds to security events." },
        { term: "GRC", definition: "Governance, risk, and compliance." },
        { term: "Transferable skills", definition: "Skills from one area of life or work that apply in another." },
      ],
      keyTakeaways: "Cybersecurity has room for investigators, builders, writers, and organizers. Your path doesn't have to be straight to count.",
      takeaway: "Save three postings for one role. Highlight the skills that appear in all three, then mark the ones you already have.",
    },
    {
      slug: "build-a-safe-home-lab",
      title: "Build a Safe Beginner Lab",
      introduction: "Reading helps, but cybersecurity made much more sense to me once I could test it, break it, and try again. In this lesson, you'll plan a small lab that's safe and legal.",
      sections: [
        {
          title: "Start smaller than you think",
          body: [
            "A home lab is a practice space for systems you own or have permission to use. You don't need a rack of servers. One computer and a free virtual machine are enough to begin.",
            "A virtual machine, or VM, is a computer that runs inside your computer. You can take a snapshot, change something, break it completely, and go back. If your laptop can't handle that, browser-based platforms like TryHackMe work well.",
          ],
        },
        {
          title: "Set your boundaries first",
          body: [
            "Curiosity is not permission. Never scan or test a system you don't own unless you have explicit authorization, even if you mean well.",
            "Keep intentionally vulnerable machines on an isolated virtual network, away from the internet and your family's devices. Use made-up data. Then write the boundary down as the first line of your notes.",
          ],
        },
        {
          title: "Your first project",
          body: [
            "Try this one. Install a Linux VM, take a snapshot, create a second user, and fail to log in a few times on purpose. Then find those failures in the logs. You just generated evidence and investigated it.",
            "Things will go wrong. Broken code, confusing errors, and messy setups have all taught me something. Failure is still evidence, so write that down, too.",
          ],
          tips: [
            "Give each session one goal.",
            "Take a snapshot before every big change.",
            "Record what you expected and what happened.",
            "Remove passwords and personal details before publishing.",
          ],
        },
      ],
      keyTerms: [
        { term: "Virtual machine", definition: "A software-based computer that runs inside a physical one." },
        { term: "Snapshot", definition: "A saved state of a virtual machine that you can return to." },
        { term: "Isolated network", definition: "A network kept separate from other devices and the internet." },
      ],
      keyTakeaways: "A useful lab is small, isolated, and documented. You don't need perfect equipment. You need a question and a safe place to explore it.",
      takeaway: "Write a one-page lab plan: the system you'll use, one learning goal, your safety boundary, and what evidence you'll capture.",
    },
    {
      slug: "linux-command-line-basics",
      title: "Your First Linux Commands",
      introduction: "A blinking cursor can be intimidating. In this lesson, you'll learn a handful of Linux commands and use them to answer a real security question.",
      sections: [
        {
          title: "Why analysts use Linux",
          body: [
            "Linux is an open-source operating system that runs many of the world's servers and security tools. Analysts often use the command line, a text-based way to give a computer instructions, to look at logs and manage files.",
            "You don't need to memorize hundreds of commands. Start with a few, and look up the rest. Everybody does.",
          ],
        },
        {
          title: "Find your way around",
          body: [
            "Each line below is one command. The words after the # are notes for you, and the computer ignores them.",
          ],
          code: "pwd                  # Where am I?\nls -l                # What's here, and who can use it?\ncd logs              # Move into the logs folder\nhead auth.txt        # Show the first 10 lines of a file\nman ls               # Open the manual for a command (press q to quit)",
        },
        {
          title: "Ask a security question",
          body: [
            "Let's find failed logins. The grep command searches a file for text. The pipe, written as |, sends the result of one command into the next. Here, wc -l counts the lines.",
            "In two short lines, you searched a file and measured what you found. That's the beginning of an investigation.",
          ],
          code: "grep \"FAIL\" auth.txt           # Show every line with FAIL\ngrep \"FAIL\" auth.txt | wc -l   # Count them",
        },
        {
          title: "Read permissions",
          body: [
            "When you run ls -l, you'll see something like -rw-r-----. After the first character, read it in groups of three: the owner, the group, and everyone else. The letters mean read, write, and execute, and a dash means no.",
            "So in this example, the owner can read and write, the group can read, and everyone else gets nothing. That's authorization, written in ten characters.",
          ],
          tips: [
            "Practice in a VM or browser-based lab.",
            "Read a command fully before you press Enter.",
            "Be careful with sudo and rm. Linux won't always ask if you're sure.",
          ],
        },
      ],
      keyTerms: [
        { term: "Command line", definition: "A text-based way to interact with a computer." },
        { term: "Shell", definition: "The program that interprets the commands you type. Bash is a common one." },
        { term: "sudo", definition: "A command that runs another command with elevated permissions." },
      ],
      keyTakeaways: "The command line is a conversation. Learn to ask where you are, what's here, and what's in this file, and you can already begin investigating.",
      takeaway: "In a practice environment, create a text file with five made-up login lines. Use grep to find the failures and count them.",
    },
    {
      slug: "sql-for-security-beginners",
      title: "Ask Better Questions with SQL",
      introduction: "SQL reads a lot like a sentence. In this lesson, you'll write a few queries and see how analysts use them to find what doesn't belong.",
      sections: [
        {
          title: "What SQL does",
          body: [
            "SQL, or Structured Query Language, is a language for asking questions of a database. A relational database stores information in tables, a bit like connected spreadsheets. A request for information is called a query.",
            "Imagine a table called log_in_attempts with a row for every login. It has columns for the username, date, time, country, and whether the login was successful.",
          ],
        },
        {
          title: "Your first query",
          body: [
            "SELECT names the columns you want. FROM names the table. WHERE filters the rows. Read it out loud: “Show me the username, date, and time from log_in_attempts where success is false.”",
          ],
          code: "SELECT username, login_date, login_time\nFROM log_in_attempts\nWHERE success = FALSE;",
        },
        {
          title: "Narrow it down",
          body: [
            "Now let's say the office closes at 6:00 p.m. You want failed logins after hours, grouped by user, with the highest counts first. AND requires both conditions. COUNT adds up the rows for each person.",
            "If one name appears 40 times, you've found something to look into. You haven't found an attacker yet. It could be a forgotten password on a scheduled task.",
          ],
          code: "SELECT username, COUNT(*) AS failures\nFROM log_in_attempts\nWHERE success = FALSE\n  AND login_time > '18:00'\nGROUP BY username\nORDER BY failures DESC;",
          tips: [
            "Say your question in plain English before you write the query.",
            "Start broad, check the result, then add one filter at a time.",
            "Practice with SELECT, which reads data without changing it.",
            "Details vary slightly between database systems.",
          ],
        },
      ],
      keyTerms: [
        { term: "SQL", definition: "A language used to request and work with information in a database." },
        { term: "Query", definition: "A question you ask a database." },
        { term: "Filter", definition: "A condition that limits which rows are returned." },
      ],
      keyTakeaways: "SQL rewards clear questions. Once you can say what you're looking for in one sentence, you're halfway to the query.",
      takeaway: "Write a query that finds successful logins after 6:00 p.m. Then write one innocent reason someone might appear in the results.",
    },
    {
      slug: "python-for-security-beginners",
      title: "Automate a Small Task with Python",
      introduction: "Python gives you a way to hand off repetitive work. In this lesson, you'll read a short script line by line, and I'll share a mistake from one of mine.",
      sections: [
        {
          title: "Why automate?",
          body: [
            "Automation means letting a computer handle the steps you'd otherwise repeat by hand. If you check the same thing 50 times a day, a script can check it the same way every time.",
            "Automation shouldn't replace your judgment. It should give you more room to use it.",
          ],
        },
        {
          title: "Read before you write",
          body: [
            "This script counts failed logins for each user and points out anyone with three or more. A list holds the made-up data. A dictionary keeps the counts. The for loop repeats the indented lines for each item, and the if statement makes a decision.",
          ],
          code: "failed_logins = [\"dana\", \"sam\", \"dana\", \"lee\", \"dana\"]\ncounts = {}\n\nfor user in failed_logins:\n    counts[user] = counts.get(user, 0) + 1\n\nfor user, total in counts.items():\n    if total >= 3:\n        print(f\"Review {user}: {total} failed logins\")\n\n# Output: Review dana: 3 failed logins",
        },
        {
          title: "Learn from my bug",
          body: [
            "I built a tool that scores suspicious URLs. One check looked for link shorteners, including t.co. When I tested it, it flagged microsoft.com as a shortener.",
            "Can you see why? The letters t.co are inside microsoft.com. My script was looking for matching text anywhere, when it needed to compare the whole hostname. The code ran without an error and was still wrong, so I documented it along with the fix it needed.",
          ],
          code: "print(\"t.co\" in \"microsoft.com\")   # True:  too loose\nprint(\"microsoft.com\" == \"t.co\")   # False: compares the whole name",
          tips: [
            "Test with input that should pass, not only input that should fail.",
            "Use clear names like failed_logins instead of x.",
            "Add comments that explain why.",
            "Publish known limitations with your project. It shows good judgment.",
          ],
        },
      ],
      keyTerms: [
        { term: "Automation", definition: "Letting a computer handle steps you'd otherwise repeat by hand." },
        { term: "Loop", definition: "Code that repeats a set of instructions." },
        { term: "Debugging", definition: "Finding and fixing errors in code." },
      ],
      keyTakeaways: "Start with a small, boring task. Test it with normal data as well as suspicious data, and let your mistakes become part of the lesson.",
      takeaway: "Copy the login script into a free Python environment. Change the threshold to 2, add three names, and predict the output before you run it.",
    },
    {
      slug: "write-a-security-project-case-study",
      title: "Write a Security Project Case Study",
      introduction: "A project isn't finished when the lab runs. It's finished when someone else can understand it. In this lesson, you'll turn your work into proof of how you think.",
      sections: [
        {
          title: "Why the write-up matters",
          body: [
            "Early on, I thought I needed a title before I could contribute anything. I had it backward. Documenting my work taught me how to explain it, and it gave people something real to look at.",
            "A hiring manager can't see inside your head. A clear case study shows how you approach a problem, handle evidence, and admit what you don't know.",
          ],
        },
        {
          title: "Use a simple structure",
          body: [
            "Six short headings will do. If you followed a tutorial, say so, and explain what you changed or added. That's honest, and it makes your own thinking easier to see.",
          ],
          tips: [
            "Goal: what did you want to learn or solve?",
            "Setup: what did you use, and what were you authorized to test?",
            "Method: what did you do, and why?",
            "Findings: what did you observe?",
            "Limitations: what can't this prove?",
            "Next step: what would you try or change?",
          ],
        },
        {
          title: "Weak and stronger",
          body: [
            "Weak: “I used Wazuh to detect hackers.” Stronger: “I set up Wazuh in a home lab, generated ten failed logins on a test account, and confirmed that an alert appeared. I didn't test it against real attack traffic.”",
            "The second one claims less and shows more. You can trust the person who wrote it, and that's what you want a reader to feel.",
          ],
        },
      ],
      keyTerms: [
        { term: "Portfolio", definition: "A collection of work that shows your skills." },
        { term: "Case study", definition: "A structured explanation of a problem, your approach, and the result." },
        { term: "Limitation", definition: "Something your work doesn't cover or can't prove." },
      ],
      keyTakeaways: "Proof doesn't have to be big. One small project, explained honestly, says more than ten tools listed without context.",
      takeaway: "Take one exercise you've already done and draft the six headings. Write two sentences under Findings that describe only what you observed.",
    },
    {
      slug: "communicate-security-findings",
      title: "Communicate Security Findings Clearly",
      introduction: "You can find the most important problem in the building, but it won't get fixed if nobody understands you. In this lesson, you'll learn to write findings people can act on.",
      sections: [
        {
          title: "Know who's reading",
          body: [
            "A stakeholder is anyone who's affected by a decision or has a say in it. An engineer may want the exact setting and how to reproduce the problem. An executive may want to know which part of the business is affected, how urgent it is, and what you recommend.",
            "The facts don't change between them. The order and level of detail do.",
          ],
        },
        {
          title: "Four parts of a useful finding",
          body: [
            "Let's write one together. Observation: the project folder is open to anyone with the link. Impact: client files added there could be seen by people outside the team. Recommendation: limit access to the five project members. Verification: open the link in a private window and confirm that access is denied.",
            "Notice what we didn't say. We didn't claim that anyone stole the files, because we don't know that.",
          ],
        },
        {
          title: "Calm is persuasive",
          body: [
            "Fear gets attention once. After that, people stop listening. Say what's true, say how sure you are, and offer a next step.",
            "And remember that someone probably made the choice you're reporting on. “This setting allows public access” lands better than “someone left this wide open.”",
          ],
          tips: [
            "Put the main point in the first sentence.",
            "Replace jargon, or explain it once.",
            "Name an owner, or ask who it should be.",
            "Read it aloud before you send it.",
          ],
        },
      ],
      keyTerms: [
        { term: "Stakeholder", definition: "Anyone who's affected by a decision or has a say in it." },
        { term: "Finding", definition: "A documented observation that may need action." },
        { term: "Verification", definition: "Checking that a fix worked." },
      ],
      keyTakeaways: "Say what you saw, why it matters, what to do, and how to check it. Clear and calm will take you further than dramatic.",
      takeaway: "Write a four-line finding about a pretend shared folder. Then rewrite the first line for a busy manager.",
    },
    {
      slug: "prepare-for-a-security-interview",
      title: "Prepare for a Security Interview",
      introduction: "Interviews make a lot of us nervous, no matter how prepared we are. In this lesson, you'll build a few stories and a calm way to handle questions you can't answer.",
      sections: [
        {
          title: "Do a little detective work",
          body: [
            "Read the job description and circle the skills that repeat. Learn what the organization does, who it serves, and what it might need to protect. A clinic and an online store worry about different things.",
            "Then match each main skill to something you've done. A project, class, volunteer role, or previous job can all count, as long as you're clear about which it was.",
          ],
        },
        {
          title: "Tell it with STAR",
          body: [
            "STAR stands for situation, task, action, and result. It keeps your answer from wandering. Prepare three or four stories, and you can adapt them to most behavioral questions.",
            "For example: “My script kept flagging a safe website (situation). I needed to find out why (task). I tested it with known good addresses and compared the matching logic (action). I found that it matched partial text, and I documented the fix (result).”",
          ],
        },
        {
          title: "When you don't know",
          body: [
            "You'll get a question you can't answer. It's allowed. Try, “I haven't worked with that yet. Here's how I'd find out,” and then walk through your thinking. Security is full of unknowns, and they're often listening for how you handle one.",
            "Remember that you're choosing, too. Ask about training, workload, and how the team treats mistakes. An available opportunity isn't automatically the right one. And if the answer is no, it isn't a measurement of your worth.",
          ],
          tips: [
            "Practice out loud, not only in your head.",
            "Prepare two or three questions for them.",
            "Bring notes if it's allowed, and use them.",
            "Send a short thank-you within a day.",
            "Plan something kind for yourself afterward.",
          ],
        },
      ],
      keyTerms: [
        { term: "STAR method", definition: "Answering with a situation, task, action, and result." },
        { term: "Behavioral question", definition: "A question about how you handled something in the past." },
        { term: "Rapport", definition: "The ease that develops when a conversation feels natural on both sides." },
      ],
      keyTakeaways: "Preparation won't remove every nerve, but it gives you something to stand on. Know your stories, be honest about your gaps, and let them see how you think.",
      takeaway: "Write one STAR story from a project or past job. Say it out loud twice and trim it to about 90 seconds.",
    },
  ],
};
