// Case studies and capabilities for /services/ai-development.
// Every claim here is drawn from the published engineering journals in
// app/research/intelligence-collection/. Update both together.

export type CaseStudy = {
  name: string;
  status: string;
  summary: string;
  problem: string;
  built: string[];
  security: string[];
  evidence: string;
  stack: string;
  journal: string;
  github: string;
};

export const caseStudies: CaseStudy[] = [
  {
    name: "ThreatLens",
    status: "Built · preparing v0.1.0 release",
    summary:
      "A local threat intelligence workbench that collects public vulnerability and advisory data, keeps a verifiable history, and uses AI for research and drafting only when the operator asks.",
    problem:
      "Threat research means filtering fast-changing feeds, preserving where every claim came from, and keeping source statements separate from analyst judgment.",
    built: [
      "Collectors for CISA KEV, NIST NVD, FIRST EPSS, CISA advisories and approved RSS feeds",
      "Versioned JSON history with SHA-256 checksums and fallback to the newest verifiable snapshot",
      "FastAPI and Next.js interface for search, comparison, research and drafting",
      "Markdown export that requires a person to approve the exact text",
    ],
    security: [
      "The model has zero tools, and its citations are validated locally",
      "Approval is bound to a hash of the exact Markdown, so any edit revokes it",
      "Exact-host HTTPS allowlist, no redirects, bounded retries and response sizes",
      "Daily AI request limits and a switch that turns AI off entirely",
    ],
    evidence:
      "506 passing tests and 98.26% coverage recorded at the MVP gates. An independent Linux rerun on December 14, 2026 found 505 passed and 1 failed; that failure is documented and still being investigated.",
    stack: "Python, FastAPI, Pydantic, Next.js, React, OpenAI Responses API",
    journal: "/research/threatlens-engineering-journal",
    github: "https://github.com/millie-altman/threat-lens",
  },
  {
    name: "Path Lens",
    status: "Working prototype · auto-apply in development",
    summary:
      "A job search workspace that runs on your own computer. It matches a resume to a posting, drafts applications only from the user's own facts, and never submits without current approval.",
    problem:
      "Letting AI rewrite a resume invites invented skills, and automated apply tools can submit the wrong thing or submit to a form that changed.",
    built: [
      "Fit analysis that explains every match with the resume line behind it",
      "Resume and cover letter drafts built only from saved resume lines, with Word export",
      "Batch import of up to 250 jobs and optional Greenhouse and JSON-LD connectors",
      "Approval-gated form submission with confirmation receipts",
    ],
    security: [
      "Untraceable text or a missing screening answer blocks approval",
      "Mock AI mode by default; each live call shows the model, payload and estimated cost first",
      "Approvals expire after five minutes or any change, and the form is re-read right before posting",
      "Job postings are treated as untrusted data; logins, uploads, scripts and redirects are refused",
    ],
    evidence:
      "21 offline tests covering resume handling, AI action gating and the agent workflow, all passing on main in December 2026. Live connectors have been tested against local fixtures only.",
    stack: "Node.js, Python standard library, Playwright",
    journal: "/research/path-lens-engineering-journal",
    github: "https://github.com/millie-altman/path-lens",
  },
  {
    name: "Cyber Grad Chronicles",
    status: "Live",
    summary:
      "This site: a cybersecurity education, research and career platform where publishing an article is as simple as adding one Markdown file.",
    problem:
      "Learning material, proof of hands-on work and career guidance are usually scattered across many places.",
    built: [
      "Next.js App Router site deployed through Vercel",
      "Markdown research library where one file creates the shelf book, catalog entry, search text and sitemap entry",
      "Clerk-protected member area and Stripe-ready service checkout",
      "SEO metadata, Open Graph cards and structured data",
    ],
    security: [
      "Markdown is sanitized with an allowlist; only http, https and mailto links are allowed",
      "Draft flags keep unfinished work off the site",
      "Account pages protected by Clerk route protection",
      "Article metadata validation that fails loudly",
    ],
    evidence:
      "On December 14, 2026: ESLint with 0 errors, TypeScript passing, and 0 production dependency vulnerabilities from npm audit.",
    stack: "Next.js, React, TypeScript, Clerk, Vercel",
    journal: "/research/cyber-grad-chronicles-engineering-journal",
    github: "https://github.com/millie-altman/cyber-grad-chronicles",
  },
];

export const inDesign = [
  {
    name: "Secure MCP Server",
    note: "A defensive MCP server for testing what happens when an AI client calls tools across trust boundaries.",
    href: "/research/secure-mcp-server-engineering-journal",
  },
  {
    name: "Agentic SOC Analyst",
    note: "A human-supervised assistant that investigates synthetic alerts and drafts evidence-first findings.",
    href: "/research/agentic-soc-analyst-engineering-journal",
  },
];

export const capabilities = [
  {
    title: "AI assistants and agents",
    description:
      "Assistants that answer from your own content, and agents that draft, sort or prepare work for a person to approve. No privileged actions by default.",
  },
  {
    title: "Workflow automation",
    description:
      "Intake forms, booking, payments, email routing and the small repetitive steps between your tools, connected so they stop eating your week.",
  },
  {
    title: "Custom web applications",
    description:
      "Full-stack apps with Next.js, React, Python or Node.js, including dashboards, internal tools and data pipelines for public sources.",
  },
  {
    title: "Websites",
    description:
      "Portfolios and small-business sites with SEO, analytics and optional booking, checkout and AI. See the fixed-price packages.",
    href: "/services/websites",
  },
];

export const principles = [
  ["Humans approve what matters", "Anything that sends, submits, publishes or spends waits for a person, and the approval is tied to exactly what was approved."],
  ["Every output is traceable", "AI drafts point back to the source they came from, and untraceable claims are blocked rather than smoothed over."],
  ["Authorization lives in code", "Permissions, limits and allowlists are enforced by the application, never by asking a model nicely in a prompt."],
  ["Costs stay visible", "AI calls are capped, can be switched off, and show their estimated cost before they run."],
  ["The threat model is written down", "You get a plain-English list of risks, the controls for each, and what risk remains."],
] as const;
