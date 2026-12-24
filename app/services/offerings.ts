import { addons, carePlan, packages } from "./websites/catalog";

export type Offering = {
  name: string;
  price: number;
  href?: string;
  description: string;
  includes: string[];
  monthly?: boolean;
};

export function offeringId(item: Offering) {
  return item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export const reviews: Offering[] = [
  {
    name: "Resume Review", price: 30, href: process.env.NEXT_PUBLIC_STRIPE_RESUME_REVIEW,
    description: "Get written feedback on how well your resume fits one target role.",
    includes: ["Content and readability review", "Before-and-after examples", "Prioritized edits"],
  },
  {
    name: "Resume Rewrite", price: 60, href: process.env.NEXT_PUBLIC_STRIPE_RESUME_REWRITE,
    description: "Receive a rewritten resume tailored to one cybersecurity role.",
    includes: ["Reworked summary and experience", "Role-specific skills and keywords", "ATS-friendly formatting"],
  },
  {
    name: "LinkedIn Review", price: 25, href: process.env.NEXT_PUBLIC_STRIPE_LINKEDIN_REVIEW,
    description: "Make it easier for recruiters to see where your experience fits.",
    includes: ["Headline and About feedback", "Experience and skills review", "Suggested wording changes"],
  },
  {
    name: "GitHub Review", price: 20, href: process.env.NEXT_PUBLIC_STRIPE_GITHUB_REVIEW,
    description: "Find out what a hiring manager sees when they open your GitHub profile.",
    includes: ["One profile and up to five repositories", "README and organization feedback", "Ways to show your technical work"],
  },
  {
    name: "Portfolio Review", price: 20, href: process.env.NEXT_PUBLIC_STRIPE_PORTFOLIO_REVIEW,
    description: "Get a prioritized list of improvements for one portfolio website.",
    includes: ["Structure and navigation", "Project write-ups", "Clarity and calls to action"],
  },
  {
    name: "Interview Prep Guide", price: 35, href: process.env.NEXT_PUBLIC_STRIPE_INTERVIEW_PREP,
    description: "Prepare for one position with a personalized written guide.",
    includes: ["Likely interview questions", "Examples from your experience", "Stories and talking points to practice"],
  },
];

export const bundles: Offering[] = [
  {
    name: "Foundation Bundle", price: 65, href: process.env.NEXT_PUBLIC_STRIPE_FOUNDATION,
    description: "See how your resume and profiles fit together before you start applying.",
    includes: ["Resume review", "LinkedIn review", "GitHub review", "Prioritized action plan"],
  },
  {
    name: "Career Presence Bundle", price: 95, href: process.env.NEXT_PUBLIC_STRIPE_PRESENCE,
    description: "Pair a full resume rewrite with feedback on your professional profiles and projects.",
    includes: ["Resume rewrite", "LinkedIn and GitHub reviews", "Portfolio review", "Cross-platform action plan"],
  },
  {
    name: "Complete Career Review", price: 145, href: process.env.NEXT_PUBLIC_STRIPE_COMPLETE,
    description: "Prepare your application materials and interview answers for the same target role.",
    includes: ["Resume rewrite", "LinkedIn, GitHub and portfolio reviews", "Prioritized action plan", "Written interview prep guide"],
  },
];

const websiteDetails: Record<string, Pick<Offering, "description" | "includes">> = {
  "Cyber Portfolio Site": {
    description: "Give employers one place to explore your cybersecurity work.",
    includes: ["Mobile-friendly, single-page site", "About, projects, resume and links", "Deployment and custom domain connection"],
  },
  "Website Starter": {
    description: "Launch a small business site with a clear way for visitors to reach you.",
    includes: ["Up to three responsive pages", "Contact form", "Page titles, descriptions and sitemap", "Google Search Console setup"],
  },
  "Website Pro": {
    description: "Publish articles and track how people discover your business.",
    includes: ["Up to six pages plus a blog", "Schema markup and llms.txt", "Google and Bing indexing", "Analytics setup"],
  },
  "Website + Workflows": {
    description: "Add booking, payments and automated intake to Website Pro.",
    includes: ["Everything in Website Pro", "Online booking and Stripe checkout", "Intake routed to email or a spreadsheet", "Newsletter signup"],
  },
  "Website + Workflows + AI": {
    description: "Help visitors get answers and create content in your brand voice.",
    includes: ["Everything in Website + Workflows", "FAQ assistant trained on your content", "AI search optimization", "Local AI content agent setup"],
  },
  "Workflow Automation": {
    description: "Connect and test the tools on your existing site.",
    includes: ["Booking and payment links", "Intake form routing", "Newsletter signup"],
  },
  "AI Assistant": {
    description: "Choose a website FAQ chatbot or a local content assistant.",
    includes: ["Assistant setup", "Your content as the source", "FAQ answers or on-brand drafts"],
  },
  "Security & SEO Audit": {
    description: "Get a written audit with a prioritized list of fixes.",
    includes: ["Security header checks", "Broken links", "SEO and AI search readiness"],
  },
  "Care Plan": {
    description: "Keep your site updated with ongoing monthly maintenance.",
    includes: ["Updates and backups", "Uptime and broken-link checks", "Monthly report", "Up to one hour of small edits"],
  },
};

function website(item: (typeof packages)[number] | (typeof addons)[number] | typeof carePlan): Offering {
  return { ...item, ...websiteDetails[item.name] };
}

export const sites = packages.map(website);
export const extras = addons.map(website);
export const care = { ...website(carePlan), name: "Website Care Plan", monthly: true };
export const serviceNames = [...reviews, ...bundles, ...sites, ...extras, care].map(item => item.name);
