import { pageMetadata } from "@/app/pageMetadata";
import ResearchLibrary, { type ResearchBook } from "./ResearchLibrary";
import Link from "next/link";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { getResearchArticles } from "./articleData";
import { researchCategories, featuredResearchSlugs } from "./categories";
import "./research.css";

export const metadata = pageMetadata({
  title: "Cybersecurity Research Library",
  description:
    "Cybersecurity students and career changers can explore threat profiles, hands-on lab notes, AI security research, and lessons from building a career in IT.",
  alternates: { canonical: "/research" },
});

export default function ResearchPage() {
  const researchArticles = getResearchArticles();
  const featured = new Set(researchCategories.map(({ label }) =>
    researchArticles.find((article) => article.category === label && article.slug === featuredResearchSlugs[label])?.slug
    ?? researchArticles.find((article) => article.category === label)?.slug
  ));
  const books = researchArticles.map<ResearchBook>((article) => ({
    href: `/research/${article.slug}`,
    title: article.title,
    description: article.description,
    category: article.category,
    type: article.type,
    image: article.image,
    github: article.github,
    lastUpdated: article.lastUpdated,
    publishedAt: article.publishedAt,
    featured: featured.has(article.slug),
    spineTitle: article.spineTitle,
    bookStyle: article.bookStyle ?? (featured.has(article.slug) ? "distinguished" : undefined),
    bookmark: article.bookmark,
    tags: article.quickStart,
    keywords: [
      article.originalTitle, article.fileId, article.type, article.difficulty,
      ...article.quickStart, ...article.keywords, ...article.keyTakeaways, article.body,
    ].join(" "),
  }));
  books.sort((a, b) => Number(b.featured) - Number(a.featured));
  return (
    <>
      <Navbar />

      <main className="research-page intelligence-library">
        <section className="research-hero">
          <div className="research-overlay" />

          <div className="research-hero-copy">
            <h1>The Research <span>Library</span></h1>
          </div>
        </section>

        <ResearchLibrary books={books} />

        <nav className="research-buttons research-founder-links" aria-label="About the founder">
          {researchArticles.some(({ slug }) => slug === "get-to-know-me") && (
            <Link href="/research/get-to-know-me" className="research-btn primary">
              Start With My Story
            </Link>
          )}
          <Link href="/about" className="research-btn secondary">
            About the Founder
          </Link>
          <Link href="/credentials" className="research-btn secondary">
            View Credentials
          </Link>
        </nav>
      </main>

      <Footer />
    </>
  );
}
