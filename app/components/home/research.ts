import { getResearchArticles, type ResearchCategory } from "../../research/articleData";
import { featuredResearchSlugs } from "../../research/categories";

const topics: { label: string; category: ResearchCategory }[] = [
  { label: "AI security", category: "AI Security Research" },
  { label: "Threat intelligence", category: "Threat Intelligence" },
  { label: "Career research", category: "Career Field Notes" },
];

/* Plain-language summaries. An article without one here shows its own description. */
const summaries: Record<string, string> = {
  "securing-agentic-ai-with-threatlens": "What building a threat research tool taught me about limiting what an AI is allowed to do.",
  "when-systems-falter": "What a reported credential exposure, a Microsoft 365 outage and an FAA AI rollout can teach us about planning for failure.",
  "shinyhunters": "What hackers claimed about the FBI’s jobs site, what the FBI acknowledged, and what was still unproven.",
  "ransomware-tic-brief": "How criminal groups lock up and steal data for money, and what organizations should protect first.",
  "common-resume-mistakes": "Ten mistakes that can slow down hiring, and how to describe your experience accurately.",
  "things-i-wish-i-knew-before-breaking-into-tech": "Lessons on building experience, handling rejection and using the skills you already have.",
};

type Article = ReturnType<typeof getResearchArticles>[number];

function briefs(pick: (articles: Article[], category: ResearchCategory) => Article | undefined) {
  return topics.flatMap(({ label, category }) => {
    const article = pick(getResearchArticles().filter(item => item.category === category), category);
    return article ? [{
      label,
      title: article.title,
      summary: summaries[article.slug] ?? article.description,
      date: article.publishedAt,
      href: `/research/${article.slug}`,
    }] : [];
  });
}

/** The newest article on each topic, leaving out the featured one so the page never repeats itself. */
export const latestBriefs = () =>
  briefs((articles, category) => articles
    .filter(({ slug }) => slug !== featuredResearchSlugs[category])
    .toSorted((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))[0]);

/** The article the Research Library already features on each topic. */
export const featuredBriefs = () =>
  briefs((articles, category) => articles.find(({ slug }) => slug === featuredResearchSlugs[category]));
