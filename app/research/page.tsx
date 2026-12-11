import type { Metadata } from "next";
import LibrarySearch from "../components/ui/LibrarySearch";
import Link from "next/link";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { getResearchArticles, type ResearchArticle } from "./articleData";
import { researchCategories, featuredResearchSlugs } from "./categories";
import "./research.css";

export const metadata: Metadata = {
  alternates: { canonical: "/research" },
};

function FeaturedResearchCard({
  article,
}: {
  article: ResearchArticle;
}) {
  return (
    <article className="featured-research-card card">
      {article.image ? (
        <div
          className="featured-research-image"
          style={{ backgroundImage: `url(${article.image})` }}
        />
      ) : (
        <div className="featured-research-image placeholder-image">
          <span>{article.type}</span>
        </div>
      )}

      <div className="featured-research-content">
        <div className="featured-research-meta">
          {article.fileId && <span>{article.fileId}</span>}
          <span>{article.type}</span>
          {article.difficulty && <span>{article.difficulty}</span>}
        </div>

        <p className="research-eyebrow">Featured File</p>

        <h3>{article.title}</h3>

        <p>{article.description}</p>

        <div className="library-card-tags">
          {article.quickStart.slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="featured-research-actions">
          <Link
            href={`/research/${article.slug}`}
            className="research-btn primary"
          >
            Open File
          </Link>

          {article.github && (
            <a
              href={article.github}
              target="_blank"
              rel="noopener noreferrer"
              className="research-btn secondary"
            >
              View GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ResearchPage() {
  const researchArticles = getResearchArticles();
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

              <Link
                href="/research/get-to-know-me"
                className="research-btn secondary"
              >
                Start With My Story
              </Link>
            </div>
          </div>
        </section>

        <LibrarySearch
          anchor="research-library"
          label="Search Research articles"
          noun="articles"
          hint="Find more articles by keyword, or choose a category to see all its articles."
          items={researchArticles.map((article) => ({
            href: `/research/${article.slug}`,
            title: article.title,
            description: article.description,
            category: article.category,
            meta: [article.difficulty, article.lastUpdated && "Updated " + article.lastUpdated]
              .filter(Boolean).join(" \u00b7 "),
            keywords: [
              article.originalTitle ?? "", article.fileId, article.type,
              article.difficulty, ...article.quickStart, ...article.keywords,
              ...article.keyTakeaways, article.body,
            ].join(" "),
          }))}
        >
        {/* CATEGORY NAVIGATION */}
        <nav className="research-jump-strip" aria-label="Research categories">
          {researchCategories.map((category) => (
            <a href={`#${category.id}`} key={category.id}>
              {category.eyebrow}
            </a>
          ))}
        </nav>

        {/* LIBRARY SECTIONS */}
        {researchCategories.map((category) => {
          const categoryFeaturedArticle = researchArticles.find(
            (article) =>
              article.category === category.label &&
              article.slug === featuredResearchSlugs[category.label]
          ) ?? researchArticles.find((article) => article.category === category.label);

          if (!categoryFeaturedArticle) return null;

          return (
            <section
              className="research-section"
              id={category.id}
              key={category.id}
            >
              <div className="research-section-header">
                <p className="research-eyebrow">{category.eyebrow}</p>

                <h2>{category.title}</h2>

                <p>{category.description}</p>
              </div>

              <FeaturedResearchCard article={categoryFeaturedArticle} />
            </section>
          );
        })}

        </LibrarySearch>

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
