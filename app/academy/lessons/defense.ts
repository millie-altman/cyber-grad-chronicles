import type { AcademyModule } from "../academyData";

export const defense: AcademyModule = {
  slug: "defense",
  number: "04",
  title: "Defense",
  description: "Layer your protection, read the evidence, and learn how security teams detect, respond, and recover.",
  image: "/images/academy/defense-academy.png",
  lessons: [
    {
      slug: "defense-in-depth-at-home",
      title: "Defense in Depth at Home",
      introduction: "Every protection has a weak spot. In this lesson, you'll learn how layers cover for each other, using a network you already know: your own.",
      sections: [
        {
          title: "Why one lock isn't enough",
          body: [
            "Defense in depth is a layered approach to security. If one control fails, another is there to slow things down.",
            "Think about winter in Alaska. You don't rely on one very good coat. You wear layers, because the weather changes and zippers break. Security works the same way.",
          ],
        },
        {
          title: "Let's build your layers",
          body: [
            "Start with accounts: unique passwords and MFA. Next, protect devices with updates, screen locks, and trusted downloads. Then look at the network, which usually means your router. Finally, keep backups for the day something gets past all of it.",
            "Imagine that someone in your home clicks a bad link and enters a password. MFA may stop the sign-in. If it doesn't, a unique password keeps the damage to one account. If files are lost, the backup brings them back. No single layer had to be perfect.",
          ],
        },
        {
          title: "Give your router ten minutes",
          body: [
            "Your router stands between your home and the internet, and most of us only think about it when the Wi-Fi stops working. Open its app or settings page and look for these basics.",
          ],
          tips: [
            "Change the default administrator password.",
            "Use WPA3 encryption, or WPA2 if WPA3 isn't available.",
            "Turn on automatic firmware updates.",
            "Put guests and smart devices on a separate network.",
            "Turn off remote administration unless you need it.",
          ],
        },
      ],
      keyTerms: [
        { term: "Defense in depth", definition: "Using several layers of protection so one failure doesn't expose everything." },
        { term: "Firmware", definition: "The built-in software that runs a device such as a router." },
        { term: "WPA3", definition: "The newest generation of Wi-Fi security, which encrypts wireless traffic." },
      ],
      keyTakeaways: "You don't need one perfect defense. You need several reasonable ones that overlap, so a mistake stays small.",
      takeaway: "Open your router's app or settings page. Check for an update and confirm the administrator password isn't the one it came with.",
    },
    {
      slug: "respond-to-a-compromised-account",
      title: "Respond to a Compromised Account",
      introduction: "Finding out that someone is in your account is an awful feeling. In this lesson, you'll learn a calm order of steps so you don't have to think clearly while you're panicking.",
      sections: [
        {
          title: "Breathe, then get back in",
          body: [
            "Signs of a compromise include password resets you didn't request, messages you didn't send, and recovery details you don't recognize. Take a breath. You can work through this.",
            "Use a device you trust and go to the official site or app directly. Change the password to a new, unique one. Then sign out of all other sessions, because changing the password doesn't always remove someone who's already inside.",
          ],
        },
        {
          title: "Check for doors left open",
          body: [
            "Attackers often set up a way back in. In an email account, look for forwarding rules you didn't create. Check the recovery email, phone number, connected apps, and sign-in methods. Remove anything unfamiliar and turn on MFA.",
            "If you used the same password anywhere else, change those next, starting with financial accounts.",
          ],
        },
        {
          title: "Recover and tell people",
          body: [
            "Let your contacts know if scam messages went out under your name. Contact your bank right away about any charges you don't recognize. In the United States, you can report identity theft and get a recovery plan at IdentityTheft.gov.",
            "Then look back gently. What made this possible, and what's one change that would make it harder next time? Security teams call this a lessons learned review, and the point isn't blame.",
          ],
          tips: [
            "Write down dates, times, and what you noticed.",
            "Take screenshots before you delete evidence.",
            "Ignore anyone who promises to recover your account for a fee. Recovery scams target people who've just been hurt.",
            "If it's a work account, report it before you do anything else.",
          ],
        },
      ],
      keyTerms: [
        { term: "Compromised account", definition: "An account that someone else has accessed without permission." },
        { term: "Session", definition: "The period when you stay signed in after authenticating." },
        { term: "Containment", definition: "Limiting the damage an incident can cause." },
      ],
      keyTakeaways: "Regain control, close the doors that were left open, protect related accounts, and tell the people affected. You don't need to do it perfectly. You just need the next step.",
      takeaway: "Look at the active sessions and recovery details on your main email today, while nothing's wrong. Remove anything you don't recognize.",
      sources: [{ label: "IdentityTheft.gov", url: "https://www.identitytheft.gov/" }],
    },
    {
      slug: "read-security-alerts-and-logs",
      title: "Read Security Alerts and Logs",
      introduction: "One thing my labs taught me is that logs tell stories. In this lesson, you'll learn to read a small one and separate what happened from what you suspect.",
      sections: [
        {
          title: "What a log can tell you",
          body: [
            "A log is a system's diary. It notes what happened and when. An alert points to activity that may need attention. Neither one automatically means you're under attack.",
            "Start with the basics: when, who, where, what, and whether it worked. Here's a small, made-up example.",
          ],
          code: "2026-11-03 02:14:07 UTC  user=dana  src=203.0.113.45  action=login  result=FAIL\n2026-11-03 02:14:19 UTC  user=dana  src=203.0.113.45  action=login  result=FAIL\n2026-11-03 02:14:33 UTC  user=dana  src=203.0.113.45  action=login  result=FAIL\n2026-11-03 02:15:02 UTC  user=dana  src=203.0.113.45  action=login  result=SUCCESS",
        },
        {
          title: "Observation first, conclusion later",
          body: [
            "What do we know? Three failed logins were followed by a success, from one address, in under a minute. What don't we know? Whether it was Dana. She may be traveling, or she may have mistyped her password at 2 a.m., as many of us have.",
            "“Three failures, then a success” is an observation. “Dana's account was stolen” is a conclusion, and we haven't earned it yet. Next, you'd ask whether Dana recognizes the login, whether that address has been seen before, and what the account did afterward.",
          ],
        },
        {
          title: "True positives and false alarms",
          body: [
            "A true positive means the alarm rang and there really was a fire. A false positive means somebody burned the toast. A false negative is a fire with no alarm at all, and that's the one that worries analysts most.",
            "Triage means deciding which alerts to look at first. Tools can sort them, but your judgment still matters.",
          ],
          tips: [
            "Write down the time zone. Mixed time zones cause real confusion.",
            "Compare activity with what's normal for that person or system.",
            "Reach account security pages directly, never through a link in an alert email.",
            "Remove private details before you share a log.",
          ],
        },
      ],
      keyTerms: [
        { term: "Log", definition: "A system's running diary of what happened and when." },
        { term: "False positive", definition: "An alert that flags harmless activity as a threat." },
        { term: "Triage", definition: "Deciding what needs attention first and what can wait." },
      ],
      keyTakeaways: "Read what's there before you decide what it means. It's a strength to say, “Here's what I know, and here's what I'd check next.”",
      takeaway: "Using the sample log above, write a three-line timeline and one question you'd investigate before reaching a conclusion.",
    },
    {
      slug: "make-a-personal-response-plan",
      title: "Make a Personal Security Response Plan",
      introduction: "Security teams prepare for a bad day before it arrives. In this lesson, you'll do the same for yourself on a single page.",
      sections: [
        {
          title: "Find what everything depends on",
          body: [
            "For most of us, two things hold everything together: our main email and our phone. Email resets other passwords. The phone holds authenticator apps and receives codes. If you lost both on the same day, how would you get back in?",
            "Write down your most important accounts and what each one relies on. You may be surprised how many lead back to the same place.",
          ],
        },
        {
          title: "Write the plan",
          body: [
            "A business continuity plan helps an organization keep working through a disruption. Yours can be much simpler. Include who you'd call, how you'd reach your bank and phone carrier, and where your recovery codes are kept.",
            "Write down where the codes are, not the codes themselves. Keep a paper copy somewhere safe. If you're a military family or you move often, make sure the plan still works from a new address or a different time zone.",
          ],
        },
        {
          title: "Practice once",
          body: [
            "Teams run tabletop exercises, where they talk through a pretend incident without touching real systems. Try one with someone you trust: “I left my phone in an airport. What do I do first?”",
            "You'll find gaps, and that's what practice is for.",
          ],
          tips: [
            "Mark the phone as lost and lock it remotely.",
            "Call your carrier to suspend service.",
            "Sign in from another trusted device with a backup method.",
            "Review the plan when you move or change phones.",
          ],
        },
      ],
      keyTerms: [
        { term: "Business continuity plan", definition: "How an organization keeps its everyday work going during a disruption." },
        { term: "Tabletop exercise", definition: "A practice discussion of how you'd respond to a pretend incident." },
        { term: "Single point of failure", definition: "One thing that, if it stops working, takes everything else with it." },
      ],
      keyTakeaways: "A one-page plan gives you something steady to hold when you're stressed. Know what you depend on, write the steps down, and practice them once.",
      takeaway: "Write a one-page lost-phone plan with your contacts, official recovery routes, and the location of your backup codes.",
    },
    {
      slug: "incident-response-and-playbooks",
      title: "Incident Response and Playbooks",
      introduction: "What does a security team do when an alert turns out to be real? In this lesson, you'll learn how teams respond and why they don't make it up as they go.",
      sections: [
        {
          title: "Response is a cycle",
          body: [
            "Incident response is everything a team does from the moment something looks wrong until things are working again, plus what they learn from it. You'll often see it taught as six phases: preparation, detection and analysis, containment, eradication, recovery, and post-incident activity.",
            "NIST updated its incident response guidance in 2025. It now connects this work to the NIST Cybersecurity Framework: Govern, Identify, and Protect help you prepare, while Detect, Respond, and Recover happen during the incident. You'll run into both versions, and the thinking behind them is similar.",
          ],
        },
        {
          title: "What a playbook does",
          body: [
            "A playbook is a set of written steps for one kind of incident. There may be one for phishing, one for ransomware, and one for a lost laptop. It keeps the response consistent when people are tired or new.",
            "Let's walk through a phishing report. You receive it and record the details. You check the sender, links, and attachments safely. You find out who else got the message and whether anyone clicked. You help contain it, perhaps by blocking the sender and resetting a password. Then you document what happened and close the ticket.",
          ],
        },
        {
          title: "Knowing when to escalate",
          body: [
            "Escalation means passing an incident to someone with more experience or authority. It isn't an admission that you failed. It's part of the job, and waiting too long can turn a small problem into a large one.",
            "When you escalate, bring the facts: what you saw, when you saw it, what you've done, and what you're unsure about.",
          ],
          tips: [
            "Follow the playbook, and note anything that didn't fit.",
            "Preserve evidence before you change things.",
            "Write as you go. Your memory of 3 a.m. will not be good.",
            "Suggest improvements during the review afterward.",
          ],
        },
      ],
      keyTerms: [
        { term: "Incident response", definition: "How a team handles a security problem, from the first sign through the lessons learned." },
        { term: "Playbook", definition: "A guide that outlines the steps for handling a specific situation." },
        { term: "Escalation", definition: "Passing an incident to someone with the experience or authority to handle it." },
      ],
      keyTakeaways: "Good response is prepared, documented, and shared. A playbook gives you the steps, and good judgment tells you when to ask for help.",
      takeaway: "Write a five-step playbook for one situation at home, such as “someone clicked a suspicious link.”",
      sources: [{ label: "NIST SP 800-61 Rev. 3: Incident response recommendations", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final" }],
    },
    {
      slug: "siem-tools-and-detection",
      title: "SIEM Tools and How Teams Detect Threats",
      introduction: "Large organizations produce far more logs than anyone could read. In this lesson, you'll learn how teams bring that data together and find the parts that matter.",
      sections: [
        {
          title: "One place to look",
          body: [
            "A security information and event management tool, or SIEM, collects and analyzes log data from many sources. Instead of checking a laptop, a firewall, and a server one at a time, an analyst can search them together.",
            "Splunk, Google Security Operations, and Microsoft Sentinel are well-known commercial options. In my home lab, I use Wazuh, which is open source, along with Sysmon for more detailed Windows logs. You don't need an expensive license to start learning the ideas.",
          ],
        },
        {
          title: "From raw data to an alert",
          body: [
            "First, the SIEM collects the logs. Then it normalizes them, which means arranging different formats into a consistent structure. Finally, it analyzes them against rules. A rule might say, “Alert me when one account fails to log in ten times in five minutes.”",
            "Rules need tuning. If they're too sensitive, analysts drown in noise. If they're too loose, something slips by.",
          ],
        },
        {
          title: "The rest of the toolkit",
          body: [
            "An intrusion detection system, or IDS, monitors activity and alerts on possible intrusions. An intrusion prevention system, or IPS, can also step in and stop them. Endpoint detection and response tools, or EDR, watch individual devices. Packet capture tools like Wireshark and tcpdump let you look closely at network traffic.",
            "Tools change from job to job. The questions stay the same: What happened? Is it normal? What should I check next?",
          ],
          tips: [
            "Learn one tool well, then look for the same ideas in others.",
            "Practice writing a detection rule in plain English first.",
            "Create a few harmless failed logins in your own lab and find them.",
          ],
        },
      ],
      keyTerms: [
        { term: "SIEM", definition: "A tool that gathers logs from many places so a team can search them and get alerts." },
        { term: "IDS and IPS", definition: "Systems that detect possible intrusions. An IPS can also block them." },
        { term: "Normalization", definition: "Converting data from different sources into a consistent format." },
      ],
      keyTakeaways: "A SIEM brings evidence together, and rules point to what might matter. People still decide what it means.",
      takeaway: "Write one detection rule in plain English: what activity, how many times, over how long, and why it deserves attention.",
    },
    {
      slug: "firewalls-vpns-and-hardening",
      title: "Firewalls, VPNs, and Security Hardening",
      introduction: "Every open door you don't use is one you still have to guard. In this lesson, you'll learn how teams close the extras and protect what stays open.",
      sections: [
        {
          title: "Shrink the attack surface",
          body: [
            "Picture every door, window, and vent someone might use to get into a building. A system has those, too, and together they're called its attack surface. Security hardening means closing the ones you don't need and strengthening the rest.",
            "Much of it is wonderfully unglamorous. Remove software nobody uses. Disable unused ports and accounts. Change defaults. Install patches. My time in IT operations showed me how much there is to keep track of: devices, software, licenses, and vendors. You can't harden something you don't know you have.",
          ],
        },
        {
          title: "Firewalls and network zones",
          body: [
            "A firewall is the checkpoint for a network. It compares traffic with a set of rules, then lets it through or turns it away. A good starting rule is to deny traffic by default and allow only what's needed.",
            "Segmentation divides a network into smaller parts. If the guest Wi-Fi is separate from the payment system, trouble on one doesn't automatically reach the other. It's the same reason ships have watertight compartments.",
          ],
        },
        {
          title: "What a VPN does, and doesn't",
          body: [
            "A virtual private network, or VPN, encrypts your traffic between your device and the VPN provider or your workplace, and it hides your IP address from the sites you visit. That's useful for reaching company resources or using a network you don't control.",
            "It won't stop you from typing your password into a fake site, and it won't make a malicious download safe. You're also placing trust in the VPN provider, so choose one carefully.",
            "Many organizations are moving toward zero trust, which means no user or device is trusted automatically, even inside the network. Each request is verified.",
          ],
          tips: [
            "Keep your device's built-in firewall on.",
            "Remove apps and accounts you don't use.",
            "Keep a simple inventory of your devices.",
            "Record changes so you can undo them.",
          ],
        },
      ],
      keyTerms: [
        { term: "Security hardening", definition: "Closing the openings a system doesn't need and strengthening the ones it does." },
        { term: "Firewall", definition: "A checkpoint that decides which network traffic gets through." },
        { term: "Segmentation", definition: "Dividing a network into smaller parts to limit access and damage." },
        { term: "Zero trust", definition: "An approach that verifies every request instead of trusting anything by default." },
      ],
      keyTakeaways: "Remove what you don't need, protect what you do, and don't expect one tool to cover everything. Hardening is ongoing care, not a one-time project.",
      takeaway: "Harden one device today: confirm its firewall is on, install updates, and remove one app you don't use.",
    },
  ],
};
