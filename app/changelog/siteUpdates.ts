export type ChangelogItem = {
  date: string;
  title: string;
  description: string;
  href: string;
  items: string[];
};

export const siteUpdates: ChangelogItem[] = [
  {
    date: "December 2026",
    title: "Browse the new Research Library",
    description: "Explore category shelves in Bookshelf View or switch to Catalog View. Search the full collection by keyword, filter by category, and open previews with article summaries, tags, and covers where available. The library remembers your preferred view.",
    href: "/research#research-library",
    items: ["Bookshelf View", "Catalog View", "Keyword search", "Category filters", "Article previews"],
  },
  {
    date: "December 2026",
    title: "Building ThreatLens, a local threat intelligence workbench",
    description: "The lab write-up documents public intelligence collection, verified snapshots, cited AI drafts, and human approval before export. It covers what was built and what remains ahead of the planned v0.1.0 release.",
    href: "/research/building-threatlens",
    items: ["ThreatLens", "Labs & Projects", "Threat intelligence", "Human review"],
  },
  {
    date: "December 2026",
    title: "What ThreatLens taught me about securing agentic AI",
    description: "A companion AI Security Research article explains how explicit, tool-free model calls, evidence checks, and review of the exact draft limit what AI can do in ThreatLens.",
    href: "/research/securing-agentic-ai-with-threatlens",
    items: ["ThreatLens", "AI Security Research", "Agentic AI", "Citation checks"],
  },
  {
    date: "December 2026",
    title: "Research articles now use Markdown",
    description: "Markdown files feed both library views and keyword search while keeping existing article links. Featured selections have clearer covers and reorganized image paths.",
    href: "/research",
    items: ["Markdown", "Research publishing", "Featured articles", "Cover images"],
  },
  {
    date: "November 2026",
    title: "When systems falter",
    description: "An operational resilience analysis draws lessons about credentials, service continuity, and AI adoption from reported events involving Brev, Microsoft 365, and the FAA.",
    href: "/research/when-systems-falter",
    items: ["AI Security Research", "Operational resilience", "Cloud security"],
  },
  { date: "October 2026", title: "The Next Chapter is taking shape", description: "A new planning hub organizes upcoming Digital Twin, Career Intelligence, Academy, Research Lab, Community, and founder-focused features across the five core areas of the Chronicles.", href: "/next-chapter", items: ["Digital Twin", "Career Roadmap", "Academy practice", "Future platform features"] },
  { date: "October 2026", title: "Career Intelligence is free while it grows", description: "Resume, LinkedIn, portfolio, and mentorship pages now share a simpler experience with focused inquiry forms, clear support options, helpful resources, and no costs while the service is being built out.", href: "/career", items: ["Resume Review and Rewrite", "Portfolio and GitHub options", "LinkedIn resources", "Free while building"] },
  { date: "October 2026", title: "A clearer path through the platform", description: "Navigation now connects Research Lab sections, Career Intelligence resources, The Next Chapter, and the Founder's Journey with more direct links and clearer labels.", href: "/", items: ["Research section links", "Next Chapter navigation", "Career resource links", "Founder's Journey label"] },
  { date: "October 2026", title: "I moved across the country for my career", description: "A new Career Journal entry about moving from Alaska to Utah for a career opportunity, returning home four days later, and learning that changing direction does not erase how far you have come.", href: "/research/moved-across-the-country", items: ["Career Journal", "Resilience", "Life Transitions", "Military Spouse Journey"] },
  { date: "October 2026", title: "Rewards for your next step", description: "My Journey now includes downloadable resume templates, AI career prompts, GitHub-based portfolio walkthroughs, and reminders that you are not alone in the process.", href: "/my-journey/rewards", items: ["Resume templates", "AI career prompts", "Portfolio walkthroughs", "Encouraging notes"] },
  { date: "October 2026", title: "A clearer way forward", description: "Cyber Grad Chronicles is now organized around five connected core areas so learning, career development, research, community, and the founder story each have a clear home.", href: "/", items: ["Academy", "Career Intelligence", "Research Lab", "Community", "About the Founder"] },
  { date: "October 2026", title: "Your Command Center", description: "My Journey now gives visitors a focused place to see learning progress, milestones, career direction, and rewards without confusing it with the founder's personal Journey page.", href: "/my-journey", items: ["Summary progress cards", "Learning path progress", "Career Path actions", "Milestone tracking"] },
  { date: "September 2026", title: "A more intentional visual system", description: "The platform is moving toward a warmer technical feel: charcoal surfaces, soft gold lighting, rounded cards, subtle glows, nature-inspired details, and a consistent type system.", href: "/", items: ["Elevated dashboard cards", "Circular progress visuals", "Polished hover states", "Global typography"] },
];
