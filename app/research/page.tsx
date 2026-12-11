import type { Metadata } from "next";
import ResearchLibrary, { type ResearchBook } from "./ResearchLibrary";
import Link from "next/link";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { getResearchArticles } from "./articleData";
import { researchCategories, featuredResearchSlugs } from "./categories";
import "./research.css";

export const metadata: Metadata = {
  alternates: { canonical: "/research" },
};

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
    bookStyle: article.bookStyle ?? (/threat\s*lens/i.test(article.title) ? "distinguished" : undefined),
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
        {/* HERO */}
        <section className="research-hero">
          <div className="research-overlay" />

          <div className="research-hero-copy">
            <p className="research-eyebrow">
              Threat Intelligence • Research • Learning in Public
            </p>

            <h1>
              Intelligence <span>Library</span>
            </h1>

            <div className="research-title-line" />

            <p>
              A curated archive of threat briefs, actor profiles, malware case
              studies, AI security research, lab notes, career field notes, personal reflections, and cyber awareness
              resources built through documented practice.
            </p>


            <div className="research-stats" aria-label="Library overview">
              <span>{researchArticles.length} articles</span>
              <span>{researchCategories.length} topics</span>
              <span>Research, projects, and practical guides</span>
            </div>

            <div className="research-buttons">
              <Link href="#research-library" className="research-btn primary">
                Find an article
              </Link>

              {researchArticles.some(({ slug }) => slug === "get-to-know-me") && (
                <Link
                  href="/research/get-to-know-me"
                  className="research-btn secondary"
                >
                  Start With My Story
                </Link>
              )}
            </div>
          </div>
        </section>

        <ResearchLibrary books={books} />

        {/* CLOSING CALLOUT */}
        <section className="research-callout">
          <div>
            <p className="research-eyebrow">Why This Library Exists</p>

            <h2>
              Building from Alaska taught me to document the work before
              the opportunity arrived.
            </h2>

            <p>
              Every file in this library is part of that record: a lab, reflection,
              research brief, technical project, or resource created while building my
              path into technology and cybersecurity.
            </p>

            <div className="research-buttons">
              <Link href="/journey" className="research-btn primary">
                Read the Journey
              </Link>

              <Link href="/credentials" className="research-btn secondary">
                View Credentials
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
