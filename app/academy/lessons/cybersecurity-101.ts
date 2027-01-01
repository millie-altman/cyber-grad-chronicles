import type { AcademyModule } from "../academyData";

export const cybersecurity101: AcademyModule = {
  slug: "cybersecurity-101",
  number: "01",
  title: "Cybersecurity 101",
  description: "Learn what cybersecurity protects, the core ideas every analyst relies on, and how your everyday choices already make you part of it.",
  image: "/images/academy/101-academy.png",
  lessons: [
    {
      slug: "what-is-cybersecurity",
      title: "What Is Cybersecurity?",
      introduction: "Welcome to the Academy! In this first lesson, you'll learn what cybersecurity is, what it protects, and why you've probably been practicing it already.",
      sections: [
        {
          title: "You already do this",
          body: [
            "If cybersecurity feels like a world built for other people, I want to start here: you make security decisions every day. You lock your phone. You pause at a strange text. You wonder whether that email is really from your bank.",
            "Cybersecurity, or just security for short, is the work of keeping people and the technology they depend on safe from harm. That covers devices and networks, and it also covers the accounts, information, and trust connected to them. The word sounds technical, and parts of it are. But at its center are ordinary questions. What matters here? What could go wrong? What can we do about it?",
          ],
        },
        {
          title: "What security teams protect",
          body: [
            "Organizations call the things they value assets. An asset can be physical, like a laptop, or digital, like a customer database. Your own assets might be your photos, your email account, and your savings.",
            "Imagine a small dental office. Its assets include patient records, the scheduling system, and the trust of the people who sit in that chair. If the scheduling system goes down for a day, nobody may have stolen anything, but patients still miss care. Security covers that kind of harm, too.",
          ],
        },
        {
          title: "What an analyst does all day",
          body: [
            "A security analyst helps an organization monitor its systems, investigate unusual activity, and reduce risk before something goes wrong. Some days that means reviewing alerts. Other days it means writing documentation or explaining to a coworker why a setting needs to change.",
            "You'll hear a lot about technical skills, and we'll get to them. Don't overlook the others: communication, curiosity, problem-solving, and patience. If you've ever calmed an upset customer or rebuilt your routine after a move, you're bringing something useful with you.",
          ],
          tips: [
            "Technical skills you can learn: reading logs, networking basics, Linux, SQL, and Python.",
            "Transferable skills you may already have: clear writing, teamwork, time management, and staying calm under pressure.",
          ],
        },
      ],
      keyTerms: [
        { term: "Cybersecurity", definition: "The work of keeping people, their information, and the technology they depend on safe." },
        { term: "Asset", definition: "Anything a person or organization values enough to protect." },
        { term: "Security analyst", definition: "Someone who monitors systems, investigates unusual activity, and helps lower risk." },
      ],
      keyTakeaways: "Cybersecurity protects what people value, and it depends on human judgment as much as on tools. You don't need a technical background to begin. You need curiosity and a willingness to keep asking questions.",
      takeaway: "List three digital assets you value, such as your email, photos, or bank account. Next to each one, write what would happen if you lost access to it tomorrow.",
    },
    {
      slug: "cia-triad",
      title: "The CIA Triad",
      introduction: "No, not that CIA. In this lesson, you'll meet confidentiality, integrity, and availability, the three ideas security professionals return to again and again.",
      sections: [
        {
          title: "Three questions worth memorizing",
          body: [
            "The CIA triad is a model that helps organizations think through risk when they design systems and policies. It comes down to three questions.",
            "Confidentiality asks whether only the right people can see the information. Integrity asks whether the information is accurate and unaltered. Availability asks whether authorized people can reach it when they need it.",
          ],
        },
        {
          title: "Let's walk through an example",
          body: [
            "Picture an online pharmacy. If a stranger can read your prescription history, confidentiality has failed. If someone changes your dosage in the system, integrity has failed. If the site is down on the day you need a refill, availability has failed.",
            "The same website had three different problems with three different fixes. That's why the triad is so useful. When something feels wrong but you can't name it yet, these questions give you a place to start.",
          ],
        },
        {
          title: "The three can pull against each other",
          body: [
            "Security involves tradeoffs. Locking every file behind five approvals might protect confidentiality, but a nurse who can't open a chart in an emergency has an availability problem.",
            "Good security keeps the whole triad in view. When you recommend a control, get into the habit of asking which part it supports and whether it makes another part harder.",
          ],
          tips: [
            "Supports confidentiality: encryption, access permissions, multi-factor authentication.",
            "Supports integrity: hashing, version history, approval steps for changes.",
            "Supports availability: backups, spare capacity, tested recovery plans.",
          ],
        },
      ],
      keyTerms: [
        { term: "Confidentiality", definition: "Keeping information private to the people who are supposed to see it." },
        { term: "Integrity", definition: "Keeping information accurate, so you can trust that nobody has quietly changed it." },
        { term: "Availability", definition: "Keeping information and systems working for the people who need them." },
      ],
      keyTakeaways: "The CIA triad turns a vague worry into a clear question. Is this about who can see the data, whether the data is right, or whether people can reach it?",
      takeaway: "Pick one app you use every day. Write one sentence describing what a confidentiality, an integrity, and an availability failure would look like for you.",
    },
    {
      slug: "threats-risks-and-vulnerabilities",
      title: "Threats, Risks, and Vulnerabilities",
      introduction: "People often use these three words as if they mean the same thing. In this lesson, you'll learn how they differ and how they fit together.",
      sections: [
        {
          title: "Three words, three jobs",
          body: [
            "A vulnerability is a weakness. A threat is something that could take advantage of that weakness and cause harm. Risk is how likely that is to happen, combined with how much it would hurt.",
            "Let's use a house. A window that won't lock is a vulnerability. A burglar in the neighborhood is a threat. The risk depends on both, plus what's inside. An unlocked window on an empty shed isn't the same as one on the room where you keep your passports.",
          ],
        },
        {
          title: "Now make it digital",
          body: [
            "Say you use one password for your email and an old shopping account. The reused password is the vulnerability. Someone trying passwords from a leaked list is the threat. Losing your email, along with every account that resets through it, is the possible impact.",
            "Notice that threats don't always wear hoodies. A storm that knocks out power is a threat. So is a tired employee who sends a spreadsheet to the wrong person. Neither one means any harm, and both can cause it.",
          ],
        },
        {
          title: "What you can do about risk",
          body: [
            "You usually can't remove a threat. I can't make phishing disappear, and neither can you. What we can do is fix vulnerabilities and limit the damage, and that lowers the risk.",
            "Organizations generally choose from four responses. As an entry-level analyst, you won't make every one of these decisions yourself, but you may gather the information behind them.",
          ],
          tips: [
            "Accept: the risk is small enough to live with, and someone with authority agreed to that.",
            "Avoid: stop doing the risky thing altogether.",
            "Transfer: share the cost with a third party, such as an insurer.",
            "Mitigate: add controls that make harm less likely or less severe.",
          ],
        },
      ],
      keyTerms: [
        { term: "Threat", definition: "Something that could cause harm, whether it's a person, an accident, or a storm." },
        { term: "Vulnerability", definition: "A weakness that a threat could take advantage of." },
        { term: "Risk", definition: "The likelihood of harm combined with its impact." },
      ],
      keyTakeaways: "Threats use vulnerabilities, and risk describes how much that matters. Keeping the words separate helps you focus on the part you can change.",
      takeaway: "Choose one thing you own or use. Write one vulnerability, one threat, and one step that would lower the risk.",
    },
    {
      slug: "a-short-history-of-cybersecurity",
      title: "A Short History of Cybersecurity",
      introduction: "Why learn about attacks that are older than some of us? Because the technology keeps changing, and the patterns underneath it mostly don't.",
      sections: [
        {
          title: "When software started to spread",
          body: [
            "In 1986, two brothers in Pakistan released the Brain virus. They reportedly wanted to track illegal copies of their medical software. Instead, it traveled from disk to disk around the world. Their intent was narrow, and the impact wasn't.",
            "Two years later, a graduate student released what became known as the Morris worm. It was meant to spread quietly, but it kept reinfecting machines until they slowed down or stopped working. It affected thousands of computers at a time when the internet was tiny. In response, the first computer emergency response team was created to coordinate help during incidents.",
          ],
        },
        {
          title: "When attackers learned about people",
          body: [
            "In 2000, inboxes filled with a message that appeared to be a love letter. Opening the attachment ran malicious code that sent itself to the victim's contacts. The LoveLetter attack worked because people were curious, and because the message came from someone they knew.",
            "Sound familiar? It should. We'll see that same move in our lesson on phishing.",
          ],
        },
        {
          title: "When data became the target",
          body: [
            "In 2017, attackers entered Equifax through a known software vulnerability that hadn't been patched. The personal information of roughly 147 million people was exposed, including names, birth dates, and Social Security numbers.",
            "A fix had been available. That's the uncomfortable part, and it's also the lesson. Some of the most important work in security is quiet: knowing what you own, updating it, and checking that the update really happened.",
          ],
          tips: [
            "Brain and Morris: code can travel further than its creator planned.",
            "LoveLetter: trust and curiosity can be used against us.",
            "Equifax: a known weakness left open is an invitation.",
          ],
        },
      ],
      keyTerms: [
        { term: "Computer virus", definition: "Malicious code that attaches to files or programs and spreads when they're run or shared." },
        { term: "Worm", definition: "Malware that can copy itself across systems on its own." },
        { term: "Patch", definition: "An update that fixes a problem in software, often a security weakness." },
      ],
      keyTakeaways: "Past incidents shaped the teams, tools, and habits we rely on today. Studying them helps you recognize the pattern when it returns in a newer form.",
      takeaway: "Look up one incident from this lesson and write three sentences: what happened, which weakness was involved, and what might have reduced the harm.",
      sources: [
        { label: "FTC: Equifax data breach settlement", url: "https://www.ftc.gov/enforcement/refunds/equifax-data-breach-settlement" },
        { label: "FBI: The Morris worm", url: "https://www.fbi.gov/news/stories/morris-worm-30-years-since-first-major-attack-on-internet-110218" },
      ],
    },
    {
      slug: "your-digital-footprint",
      title: "Understand Your Digital Footprint",
      introduction: "Every post, purchase, and app leaves something behind. In this lesson, you'll learn what makes up your digital footprint and how to shrink the parts you never meant to share.",
      sections: [
        {
          title: "The parts you choose and the parts you don't",
          body: [
            "Your active footprint is what you share on purpose: posts, comments, photos, and profile details. Your passive footprint is collected in the background. It can include your approximate location, device details, and browsing activity.",
            "Other people add to it, too. A friend tags you. An organization publishes a newsletter with your name. Deleting a post doesn't guarantee that every copy goes with it, so the easiest detail to protect is one you never posted.",
          ],
        },
        {
          title: "Why small details matter",
          body: [
            "One detail rarely causes trouble. Several details together can tell a story. Your workplace, your dog's name, and the week you'll be out of town might help someone guess a security answer, pretend to know you, or time a scam.",
            "Security professionals gather public information like this for legitimate research, and they call it open-source intelligence, or OSINT. Attackers use the same public sources. If you're a military family, think about schedules, locations, and travel dates in particular, because those details can affect more than one person.",
          ],
        },
        {
          title: "Reduce what you don't need out there",
          body: [
            "This isn't about disappearing. I share a lot of my own journey online, setbacks included. The goal is to share on purpose.",
            "Start with one account. Look at it the way a stranger would, then decide what still belongs there.",
          ],
          tips: [
            "Set personal profiles to private where that makes sense for you.",
            "Close old accounts and disconnect apps you no longer use.",
            "Post travel photos after you're home.",
            "Skip quizzes that ask for your first car, first street, or first pet.",
          ],
        },
      ],
      keyTerms: [
        { term: "Digital footprint", definition: "The trail of information connected to you online." },
        { term: "PII", definition: "Personally identifiable information: details that can be used to identify a person." },
        { term: "OSINT", definition: "Open-source intelligence: information gathered and analyzed from public sources." },
      ],
      keyTakeaways: "You can't control every trace of yourself online, but you can decide what you add next. Sharing with intention is a security skill.",
      takeaway: "View one of your social profiles while signed out, then remove one detail a stranger doesn't need.",
    },
    {
      slug: "how-devices-connect",
      title: "How Devices Connect to the Internet",
      introduction: "Before you can protect a network, it helps to know what happens when a page loads. Let's follow one click from your screen to a website and back.",
      sections: [
        {
          title: "Follow the click",
          body: [
            "You type an address and press Enter. Your device sends the request across your local network, usually by Wi-Fi or cable, to your router. The router passes it to your internet service provider, and it travels on to another computer called a server. The server sends the page back.",
            "The information doesn't travel as one big piece. It's broken into small units called data packets. Think of mailing a book one page at a time, with every envelope carrying the sender, the destination, and a page number so the book can be put back together.",
          ],
        },
        {
          title: "Names, addresses, and doors",
          body: [
            "Devices find each other with IP addresses, which are strings of numbers or characters. People are better at remembering names, so the Domain Name System, or DNS, looks up the address for a name like example.com.",
            "Once traffic reaches the right computer, a port number points it to the right service. If the IP address is the building, the port is the door. Secure web traffic usually uses port 443.",
          ],
        },
        {
          title: "Connected doesn't mean trustworthy",
          body: [
            "Here's the part I'd underline. A page that loads perfectly can still be a scam. HTTPS encrypts the connection between you and the domain you reached. It doesn't tell you whether the people behind that domain are honest.",
            "Knowing the path also makes you better at troubleshooting. If one site fails, the problem may be that site. If every site fails, start closer to home.",
          ],
          tips: [
            "Is it one site or all of them?",
            "Is it one device or every device on the network?",
            "Does the full domain match the one you meant to visit?",
            "Only inspect networks and devices you own or have permission to test.",
          ],
        },
      ],
      keyTerms: [
        { term: "IP address", definition: "A unique string that identifies a device's location on a network." },
        { term: "DNS", definition: "The system that translates domain names into IP addresses." },
        { term: "Data packet", definition: "A small unit of information that travels between devices on a network." },
        { term: "Port", definition: "A numbered location that directs traffic to a specific service." },
      ],
      keyTakeaways: "A click passes through your device, router, provider, DNS, and a server. Each step is a place where something can break, and a place where something can be protected.",
      takeaway: "Draw the path from your device to a website. Label the device, router, provider, DNS lookup, and server.",
    },
    {
      slug: "authentication-and-authorization",
      title: "Authentication and Authorization",
      introduction: "Signing in is one decision. What you're allowed to do next is another. In this lesson, you'll learn the difference and why it matters so much.",
      sections: [
        {
          title: "Authentication: who are you?",
          body: [
            "Authentication is how a system verifies that you are who you say you are. It relies on factors: something you know, like a password; something you have, like your phone; or something you are, like a fingerprint.",
            "Using two or more different factors is called multi-factor authentication, or MFA. Two passwords wouldn't count, because both are things you know.",
          ],
        },
        {
          title: "Authorization: what are you allowed to do?",
          body: [
            "Think of a hotel. Showing your ID at the front desk is authentication. Your key card opening your room, and nobody else's, is authorization.",
            "Online, a student and an instructor can both sign in to the same class. The student can read the assignment. The instructor can change it. Both logins succeeded, but the permissions are different.",
          ],
        },
        {
          title: "Give enough, not everything",
          body: [
            "The principle of least privilege says that access should match the work: enough to do it, and no extra. It isn't a sign of distrust. If an account is ever compromised, limited access limits the damage.",
            "Access also tends to pile up. Someone changes roles, helps with one project, covers for a coworker, and two years later can open everything. That's why teams review permissions regularly.",
          ],
          tips: [
            "Give each person their own account instead of a shared password.",
            "Treat viewing, editing, sharing, and administering as separate permissions.",
            "Review access when someone changes roles or leaves.",
          ],
        },
      ],
      keyTerms: [
        { term: "Authentication", definition: "Verifying that someone is who they claim to be." },
        { term: "Authorization", definition: "Deciding which resources and actions a verified user is allowed." },
        { term: "Principle of least privilege", definition: "Giving each account enough access to do its work and no more." },
      ],
      keyTakeaways: "Authentication confirms identity, and authorization sets the limits. A successful login should open the right doors, not every door.",
      takeaway: "Imagine a shared class folder. Write down what a student, an instructor, and an administrator should each be able to do in it.",
    },
  ],
};
