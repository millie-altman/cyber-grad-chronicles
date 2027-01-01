import type { AcademyModule } from "../academyData";

export const threats: AcademyModule = {
  slug: "threats",
  number: "03",
  title: "Threats",
  description: "Meet the people, tactics, and tools behind common attacks, and learn the warning signs they leave behind.",
  image: "/images/academy/threats-academy.png",
  lessons: [
    {
      slug: "phishing-and-social-engineering",
      title: "Phishing and Social Engineering",
      introduction: "Many attacks begin with a conversation. In this lesson, you'll learn how social engineering works and practice a habit that stops a lot of it.",
      sections: [
        {
          title: "Attackers study people",
          body: [
            "Social engineering is manipulation. An attacker uses human emotion to get information, money, or access. Phishing is social engineering delivered through digital messages, often email.",
            "It doesn't work because people are careless. It works because attackers understand urgency, authority, fear, trust, and timing. The logos and wording change. The psychology rarely does.",
          ],
        },
        {
          title: "The same trick in different outfits",
          body: [
            "Phishing has a few common forms. Smishing arrives by text message. Vishing happens by phone. Spear phishing targets a specific person with details that make it believable, and whaling targets executives. Business email compromise imitates a coworker or vendor, often to redirect a payment.",
            "In my own Alaska community, people told me about a fake bank text, calls that threatened arrest, a friend's hijacked Instagram account, and requests to change payroll details. They looked nothing alike, but every one of them needed someone to act before checking.",
          ],
        },
        {
          title: "Pause first. Verify second. Respond last.",
          body: [
            "Let's practice. You get a text: “Your bank account will be locked in 30 minutes. Confirm here.” Your heart jumps, and that's your cue to slow down. Don't use the link or the number in the message. Open your banking app yourself, or call the number on the back of your card.",
            "If you already clicked or shared something, you're not in trouble, and it's not too late. Change the password, contact the company, and report it. Acting quickly helps.",
          ],
          tips: [
            "Is this message rushing me or scaring me?",
            "Would I normally expect this request?",
            "Is someone asking me to skip the usual process?",
            "Can I confirm it another way?",
          ],
        },
      ],
      keyTerms: [
        { term: "Social engineering", definition: "Manipulating people into giving up information, money, or access." },
        { term: "Phishing", definition: "A fake message meant to get you to hand something over or open something harmful." },
        { term: "Spear phishing", definition: "Phishing aimed at a specific person or group." },
      ],
      keyTakeaways: "Strong emotion is a warning sign. When a message makes you feel rushed, scared, or embarrassed, stop and verify it somewhere the sender doesn't control.",
      takeaway: "Find a suspicious message in your inbox or texts. Without clicking anything, name the emotion it's trying to use.",
      sources: [{ label: "FTC: How to recognize and avoid phishing scams", url: "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams" }],
    },
    {
      slug: "malware-and-ransomware",
      title: "Malware and Ransomware Basics",
      introduction: "Malware is a big category with a simple definition: software designed to harm. In this lesson, you'll learn the common types, how they arrive, and what to do first.",
      sections: [
        {
          title: "Meet the family",
          body: [
            "A virus needs someone to open or run something before it spreads. A worm can spread across systems on its own. A trojan looks like a useful program and hides something harmful. Spyware collects information without your consent.",
            "Ransomware encrypts files or locks systems, then demands payment. Many groups also steal the data first and threaten to publish it. That means backups can help you recover your files, but they can't undo the theft.",
          ],
        },
        {
          title: "How it gets in",
          body: [
            "Malware often arrives through a phishing attachment, a fake download, pirated software, stolen credentials, or a device that hasn't been updated. In other words, it uses the same everyday openings we've already covered.",
            "Warning signs can include programs you didn't install, browser redirects, security tools that turned themselves off, or files you suddenly can't open. A slow computer by itself isn't proof. Sometimes a slow computer is just a tired computer.",
          ],
        },
        {
          title: "What to do first",
          body: [
            "If you suspect malware on a personal device, disconnect it from the internet and stop signing in to accounts on it. Use a different, trusted device to change important passwords. Then run your built-in security tools or get help from someone qualified.",
            "On a work device, report it immediately and follow your team's instructions. Don't wipe or reset it on your own, because it may hold evidence the team needs.",
          ],
          tips: [
            "Keep one backup disconnected from your computer.",
            "Use a standard account for daily work instead of an administrator account.",
            "Keep built-in protection and updates turned on.",
            "If you're facing ransomware, report it and get expert advice before you think about paying. Payment doesn't guarantee recovery.",
          ],
        },
      ],
      keyTerms: [
        { term: "Malware", definition: "Software designed to harm devices or networks." },
        { term: "Ransomware", definition: "Malware that blocks access to data and demands payment." },
        { term: "Trojan", definition: "Malware disguised as a legitimate file or program." },
      ],
      keyTakeaways: "Malware usually needs an opening, and most openings are ordinary. Updates, trusted downloads, and tested backups close many of them.",
      takeaway: "Uninstall one program you no longer use, then confirm your device's built-in protection is on and up to date.",
      sources: [{ label: "CISA: Stop Ransomware", url: "https://www.cisa.gov/stopransomware" }],
    },
    {
      slug: "recognize-impersonation-scams",
      title: "Recognize Impersonation Scams",
      introduction: "A recruiter, a coworker, tech support, your cousin. In this lesson, you'll learn why a familiar name isn't proof and how to check without being rude.",
      sections: [
        {
          title: "Names are easy to copy",
          body: [
            "Anyone can copy a profile photo, a logo, or a caller ID. A message can even come from a friend's real account if someone else has taken it over.",
            "So look at the request, not only the sender. What are they asking you to do? What would happen if the person on the other end weren't who they say they are?",
          ],
        },
        {
          title: "Job seekers, this one's for you",
          body: [
            "When you've sent out application after application, a quick yes feels wonderful. I know that hope, and scammers know it, too.",
            "Slow down if a recruiter hires you without a real interview, moves you to a messaging app right away, sends a check for equipment, or asks for your Social Security number and bank details before a verified offer. Look up the company yourself and contact it through its official website. A real employer won't mind.",
          ],
        },
        {
          title: "Verify without the awkwardness",
          body: [
            "You don't have to accuse anyone. Try, “Thanks! I always confirm requests like this, so I'll call you back at the number I have.” Someone genuine will understand. A scammer will usually push harder, and that tells you something.",
          ],
          tips: [
            "Never share one-time codes, even with “support.”",
            "Don't let someone who contacted you first take remote control of your device.",
            "Treat payment by gift card, cryptocurrency, or wire transfer as a serious red flag.",
            "Save the message and report it to the platform, your bank, or your workplace.",
          ],
        },
      ],
      keyTerms: [
        { term: "Impersonation", definition: "Pretending to be a trusted person or organization." },
        { term: "Pretexting", definition: "Inventing a believable story to gain someone's trust." },
        { term: "Out-of-band verification", definition: "Confirming a request through a separate, trusted channel." },
      ],
      keyTakeaways: "Judge the request, not the name attached to it. Verifying is a normal, professional habit, and good people won't be offended by it.",
      takeaway: "Write a one-sentence reply you could use to verify an unexpected request. Save it in your notes so it's there when you're under pressure.",
      sources: [{ label: "FTC: Job scams", url: "https://consumer.ftc.gov/articles/job-scams" }],
    },
    {
      slug: "credential-attacks-explained",
      title: "Credential Attacks Explained",
      introduction: "Sometimes attackers don't break in. They sign in. In this lesson, you'll learn how credentials are stolen or guessed, and what each attack looks like from the defender's side.",
      sections: [
        {
          title: "Several ways to the same door",
          body: [
            "In a brute force attack, someone tries many passwords against an account. In password spraying, they try a few common passwords against many accounts, which helps them avoid lockouts. In credential stuffing, they use real username and password pairs stolen from somewhere else.",
            "Knowing which one you're looking at matters, because each one leaves a different pattern.",
          ],
        },
        {
          title: "What an analyst might notice",
          body: [
            "One account with hundreds of failures could be brute force. Fifty accounts with one or two failures each, all from the same source, could be spraying. A handful of successes scattered through many failures could mean some of the stolen pairs worked.",
            "None of this is proof on its own. Someone may have changed their password and forgotten to update their phone. Patterns tell you where to look next.",
          ],
        },
        {
          title: "When MFA becomes the target",
          body: [
            "If an attacker has your password, they may send one approval prompt after another and hope you tap yes to make it stop. This is called MFA fatigue. An unexpected prompt can mean that someone has your password, so deny it and change that password.",
            "Attackers may also steal a session cookie, which can let them skip the login. That's one reason to sign out of shared devices and review active sessions.",
          ],
          tips: [
            "Use a unique password for every account.",
            "Choose passkeys or number-matching prompts when they're available.",
            "Report unexpected prompts on a work account.",
            "Review active sessions on your main email.",
          ],
        },
      ],
      keyTerms: [
        { term: "Brute force attack", definition: "Trying many possible passwords until one works." },
        { term: "Password spraying", definition: "Trying a few common passwords against many accounts." },
        { term: "Credential stuffing", definition: "Trying stolen username and password pairs on other services." },
        { term: "MFA fatigue", definition: "Sending repeated prompts until someone approves one." },
      ],
      keyTakeaways: "Credential attacks look different in the logs but share a goal: signing in as you. Unique passwords and phishing-resistant sign-ins make that much harder.",
      takeaway: "Run the security check in your password manager or browser. Replace one reused password today.",
    },
    {
      slug: "threat-actors-and-motivations",
      title: "Threat Actors and What Motivates Them",
      introduction: "Threat intelligence is the part of security that pulled me in, because it asks why. In this lesson, you'll learn who's behind attacks and why their motivation matters to defenders.",
      sections: [
        {
          title: "Who's behind it?",
          body: [
            "A threat actor is whoever is behind the harm, or could be: one person, a crew, or an entire organization. Cybercriminals usually want money. Nation-state groups often pursue espionage or disruption. Hacktivists want attention for a cause. Insiders already have access, and they may cause harm on purpose or by mistake.",
            "Advanced persistent threats, or APTs, are skilled groups that can stay inside a network for a long time without being noticed.",
          ],
        },
        {
          title: "Why motivation helps defenders",
          body: [
            "Think about what a hospital, a bank, and a small nonprofit each have that someone might want. A criminal group may target the hospital because downtime creates pressure to pay. A spy may prefer to stay quiet and never cause an outage at all.",
            "When you understand what an attacker wants, you can make better guesses about what they'll try and what to protect first.",
          ],
        },
        {
          title: "Describe behavior before you name names",
          body: [
            "Analysts use shared frameworks to describe what they observe. MITRE ATT&CK is a public knowledge base of real attacker tactics and techniques. A tactic is the goal, like gaining initial access. A technique is how it's done, like phishing.",
            "Be careful with attribution, which means deciding who was responsible. It takes strong evidence, and attackers may plant false clues. In my own research, I've learned to say what I know, what I think, and how confident I am. Those are three separate things.",
          ],
          tips: [
            "Start with what was observed.",
            "Map the behavior to a framework.",
            "State your confidence and what's missing.",
            "Avoid stereotypes about who attackers are or where they come from.",
          ],
        },
      ],
      keyTerms: [
        { term: "Threat actor", definition: "The person or group behind an attack, or capable of one." },
        { term: "APT", definition: "Advanced persistent threat: a skilled actor that keeps access to a network over time." },
        { term: "MITRE ATT&CK", definition: "A public knowledge base of attacker tactics and techniques seen in the real world." },
      ],
      keyTakeaways: "Behind every attack is someone who wants something. Focus on behavior and evidence first, and be honest about how sure you are.",
      takeaway: "Read one threat brief in the Research Lab. Write down the actor's likely motivation and one behavior a defender could look for.",
      sources: [{ label: "MITRE ATT&CK", url: "https://attack.mitre.org/" }],
    },
    {
      slug: "network-attacks-explained",
      title: "Network Attacks Explained",
      introduction: "Networks help us connect, and that makes them a target. In this lesson, you'll learn how attackers overwhelm, watch, and imitate network traffic.",
      sections: [
        {
          title: "Too much traffic",
          body: [
            "A denial of service attack, or DoS, floods a system with so many requests that it can't serve real visitors. When the traffic comes from many devices at once, it's a distributed denial of service attack, or DDoS. Those devices are often part of a botnet, a group of infected machines controlled by an attacker.",
            "Imagine a small coffee shop where a hundred people line up, order nothing, and refuse to leave. Nothing was stolen, but the regulars can't get in. Which part of the CIA triad is that? Availability.",
          ],
        },
        {
          title: "Listening in and pretending",
          body: [
            "Packet sniffing means capturing and inspecting data as it moves across a network. Defenders do it to troubleshoot and investigate. Attackers do it to collect information.",
            "In an on-path attack, someone places themselves between two devices and may read or change what passes through. In IP spoofing, an attacker changes the source address on a packet to look like a different, trusted system. Encryption makes intercepted traffic far less useful.",
          ],
        },
        {
          title: "How defenders respond",
          body: [
            "Teams use firewalls to filter traffic, monitoring tools to notice unusual spikes, and outside services that can absorb a flood. They also learn what normal looks like, because you can't spot unusual until you know usual.",
            "At home, your part is simpler. Keep your router updated so it can't be recruited into a botnet, and use encrypted connections.",
          ],
          tips: [
            "Remember that an outage isn't always an attack. Check the evidence first.",
            "Change default passwords on routers, cameras, and smart devices.",
            "Only capture traffic on networks you own or have written permission to test.",
          ],
        },
      ],
      keyTerms: [
        { term: "DDoS", definition: "A flood of traffic from many devices that's meant to overwhelm a target." },
        { term: "Botnet", definition: "A group of infected devices controlled by an attacker." },
        { term: "On-path attack", definition: "An attacker places themselves between two parties to read or alter their traffic." },
        { term: "IP spoofing", definition: "Faking a packet's source address to look like another system." },
      ],
      keyTakeaways: "Network attacks tend to overwhelm, watch, or imitate. Encryption, filtering, and knowing what normal looks like help defenders respond.",
      takeaway: "Check one smart device in your home. Change its default password if you haven't, and see whether an update is available.",
    },
    {
      slug: "injection-attacks",
      title: "Injection Attacks, from Websites to AI",
      introduction: "What happens when a system can't tell information from instructions? In this lesson, you'll see how one old idea connects website attacks to some of today's AI risks.",
      sections: [
        {
          title: "When input becomes a command",
          body: [
            "A form on a website expects information, like your name or a search term. In an injection attack, someone enters something the system mistakes for an instruction.",
            "With SQL injection, the unexpected input changes a database query. It could reveal or alter records it was never meant to touch. With cross-site scripting, or XSS, an attacker gets malicious code to run in another visitor's browser, where it might steal session information.",
          ],
        },
        {
          title: "How developers prevent it",
          body: [
            "The main idea is to keep data and instructions apart. For databases, developers use prepared statements, which send the query and the user's input separately. For web pages, they encode output so the browser displays text rather than running it. They also validate input, so a phone number field only accepts something shaped like a phone number.",
            "You don't need to be a developer to be part of this. Analysts look for injection attempts in web logs, and testers check forms with permission.",
          ],
        },
        {
          title: "The AI version: prompt injection",
          body: [
            "Large language models read instructions and information as the same kind of thing: text. That makes prompt injection possible. Someone can hide a line in an email, document, or web page that tells an AI assistant to ignore its original task.",
            "It's harder to fix than SQL injection, because there isn't yet a perfect way to separate the two. When I built ThreatLens, I kept the AI's role small on purpose. It drafts, its citations are checked, and a person approves the result before anything is exported.",
          ],
          tips: [
            "Limit what a tool can access and do.",
            "Treat outside content as untrusted.",
            "Require human approval for important actions.",
            "Practice only in labs built for it. Testing someone else's website without permission can be illegal.",
          ],
        },
      ],
      keyTerms: [
        { term: "SQL injection", definition: "Typing something into a website that changes the question it asks its database." },
        { term: "Cross-site scripting (XSS)", definition: "Planting code on a web page so it runs in other visitors' browsers." },
        { term: "Prompt injection", definition: "Input that manipulates an AI system into ignoring or changing its instructions." },
        { term: "Prepared statement", definition: "A database query that keeps instructions separate from user input." },
      ],
      keyTakeaways: "Injection happens when a system treats untrusted input as a command. Whether it's a web form or an AI assistant, separate the two where you can and limit the damage where you can't.",
      takeaway: "Read our Research Lab article on prompt injection, then explain it to a friend in two sentences without using the word “prompt.”",
      sources: [{ label: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" }],
    },
  ],
};
