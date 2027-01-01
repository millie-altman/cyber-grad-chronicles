import type { AcademyModule } from "../academyData";

export const governance: AcademyModule = {
  slug: "governance",
  number: "06",
  title: "Governance",
  description: "Explore the policies, frameworks, privacy choices, and ethics that turn good intentions into consistent security.",
  image: "/images/academy/governance-academy.png",
  lessons: [
    {
      slug: "policies-and-acceptable-use",
      title: "Why Security Policies Matter",
      introduction: "Policies have a reputation for being the thing you sign and never read. In this lesson, you'll learn what they're really for and how a good one protects you, too.",
      sections: [
        {
          title: "Policy, standard, procedure",
          body: [
            "A policy explains what an organization expects and why. A standard gives specific requirements. A procedure lists the steps.",
            "For example, the policy might say, “We protect accounts from unauthorized access.” The standard says, “Every account uses MFA.” The procedure shows you how to turn it on. One belief, one requirement, one set of instructions.",
          ],
        },
        {
          title: "Good policies help people",
          body: [
            "If a rule makes work impossible, people will find a way around it. When someone keeps sending files to a personal account, the first question shouldn't be “Who broke the rule?” It might be “Why was that easier?”",
            "A useful policy is clear, realistic, and supported by training. It also tells people how to report a mistake without fear. The sooner someone speaks up, the sooner the team can help.",
          ],
        },
        {
          title: "Your part on day one",
          body: [
            "An acceptable use policy explains how you may use company devices, accounts, and networks. Work devices may be monitored, so keep your personal life off them.",
            "Reading the policies in your first week is a quiet way to stand out. Write down your questions and ask them. New people often notice what everyone else has stopped seeing.",
          ],
          tips: [
            "Find out how to report a suspicious message.",
            "Ask before installing software or an AI tool.",
            "Lock your screen when you step away.",
            "Check who can approve an exception.",
          ],
        },
      ],
      keyTerms: [
        { term: "Policy", definition: "A statement of what an organization expects and why." },
        { term: "Standard", definition: "A specific requirement that supports a policy." },
        { term: "Procedure", definition: "Step-by-step instructions for a task." },
      ],
      keyTakeaways: "Policies turn values into consistent action. The best ones are easy to follow and make it safe to ask for help.",
      takeaway: "Find your school's or employer's acceptable use policy. Locate the instructions for reporting a suspicious message and save them.",
    },
    {
      slug: "security-frameworks-and-nist-csf",
      title: "Security Frameworks and the NIST CSF",
      introduction: "Where do you begin when everything needs protecting? In this lesson, you'll learn how frameworks give teams a shared starting point, and you'll meet one you'll hear about often.",
      sections: [
        {
          title: "Frameworks and controls",
          body: [
            "A security framework helps an organization plan: what to protect, what to worry about, and what to do first. A security control is one of the actual protections that comes out of that plan.",
            "If you were building a house, the framework would be the blueprint and building code. Controls would be the locks, smoke detectors, and railings. The blueprint doesn't keep you safe by itself, but it helps you notice that you forgot the smoke detectors.",
          ],
        },
        {
          title: "Six functions to remember",
          body: [
            "The NIST Cybersecurity Framework, or CSF, is voluntary guidance from the U.S. National Institute of Standards and Technology. Organizations of any size can use it. Version 2.0 is built around six functions, and older materials may list only five because Govern was added in 2024.",
          ],
          tips: [
            "Govern: set the strategy, roles, and expectations.",
            "Identify: know your assets and risks.",
            "Protect: put safeguards in place.",
            "Detect: find possible incidents.",
            "Respond: take action and contain them.",
            "Recover: restore what was affected.",
          ],
        },
        {
          title: "Try it on something small",
          body: [
            "Let's use a family photo collection. Govern: you decide who's responsible for it. Identify: you list where the photos are stored. Protect: you turn on MFA. Detect: you get sign-in alerts. Respond: you know how to lock the account. Recover: you restore from a backup.",
            "That's a framework at the kitchen table. In a company, the lists get longer and there are more meetings, but the thinking is the same.",
            "You'll hear other names as well, such as ISO 27001, the CIS Controls, and the NIST Risk Management Framework. You don't need to memorize them all. Learn one well, and the others will feel familiar.",
          ],
        },
      ],
      keyTerms: [
        { term: "Security framework", definition: "A shared structure for planning how to protect an organization." },
        { term: "Security control", definition: "One specific protection, such as MFA or a locked door." },
        { term: "NIST CSF", definition: "Voluntary U.S. guidance that organizes security work into six functions." },
      ],
      keyTakeaways: "Frameworks give people a common language and a way to see gaps. Govern, Identify, Protect, Detect, Respond, Recover: start there.",
      takeaway: "Choose one thing you want to protect. Write one sentence for each of the six CSF functions.",
      sources: [{ label: "NIST Cybersecurity Framework", url: "https://www.nist.gov/cyberframework" }],
    },
    {
      slug: "eight-security-domains",
      title: "The Eight Security Domains",
      introduction: "Cybersecurity can feel like one enormous subject. In this lesson, you'll use the eight CISSP domains as a map, so you can see where you are and what looks interesting.",
      sections: [
        {
          title: "Why use a map?",
          body: [
            "CISSP stands for Certified Information Systems Security Professional. It's an advanced certification from ISC2 that requires years of experience, so it isn't where most people begin. But its eight domains are a helpful way to organize the field, and many beginner courses teach them.",
            "Security teams rarely fit neatly inside one domain. Think of these as neighborhoods in the same city.",
          ],
        },
        {
          title: "The first four",
          body: [
            "These domains focus on what you're protecting, why, and how systems are built and connected.",
          ],
          tips: [
            "Security and risk management: goals, risk, compliance, ethics, and continuity.",
            "Asset security: storing, handling, and disposing of data and devices.",
            "Security architecture and engineering: designing systems that are secure from the start.",
            "Communication and network security: protecting networks and the data that moves across them.",
          ],
        },
        {
          title: "The last four",
          body: [
            "These domains focus on access, checking your work, daily operations, and software. If you go into a security operations role, you'll probably spend much of your time in the seventh one.",
            "Not sure where you fit? Notice which description made you curious. I was drawn to patterns, psychology, and investigation long before I knew those interests had a home here.",
          ],
          tips: [
            "Identity and access management: controlling who can reach what.",
            "Security assessment and testing: audits, control testing, and finding gaps.",
            "Security operations: monitoring, investigation, and response.",
            "Software development security: building security into code.",
          ],
        },
      ],
      keyTerms: [
        { term: "CISSP", definition: "An advanced certification from ISC2 for experienced security professionals." },
        { term: "Security domain", definition: "A category used to group related security topics and work." },
        { term: "Security posture", definition: "How prepared an organization is, overall, to protect itself today." },
      ],
      keyTakeaways: "You don't have to master eight domains to begin. Use them to understand the landscape, then follow your curiosity into one.",
      takeaway: "Choose the domain that interests you most. Find one job posting that fits it and write down two skills it asks for.",
      sources: [{ label: "ISC2: CISSP exam outline", url: "https://www.isc2.org/certifications/cissp/cissp-exam-outline" }],
    },
    {
      slug: "risk-and-controls-in-plain-language",
      title: "Risk and Controls in Plain Language",
      introduction: "“This is risky” doesn't help anyone decide what to do. In this lesson, you'll learn to describe a risk clearly and match it with a control that fits.",
      sections: [
        {
          title: "Tell a specific story",
          body: [
            "A clear risk statement says what could happen, why it's possible, and what it would affect. Compare “our email is risky” with this: “Because five people share one mailbox password, someone who's left could still read customer requests.”",
            "Now we can do something. We know the weakness, the event, and the impact.",
          ],
        },
        {
          title: "Three types of controls, several jobs",
          body: [
            "Controls are often sorted into three types. Technical controls use technology, like MFA or encryption. Operational controls are carried out by people, like awareness training. Managerial controls guide the program, like policies and risk assessments. Physical protections, like locks and cameras, matter as well.",
            "Controls also do different jobs. Some prevent a problem, some detect it, and some help correct it. For our shared mailbox, individual accounts would prevent, sign-in logs would detect, and an access review would correct.",
          ],
        },
        {
          title: "Some risk will always remain",
          body: [
            "What's left after you add controls is called residual risk. You can't get it to zero, and you'd spend a fortune trying. The question is whether the right person understands what's left and accepts it.",
            "Many teams sort risks by likelihood and impact, using labels like low, medium, and high. Those labels are judgments, not measurements. Be open about that.",
          ],
          tips: [
            "Name an owner for every risk.",
            "Write down your assumptions.",
            "Choose a date to review it again.",
            "Match the cost of the control to the size of the problem.",
          ],
        },
      ],
      keyTerms: [
        { term: "Risk statement", definition: "A clear description of what could happen, why, and what it would affect." },
        { term: "Residual risk", definition: "The risk that remains after controls are in place." },
        { term: "Risk register", definition: "A central record of risks, their owners, and their status." },
      ],
      keyTakeaways: "Describe the risk in one clear sentence, choose a control with a defined job, and be honest about what remains.",
      takeaway: "Write a risk statement for a small business that shares one password. Then list one control that prevents, one that detects, and one that corrects.",
    },
    {
      slug: "data-classification-and-handling",
      title: "Data Classification and Handling",
      introduction: "Not every file needs a vault. In this lesson, you'll learn how organizations decide which information needs the most care and what that means day to day.",
      sections: [
        {
          title: "Sort by the harm it could cause",
          body: [
            "Data classification means labeling information by how sensitive it is. The names vary, but you'll often see something like public, internal, confidential, and restricted.",
            "A flyer for a community event is public. The attendee list with phone numbers isn't. They might sit in the same folder and look equally ordinary, but the harm from a leak is very different.",
          ],
        },
        {
          title: "Follow data through its life",
          body: [
            "Information moves through stages: it's collected, stored, used, archived, and destroyed. At each one, ask who needs it, where it should live, and how long it should stay.",
            "A label doesn't protect anything by itself. If a file says “restricted” and the folder is open to everyone, the folder wins. Permissions and habits have to match the label.",
          ],
        },
        {
          title: "Two kinds of data that need extra care",
          body: [
            "Personally identifiable information, or PII, can identify a person. Protected health information, or PHI, relates to someone's health or care. In the United States, HIPAA sets rules for how certain organizations handle it, and other laws and contracts may apply elsewhere.",
            "If you're not sure how to classify something, ask the data owner. And don't delete work records just because you think they're old. There may be a legal reason to keep them.",
          ],
          tips: [
            "Use the organization's own policy, not your best guess.",
            "Use made-up records for practice and portfolios.",
            "Keep work data out of personal accounts.",
            "Treat unlabeled data carefully until you know.",
          ],
        },
      ],
      keyTerms: [
        { term: "Data classification", definition: "Labeling information based on its sensitivity." },
        { term: "Data owner", definition: "The person responsible for a set of information and the decisions about it." },
        { term: "PHI", definition: "Protected health information: data about a person's health or care." },
      ],
      keyTakeaways: "Classification helps you spend your effort where it counts. Know what you're holding, who it could hurt, and how it should be handled.",
      takeaway: "Invent three files for a small clinic or shop. Classify each one, then write who should see it and where it should be stored.",
    },
    {
      slug: "privacy-and-data-minimization",
      title: "Privacy and Data Minimization",
      introduction: "The safest data is the data you never collected. In this lesson, you'll learn how privacy and security work together, starting with the apps in your pocket.",
      sections: [
        {
          title: "Related, but not the same",
          body: [
            "Security protects information from unauthorized access. Privacy is about whether it's being collected and used appropriately in the first place, with respect for the person it describes.",
            "A company could have excellent security and still collect far more about you than it needs. That's secure. It isn't private.",
          ],
        },
        {
          title: "Collect less, keep less",
          body: [
            "Data minimization means collecting only what you need and keeping it only as long as you need it. Information you don't have can't be leaked.",
            "This matters if you run a small business or a website. Does your contact form need a birthday? A phone number? Every extra field is one more thing you've promised to protect. Privacy laws such as the GDPR in the European Union build this idea in, and it's kind to people wherever you live.",
          ],
        },
        {
          title: "Look at your own apps",
          body: [
            "An app's permissions should match its purpose. A map needs your location. A flashlight doesn't need your contacts. A photo editor can often work with only the photos you choose.",
            "You don't have to fix everything in one night. Do five apps with a cup of coffee and leave the rest for next week.",
          ],
          tips: [
            "Choose approximate location when precise isn't needed.",
            "Allow access only while you're using the app.",
            "Delete apps you haven't opened in months.",
            "Clear old downloads that contain personal documents.",
          ],
        },
      ],
      keyTerms: [
        { term: "Privacy", definition: "The appropriate collection, use, and control of personal information." },
        { term: "Data minimization", definition: "Collecting and keeping only what's needed." },
        { term: "GDPR", definition: "A European Union regulation that protects people's personal data and privacy rights." },
      ],
      keyTakeaways: "Asking for less is a form of protection. Whether you're building a form or installing an app, collect and share only what serves a purpose.",
      takeaway: "Review permissions for five apps on your phone. Remove one permission that doesn't match what the app does.",
    },
    {
      slug: "ethics-in-cybersecurity",
      title: "Ethics in Cybersecurity",
      introduction: "Security work gives you access to things most people never see. In this lesson, you'll learn the principles that guide how you use it, especially when nobody's watching.",
      sections: [
        {
          title: "Trust is the job",
          body: [
            "Security ethics are the principles that help you do right by people when your job gives you power over their information. You may be able to read someone's email, see where they've browsed, or open private records. Being able to look isn't the same as having a reason to.",
            "Keep confidentiality, privacy, and the law in view. Access what your task requires, and stop there.",
          ],
        },
        {
          title: "Permission changes everything",
          body: [
            "The same scan can be a valued professional service or a crime. The difference is authorization. Before you test anything, get written permission that says which systems, which methods, and which dates.",
            "What if you stumble on a weakness in a website you use? Don't dig deeper to prove it. Look for a vulnerability disclosure policy or a security contact, and report what you saw. As for hacking back at an attacker, don't. It's generally illegal, and you could harm an innocent person whose device was taken over.",
          ],
        },
        {
          title: "When it isn't clear-cut",
          body: [
            "Imagine that a manager asks you to check whether a coworker has been job hunting on a work laptop. The company may own the laptop. That doesn't settle whether you should do it. Who authorized this? Is there a policy? Should HR or legal be involved?",
            "You can say, “I want to make sure we do this correctly. Can we get that in writing?” A calm question like that protects everyone, including you.",
          ],
          tips: [
            "Ask what you're authorized to do, and get it in writing.",
            "Look only at what the task requires.",
            "Tell the truth about mistakes, especially your own.",
            "Give credit, and don't claim work you didn't do.",
          ],
        },
      ],
      keyTerms: [
        { term: "Security ethics", definition: "Principles for using your access and skills responsibly." },
        { term: "Authorization to test", definition: "Written permission that defines what you may test and how." },
        { term: "Vulnerability disclosure", definition: "Responsibly reporting a weakness to the people who can fix it." },
      ],
      keyTakeaways: "Your integrity is part of your skill set. Curiosity is wonderful, but it isn't permission.",
      takeaway: "Write three personal rules for how you'll use your security skills. Keep them with your lab notes.",
    },
  ],
};
