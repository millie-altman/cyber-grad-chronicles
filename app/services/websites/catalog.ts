export const packages = [
  {
    name: "Cyber Portfolio Site",
    price: 249,
    description: "A one-page portfolio website for cybersecurity job seekers: about, projects, resume and links, mobile-friendly, deployed with your custom domain connected.",
    href: process.env.NEXT_PUBLIC_STRIPE_PORTFOLIO_SITE,
  },
  {
    name: "Website Starter",
    price: 499,
    description: "Up to 3 pages, mobile-responsive, contact form, and basic SEO setup: page titles and descriptions, sitemap, and Google Search Console. No automations.",
    href: process.env.NEXT_PUBLIC_STRIPE_WEBSITE_STARTER,
  },
  {
    name: "Website Pro",
    price: 999,
    description: "Up to 6 pages plus a blog, with full SEO and AI-search setup: schema markup, Google and Bing indexing, llms.txt and analytics. No automations.",
    consult: true,
  },
  {
    name: "Website + Workflows",
    price: 1499,
    description: "Everything in Website Pro plus business automations: online booking, Stripe checkout, an intake form routed to email or a spreadsheet, and newsletter signup.",
    consult: true,
  },
  {
    name: "Website + Workflows + AI",
    price: 2250,
    description: "Everything in Website + Workflows plus AI: a website FAQ assistant trained on your content, AI-search optimization, and a local AI content-agent kit set up with your brand voice.",
    consult: true,
  },
] as const;

export const addons = [
  {
    name: "Workflow Automation",
    price: 350,
    description: "Add automations to an existing website: booking, payment links, intake form routing and newsletter signup, connected and tested.",
    href: process.env.NEXT_PUBLIC_STRIPE_WORKFLOW_ADDON,
  },
  {
    name: "AI Assistant",
    price: 500,
    description: "Set up an AI assistant for your site or business: an FAQ chatbot trained on your content, or a local content agent tuned to your brand voice.",
    href: process.env.NEXT_PUBLIC_STRIPE_AI_ADDON,
  },
  {
    name: "Security & SEO Audit",
    price: 149,
    description: "A written audit of your website covering security headers, broken links, SEO and AI-search readiness, with a prioritized fix list.",
    href: process.env.NEXT_PUBLIC_STRIPE_SITE_AUDIT,
  },
] as const;

export const carePlan = {
    name: "Care Plan",
    price: 79,
    description: "Monthly website care: updates, broken-link and uptime checks, backups, a short monthly report, and up to 1 hour of small edits.",
    href: process.env.NEXT_PUBLIC_STRIPE_CARE_PLAN,
} as const;
