import type { AcademyModule } from "../academyData";

export const cloud: AcademyModule = {
  slug: "cloud",
  number: "05",
  title: "Cloud",
  description: "Understand what the cloud really is, who's responsible for protecting it, and how to share, connect, and configure with care.",
  image: "/images/academy/cloud-academy.png",
  lessons: [
    {
      slug: "cloud-basics",
      title: "The Cloud in Plain Language",
      introduction: "You've been using the cloud for years, even if nobody explained it to you. In this lesson, you'll learn what it is and which parts of its security are yours.",
      sections: [
        {
          title: "Somebody's computer, somewhere else",
          body: [
            "Cloud computing means using remote computers, storage, and applications over the internet instead of running everything on a device in front of you. Your email, streaming shows, and shared documents probably all live there.",
            "Those computers sit in real buildings called data centers, with locks, power, cooling, and people who maintain them. The word “cloud” makes it sound weightless. It isn't.",
          ],
        },
        {
          title: "Security is shared",
          body: [
            "The shared responsibility model describes who protects what. The provider secures the infrastructure that runs the service. You're responsible for how you use it: your password, your settings, and who you share with.",
            "Think of an apartment building. The owner maintains the entrance and the wiring. You still have to lock your own door and decide who gets a key.",
          ],
        },
        {
          title: "Why organizations use it",
          body: [
            "Cloud services can grow quickly when demand rises, and people can reach them from almost anywhere. For military spouses and remote workers, that flexibility can make a career portable.",
            "The same convenience creates risk. A new server or public folder can be created in minutes, sometimes before anyone thinks about protecting it. And when a major provider has an outage, many organizations feel it at once.",
          ],
          tips: [
            "Protect your cloud account with MFA.",
            "Store only what you need to keep.",
            "Know how you'd get your files if the service were down for a day.",
          ],
        },
      ],
      keyTerms: [
        { term: "Cloud computing", definition: "Using remote servers, storage, and applications over the internet." },
        { term: "Data center", definition: "A physical building that houses the servers behind cloud services." },
        { term: "Shared responsibility model", definition: "The division of security duties between a cloud provider and its customer." },
      ],
      keyTakeaways: "The cloud is real computers run by someone else. The provider protects the building, and you protect your keys and your choices.",
      takeaway: "Name three cloud services you use. For each one, write one thing the provider protects and one thing that's up to you.",
    },
    {
      slug: "public-wifi-and-mobile-safety",
      title: "Public Wi-Fi and Mobile Safety",
      introduction: "Airports, coffee shops, hotel lobbies. If you travel or move a lot, you'll use networks you don't control. In this lesson, you'll learn which risks matter and which ones get exaggerated.",
      sections: [
        {
          title: "What's changed, and what hasn't",
          body: [
            "Years ago, a lot of web traffic traveled unencrypted, and public Wi-Fi was much riskier. Today most sites and apps use HTTPS, which protects what you send even on a shared network.",
            "Some risks remain. An attacker can set up an evil twin, which is a fake hotspot with a believable name. A sign-in page can ask for more than it should. And someone can simply look over your shoulder.",
          ],
        },
        {
          title: "Connect with intention",
          body: [
            "Ask an employee for the exact network name. If your browser shows a security warning, don't click through it. For banking or work, your phone's hotspot or mobile data is a good choice when you have it.",
            "A VPN can add privacy on a network you don't trust. It can't tell you whether a website or message is honest, so your other habits still count.",
          ],
        },
        {
          title: "Your phone is the bigger prize",
          body: [
            "Think about what's on it: email, bank apps, photos, and authenticator codes. For most of us, a lost or stolen phone is a more likely problem than a hacker in the coffee shop.",
            "Use a strong passcode, set the screen to lock quickly, and turn on device tracking. Then hide message previews on the lock screen so your codes aren't visible to whoever picks it up.",
          ],
          tips: [
            "Turn off automatic connection to open networks.",
            "Forget public networks when you're done.",
            "Install updates before you travel.",
            "Never install a profile or certificate that a hotspot asks for.",
            "Ask your carrier for an account PIN to help prevent SIM swapping.",
          ],
        },
      ],
      keyTerms: [
        { term: "Evil twin", definition: "A fake Wi-Fi network that imitates a real one." },
        { term: "HTTPS", definition: "The encrypted version of the protocol that connects you to websites." },
        { term: "SIM swapping", definition: "Tricking a phone carrier into moving your number to someone else's device." },
      ],
      keyTakeaways: "Public Wi-Fi is less frightening than it used to be, but it still calls for attention. Confirm the network, respect browser warnings, and protect the phone itself.",
      takeaway: "Turn on your phone's tracking feature, then sign in from another device to confirm you can find it.",
    },
    {
      slug: "cloud-sharing-permissions",
      title: "Understand Cloud Sharing Permissions",
      introduction: "“Anyone with the link” is one of the most convenient settings ever made, and one of the easiest to forget. In this lesson, you'll learn to share exactly as much as you mean to.",
      sections: [
        {
          title: "Two separate questions",
          body: [
            "Every time you share a file, you answer two questions. Who can open it? And what can they do once they're there?",
            "The audience might be specific people, everyone in an organization, or anyone with the link. The permission might be viewing, commenting, or editing. A file that anyone can view is very different from one that anyone can edit.",
          ],
        },
        {
          title: "Access you can't see right away",
          body: [
            "Files often inherit permissions from the folder they're in. You may remove a person from one document and find that they can still open it because they have access to the parent folder.",
            "Links travel, too. Someone can forward one, paste it into a chat, or leave it in a public page. If a link is open to anyone, assume that you don't know who has it.",
          ],
        },
        {
          title: "Close the loop",
          body: [
            "Imagine a group project. Classmates need to edit, the instructor needs to view, and nobody outside the class needs anything. When the project ends, so should the access.",
            "This is least privilege in everyday life, and it's the same thinking cloud security teams use. You're learning the habit at a smaller scale.",
          ],
          tips: [
            "Share with named people when you can.",
            "Give view access first and add more if someone needs it.",
            "Set an expiration date if the service offers one.",
            "Check permissions again after moving a file.",
          ],
        },
      ],
      keyTerms: [
        { term: "Permission", definition: "What a person is allowed to do with a file or resource." },
        { term: "Inherited access", definition: "Access a file receives from the folder or workspace that contains it." },
        { term: "Access review", definition: "A regular check of who can reach what, and whether they still should." },
      ],
      keyTakeaways: "Before you share, decide who and how much. When the work is done, take the access back.",
      takeaway: "Open your cloud storage and find one file shared with anyone who has the link. Restrict it or remove the link if it's no longer needed.",
    },
    {
      slug: "connected-apps-and-cloud-access",
      title: "Connected Apps and Cloud Access",
      introduction: "“Sign in and allow access.” It takes one click, and it can last for years. In this lesson, you'll learn what you're agreeing to and how to take it back.",
      sections: [
        {
          title: "What that permission screen means",
          body: [
            "When you connect an app to your account, the service often gives it a token through a standard called OAuth. The app never sees your password, and that's good. But the token lets it act within the permissions you approved.",
            "Those permissions are called scopes. “See your calendar” is narrow. “Read, send, and delete all your email” is not. Read the list and ask whether the app needs each one to do its job.",
          ],
        },
        {
          title: "Access that outlives its purpose",
          body: [
            "Closing the browser tab doesn't disconnect the app. Changing your password may not, either. An app you tried once can keep its access until you remove it or the token expires.",
            "Attackers know this. In consent phishing, they send a link to a real permission screen for a malicious app. The page is genuine, but the app isn't trustworthy.",
          ],
        },
        {
          title: "Clean house",
          body: [
            "Look for “connected apps,” “third-party access,” or “security” in your account settings. You'll probably find something you'd forgotten. Removing an app stops future access, but it may not erase data the app already copied. If that matters, contact the company and ask for deletion.",
            "The same goes for AI assistants. If one can read your files or send messages, review it just as carefully.",
          ],
          tips: [
            "Check who publishes an app before connecting it.",
            "Decline scopes that don't match the purpose.",
            "Don't connect work accounts to apps your employer hasn't approved.",
            "Put a yearly review on your calendar.",
          ],
        },
      ],
      keyTerms: [
        { term: "OAuth", definition: "A standard that lets apps access an account without receiving the password." },
        { term: "Token", definition: "A digital credential that proves an app or user has been given access." },
        { term: "Scope", definition: "The specific permissions an app is asking for." },
      ],
      keyTakeaways: "A connected app is like a spare key. Know who has one, know what it opens, and ask for it back when the job is done.",
      takeaway: "Review the connected apps on one account and remove at least one you don't use.",
    },
    {
      slug: "iaas-paas-and-saas",
      title: "IaaS, PaaS, and SaaS Explained",
      introduction: "Three acronyms, one question: how much are you managing yourself? In this lesson, you'll sort them out with a little help from pizza.",
      sections: [
        {
          title: "The pizza version",
          body: [
            "Suppose you want pizza tonight. You could rent a kitchen and make it yourself. You could buy a ready-made crust and add your own toppings. Or you could order one and open the box.",
            "Infrastructure as a service, or IaaS, is the rented kitchen: you get servers, storage, and networking, and you manage what runs on them. Platform as a service, or PaaS, is the ready-made crust: the provider runs the underlying system, and you bring your application. Software as a service, or SaaS, is delivery: you sign in and use it.",
          ],
        },
        {
          title: "Your responsibility shifts",
          body: [
            "With IaaS, you usually patch the operating system and configure the network yourself. With PaaS, the provider handles more of that, and you focus on your code and data. With SaaS, the provider runs nearly everything.",
            "Nearly. In all three, you're still responsible for your data, your accounts, and who has access. That part never leaves your side.",
          ],
        },
        {
          title: "Why analysts care",
          body: [
            "When something goes wrong, the service model tells you where to look and who to call. Can you see the server's logs, or does only the provider have them? Is the patch your job or theirs?",
            "Organizations often use all three at once, sometimes across more than one provider. Keeping track of that is real security work.",
          ],
          tips: [
            "IaaS example: a virtual machine you set up and maintain.",
            "PaaS example: a hosting service that runs the code you give it.",
            "SaaS example: webmail or an online document editor.",
          ],
        },
      ],
      keyTerms: [
        { term: "IaaS", definition: "Rented computing infrastructure that you configure and manage." },
        { term: "PaaS", definition: "A managed environment for building and running applications." },
        { term: "SaaS", definition: "Ready-to-use software you reach over the internet." },
      ],
      keyTakeaways: "The more the provider manages, the less you maintain. But your data and your access decisions are yours in every model.",
      takeaway: "Sort five services you know into IaaS, PaaS, or SaaS. For one of them, write who's responsible for installing security updates.",
    },
    {
      slug: "cloud-identity-and-access",
      title: "Identity and Access in the Cloud",
      introduction: "In the cloud, there's no front door with a guard beside it. Identity does that job. In this lesson, you'll learn how teams decide who gets in and what they can touch.",
      sections: [
        {
          title: "Identity is the new front door",
          body: [
            "When people work from anywhere, being “inside the building” doesn't mean much. Identity and access management, or IAM, covers the tools and routines a team uses to create accounts, set their permissions, and remove them when they're no longer needed.",
            "You already know the core ideas from Cybersecurity 101: authentication, authorization, and least privilege. IAM is where they become daily work. A third idea joins them here: accounting, which means keeping a record of who did what.",
          ],
        },
        {
          title: "Roles make access manageable",
          body: [
            "Imagine assigning permissions one by one to 300 employees. Somebody would miss something by lunch. With role-based access control, you give permissions to a role, such as “billing” or “support,” and then assign people to it.",
            "Separation of duties adds another safeguard. The person who requests a payment shouldn't be the only one who can approve it.",
          ],
        },
        {
          title: "Machines have identities, too",
          body: [
            "Programs, scripts, and AI agents also need access, usually through service accounts or API keys. They're easy to overlook because nobody complains when a script has too much power.",
            "Never place a key directly in code you publish. People and automated tools search public repositories for them constantly. If one gets exposed, revoke it and create a new one.",
          ],
          tips: [
            "Require MFA, beginning with administrators.",
            "Use administrator accounts only for administrator tasks.",
            "Remove access on the day someone leaves.",
            "Prefer short-lived credentials over permanent ones.",
          ],
        },
      ],
      keyTerms: [
        { term: "IAM", definition: "Identity and access management: how organizations manage users and their permissions." },
        { term: "Role-based access control", definition: "Granting permissions based on someone's role." },
        { term: "Separation of duties", definition: "Dividing important tasks so no one person controls the whole process." },
        { term: "Service account", definition: "An identity used by a program rather than a person." },
      ],
      keyTakeaways: "In the cloud, access decisions are security decisions. Give roles only what they need, protect administrators, and remember the accounts that don't belong to people.",
      takeaway: "Design three roles for an imaginary bakery's website. List what each can do, and one thing each shouldn't be able to do.",
    },
    {
      slug: "cloud-misconfigurations",
      title: "Cloud Misconfigurations and How to Prevent Them",
      introduction: "Sometimes nobody breaks in, because the door was never closed. In this lesson, you'll learn how small settings turn into big exposures and how teams catch them.",
      sections: [
        {
          title: "A setting, not a superpower",
          body: [
            "A misconfiguration is a setting that leaves a system less secure than it should be. A storage folder is public. A database accepts connections from the entire internet. A test account still has its default password.",
            "It's common enough that security misconfiguration holds the number two spot on the OWASP Top 10 for 2025. Attackers use automated scans to look for these openings, so “nobody knows this is here” isn't protection.",
          ],
        },
        {
          title: "How it happens to good teams",
          body: [
            "Someone opens access to test something at 4:45 on a Friday. It works. They mean to close it on Monday, and then Monday happens.",
            "Cloud environments change quickly, and people are busy. That's why teams rely on processes instead of memory. A baseline is a documented, approved configuration that you can compare the current one against. When something drifts, you'll see it.",
          ],
        },
        {
          title: "Prevent, detect, correct",
          body: [
            "Many teams describe their setup in files, an approach called infrastructure as code. Changes can be reviewed, tracked, and reversed. Automated checks then look for risky settings.",
            "It matters for small projects as well. If you build a website or lab in the cloud, you're the security team. I say that as someone who runs one.",
          ],
          tips: [
            "Make new resources private by default.",
            "Turn on logging before you need it.",
            "Set a billing alert. An unexpected bill can be an early sign of misuse.",
            "Delete test resources when you're finished.",
          ],
        },
      ],
      keyTerms: [
        { term: "Misconfiguration", definition: "A setting that leaves a system more exposed than intended." },
        { term: "Baseline configuration", definition: "A written record of how a system should be set up, so you can spot changes." },
        { term: "Infrastructure as code", definition: "Setting up and managing systems through files instead of by hand." },
      ],
      keyTakeaways: "Many cloud exposures begin with an ordinary setting. Start private, write down what “right” looks like, and check for drift.",
      takeaway: "Pick one online account or project and write a five-line baseline: how it should be set. Then compare it with how it's set today.",
      sources: [{ label: "OWASP Top 10: 2025", url: "https://top10.owasp.org/2025/" }],
    },
  ],
};
