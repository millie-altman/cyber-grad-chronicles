import type { AcademyModule } from "../academyData";

export const cyberAwarenessEssentials: AcademyModule = {
  slug: "cyber-awareness-essentials",
  number: "02",
  title: "Cyber Awareness Essentials",
  description: "Build everyday habits for passwords, updates, browsing, sharing, and AI tools, for yourself and the people you love.",
  image: "/images/academy/awareness-academy.png",
  lessons: [
    {
      slug: "strong-sign-ins",
      title: "Passwords, Passkeys, and MFA",
      introduction: "Passwords aren't flashy, but they're still one of the first layers of defense. In this lesson, you'll learn how to make your sign-ins stronger without memorizing dozens of them.",
      sections: [
        {
          title: "Reuse is the real problem",
          body: [
            "When one website is breached, attackers often try the same email and password somewhere else. This is called credential stuffing. It works because so many of us have reused a password at some point.",
            "Unique passwords break that chain. A password manager creates and stores them, so you only need to remember one strong master password. For that one, a long passphrase made of several unrelated words is easier to remember than a short jumble of symbols, and usually harder to guess.",
          ],
        },
        {
          title: "Passkeys: a sign-in without a password to steal",
          body: [
            "A passkey uses a pair of cryptographic keys. One stays protected on your device or in your password manager, and the website holds the other. You unlock it the way you unlock your phone.",
            "A passkey only works with the real site it was created for, so a look-alike page can't collect it the way it could collect a password. If an account you care about offers passkeys, they're worth turning on.",
          ],
        },
        {
          title: "Add a second factor",
          body: [
            "MFA asks for another proof that it's you. Security keys and passkeys offer the strongest protection against phishing. Authenticator apps come next, and text messages after that. If text messages are your only option, use them. Some MFA is almost always better than none.",
            "Then plan for the day you lose your phone. Recovery codes feel unimportant until the moment they're the only thing that matters.",
          ],
          tips: [
            "Protect your main email first, because most other accounts reset through it.",
            "Save recovery codes somewhere safe that isn't only on your phone.",
            "Never approve a sign-in prompt you didn't start.",
            "Change a password when it's been exposed or reused.",
          ],
        },
      ],
      keyTerms: [
        { term: "MFA", definition: "Multi-factor authentication: verifying identity in two or more different ways." },
        { term: "Passkey", definition: "A phishing-resistant sign-in that uses cryptographic keys instead of a password." },
        { term: "Password manager", definition: "A tool that creates, stores, and fills in unique passwords." },
      ],
      keyTakeaways: "Use a different password everywhere, let a password manager carry the load, and add a second factor. Start with your email, and the rest gets easier.",
      takeaway: "Turn on MFA or a passkey for your main email account, then store the recovery codes somewhere you could reach without your phone.",
      sources: [{ label: "CISA: Secure Our World", url: "https://www.cisa.gov/secure-our-world" }],
    },
    {
      slug: "updates-backups-and-recovery",
      title: "Updates, Backups, and Recovery",
      introduction: "Preventing problems matters. So does being able to recover from one. In this lesson, you'll set up two quiet habits that future you will be grateful for.",
      sections: [
        {
          title: "Why updates can't wait forever",
          body: [
            "When a company releases a security update, it often tells the world a weakness existed. That helps people protect themselves. It also shows attackers where to look on devices that haven't updated yet.",
            "Automatic updates shorten that window. Turn them on for your phone, computer, and browser, and remember the devices nobody thinks about, like your router and smart TV. When a manufacturer stops providing security updates, start planning a replacement.",
          ],
        },
        {
          title: "Backups are for ordinary bad days",
          body: [
            "Ransomware gets the headlines, but backups also help with spilled coffee, a stolen bag, and the folder you deleted by accident.",
            "A common guideline is the 3-2-1 rule: keep three copies of important data, on two different types of storage, with one copy somewhere else. For most of us, that can be the original, a cloud backup, and an external drive that stays unplugged when you aren't using it.",
          ],
        },
        {
          title: "Test the restore",
          body: [
            "A backup you've never opened is a hope. Restore one file and make sure it works. It takes five minutes, and it's the difference between having a backup and believing you have one.",
            "Syncing isn't quite the same thing, either. If a synced file is deleted or encrypted on one device, that change may follow it everywhere. Check whether your service keeps older versions and for how long.",
          ],
          tips: [
            "Start with what you can't replace, like photos and legal documents.",
            "Install updates through your device settings or the official app store, never from a pop-up.",
            "Check that your recovery email and phone number are current.",
          ],
        },
      ],
      keyTerms: [
        { term: "Patch update", definition: "A software update that addresses security weaknesses or other problems." },
        { term: "Backup", definition: "A separate copy of data that you can restore." },
        { term: "3-2-1 rule", definition: "Three copies, on two types of storage, with one kept somewhere else." },
      ],
      keyTakeaways: "Updates close known weaknesses, and tested backups help you recover from the ones you didn't see coming. Neither has to be complicated to work.",
      takeaway: "Turn on automatic updates on your phone. Then restore one file from your backup to prove it works.",
    },
    {
      slug: "safer-browsing-and-downloads",
      title: "Safer Browsing and Downloads",
      introduction: "A convincing page isn't always an honest one. In this lesson, you'll learn a short routine for getting to the site or download you meant to find.",
      sections: [
        {
          title: "Start from a route you trust",
          body: [
            "Search ads and look-alike sites can put a fake page right above the real one. For accounts and downloads that matter, use a bookmark or type the address yourself.",
            "Then read the domain. In accounts.example.com, the part that counts is example.com. In example.com.login-help.net, the real domain is login-help.net, no matter how official the beginning looks.",
          ],
        },
        {
          title: "Be suspicious of urgent pop-ups",
          body: [
            "A web page can't scan your computer and discover a virus. If a page flashes a warning and a phone number, close the tab. If it won't close, close the browser and reopen it without restoring your tabs.",
            "Some fake pages now ask you to copy a command and paste it into your computer to “prove you're human” or “fix” an error. Don't do it. A real verification check doesn't need you to run commands.",
          ],
        },
        {
          title: "Check what you've already installed",
          body: [
            "Browser extensions are easy to add and easy to forget. Some can read what's on the pages you visit. That may be necessary for the job they do, but it deserves a second look.",
            "Let's practice. You need a free PDF reader, and the first result offers an “urgent security update.” What would you do? You'd leave the page, go to the software maker's own site, and download it from there.",
          ],
          tips: [
            "Remove extensions you don't recognize or use.",
            "Download from the maker's site or an official app store.",
            "Avoid pirated software. It's a common way malware travels.",
            "Don't click past a browser warning to save time.",
          ],
        },
      ],
      keyTerms: [
        { term: "Domain", definition: "The main name of a website, such as example.com." },
        { term: "Spoofed site", definition: "A fake page designed to look like one you trust." },
        { term: "Browser extension", definition: "A small add-on that gives your browser extra features, and sometimes extra access." },
      ],
      keyTakeaways: "Choose your own route, read the full domain, and let urgent pop-ups wait. A few seconds of checking can save you weeks of cleanup.",
      takeaway: "Open your browser's extension list. Remove one you no longer need, or write down why you're keeping each one.",
    },
    {
      slug: "sharing-screenshots-and-documents",
      title: "Share Screenshots and Documents Safely",
      introduction: "Sharing screenshots of your projects is a great way to build proof, and every one deserves a second look. In this lesson, you'll learn what files reveal and how to clean them up first.",
      sections: [
        {
          title: "Look at the edges",
          body: [
            "The thing you're trying to show is usually in the middle. The thing you didn't mean to share is around it: an open tab, a notification, your full name, an account number, or a file path with your username.",
            "Documents carry extra information as well. Comments, tracked changes, hidden spreadsheet tabs, and metadata can travel with the file. Photos may include the location where they were taken.",
          ],
        },
        {
          title: "Remove it, don't just cover it",
          body: [
            "A black box drawn over text in an editable file may only be sitting on top. Someone can move the box or copy the words underneath. Blurring isn't reliable, either.",
            "Use a real redaction tool, or crop the detail out and export a new copy. Then open that new copy and try to select the hidden text. Check the file you're actually going to send.",
          ],
        },
        {
          title: "If a secret gets out",
          body: [
            "It happens, and it happens to careful people. If you post a password, API key, or recovery code, deleting the post isn't enough. Assume that someone saw it, then change or revoke it.",
            "If it involves work information, report it right away. Reporting quickly is a strength, and it gives your team more options.",
          ],
          tips: [
            "Use made-up names and data in portfolio projects.",
            "Send files to a person or small group instead of making a public link.",
            "Look once at the whole image before you post it.",
          ],
        },
      ],
      keyTerms: [
        { term: "Metadata", definition: "Data about data, such as who created a file, when, or where." },
        { term: "Redaction", definition: "Permanently removing sensitive information from a file." },
        { term: "API key", definition: "A secret value that lets one program access another service." },
      ],
      keyTakeaways: "Check the edges, remove what's sensitive, and inspect the final copy. If a secret slips through anyway, replace the secret.",
      takeaway: "Take a screenshot using made-up information. Crop it, save it, and look for three things you wouldn't want a stranger to see.",
    },
    {
      slug: "encryption-and-hashing",
      title: "Encryption and Hashing, Without the Math",
      introduction: "Encryption and hashing protect your messages, passwords, and files every day. In this lesson, you'll learn what each one does and how to tell them apart.",
      sections: [
        {
          title: "Encryption: locked, with a key",
          body: [
            "Encryption turns readable information, called plaintext, into unreadable information, called ciphertext. Someone with the right key can turn it back.",
            "Symmetric encryption uses one secret key to lock and unlock. It's fast, but both sides need the same key. Asymmetric encryption uses a pair: a public key anyone can have and a private key that stays private. When you visit a site over HTTPS, your browser and the site use public key cryptography to verify and set up the connection, then switch to faster symmetric encryption for the data itself.",
          ],
        },
        {
          title: "Hashing: a fingerprint",
          body: [
            "A hash function turns any input into a fixed-length value. It's designed to go one way, so there's no key that turns the result back into the original.",
            "Change one letter, and the result changes completely. Here's the start of the SHA-256 hash for two nearly identical words:",
          ],
          code: "hello  ->  2cf24dba5fb0a30e...\nHello  ->  185f8db32271fe25...",
        },
        {
          title: "When each one is used",
          body: [
            "Use encryption when someone needs to read the information later. Use hashing when you need to check whether something is the same. That supports integrity, the I in the CIA triad.",
            "Websites should store password hashes, not the passwords themselves, along with a random value called a salt so two people with the same password don't end up with the same hash. If a company can email you your current password, that's a warning sign.",
          ],
          tips: [
            "Turn on device encryption and use a strong screen lock.",
            "Compare a download's hash when the publisher provides one.",
            "Remember that encryption protects data from outsiders, not from someone who's signed in as you.",
          ],
        },
      ],
      keyTerms: [
        { term: "Encryption", definition: "Scrambling information so it takes the right key to read it." },
        { term: "Hash function", definition: "A one-way process that produces a fixed-length value from any input." },
        { term: "Salt", definition: "Random data added to a password before it's hashed." },
      ],
      keyTakeaways: "Encryption keeps information private and can be reversed with a key. Hashing helps you check that information hasn't changed, and it isn't meant to be reversed.",
      takeaway: "Check whether device encryption is on for your phone or laptop. The setting is usually listed under privacy or security.",
    },
    {
      slug: "use-ai-tools-safely",
      title: "Use AI Tools Safely",
      introduction: "AI can help you write, study, and solve problems. It can also be confidently wrong. In this lesson, you'll learn how to get the benefits while protecting your information.",
      sections: [
        {
          title: "Think before you paste",
          body: [
            "I build projects with AI, so I'm not here to talk you out of using it. Just treat a chat box like any other place you might share information. Depending on the service and your settings, what you type may be stored, reviewed, or used to improve the product.",
            "Leave out passwords, government ID numbers, medical records, and anything that belongs to your employer or a client. If you need help with a real document, swap in fake names and numbers first.",
          ],
        },
        {
          title: "Check the answer",
          body: [
            "An AI tool can produce an answer that sounds certain and isn't true. These mistakes are often called hallucinations. It may invent a source, a command, or a policy.",
            "For anything that affects your money, health, legal situation, or systems, verify the answer with a source you trust. Don't run code you don't understand, and ask what each part does before you try it. That's a good way to learn, too.",
          ],
        },
        {
          title: "Watch what you connect",
          body: [
            "Some assistants can read your email, open files, or take actions for you. That's useful, and it means a mistake can travel further. Hidden instructions in a web page or document may even try to steer the assistant. This is called prompt injection, and we'll cover it in the Threats module.",
            "Scammers use AI as well. Polished writing is no longer a sign that a message is real, and a familiar voice can be copied. Verify through another channel.",
          ],
          tips: [
            "Review the privacy and data settings of each AI tool you use.",
            "Follow your school's or employer's AI policy.",
            "Give connected tools the least access they need.",
            "Keep a person in charge of anything that sends, spends, or deletes.",
          ],
        },
      ],
      keyTerms: [
        { term: "Generative AI", definition: "AI that creates text, images, code, or other content based on a prompt." },
        { term: "Hallucination", definition: "An AI answer that sounds believable but is false or unsupported." },
        { term: "Human in the loop", definition: "A person reviews or approves what an AI system does." },
      ],
      keyTakeaways: "Use AI as a helper, not an authority. Protect what you put in, verify what comes out, and stay in charge of what it can do.",
      takeaway: "Open the data or privacy settings in one AI tool you use. Find out whether your chats can be used for training and choose the setting you're comfortable with.",
    },
    {
      slug: "help-your-family-stay-safer-online",
      title: "Help Your Family Stay Safer Online",
      introduction: "Security works better when we do it together. In this lesson, you'll learn how to help the people you love without scaring or shaming them.",
      sections: [
        {
          title: "Lead with kindness",
          body: [
            "When I collected scam stories from people in my Alaska community, one thing stood out. These were smart, caring people who were caught during ordinary moments. Someone was running payroll. Someone was answering the phone.",
            "Shame keeps people quiet, and quiet helps scammers. Try saying, “This could happen to anyone. I'm glad you told me.” It keeps the door open for the next conversation.",
          ],
        },
        {
          title: "Agree on a plan before you need it",
          body: [
            "Scammers may pretend to be a grandchild in trouble or a spouse with a new number. Choose a family code word that you never post or text. If someone calls in a panic, ask for it. If they don't know it, hang up and call the person on a number you already have.",
            "This helps during deployments, moves, and travel, when unusual messages can seem more believable.",
          ],
        },
        {
          title: "Take one small step at a time",
          body: [
            "Nobody wants a two-hour lecture at dinner. Choose one task, do it together, and stop there. With kids and teens, ask what they're seeing online before you tell them what to avoid. They may know about scams you've never heard of.",
          ],
          tips: [
            "Set up MFA on one important account together.",
            "Turn on automatic updates for a relative who's comfortable with that.",
            "Agree that nobody sends money or gift cards because of one call or message.",
            "Decide who to call when something feels off.",
          ],
        },
      ],
      keyTerms: [
        { term: "Security culture", definition: "The shared habits and attitudes a group has around staying safe." },
        { term: "Code word", definition: "A private word that helps your family confirm who's really calling." },
        { term: "Vishing", definition: "Phishing that happens through voice calls or voice messages." },
      ],
      keyTakeaways: "People protect each other best when they feel safe speaking up. A kind conversation and one simple plan can do more than a long list of rules.",
      takeaway: "Choose a family code word this week, in person or by phone, and agree on when you'd use it.",
    },
  ],
};
