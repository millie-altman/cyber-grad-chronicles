import { brandedTitle } from "@/app/pageMetadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import LocalBanner from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

import { getResearchArticles } from "../articleData";
import ResearchArticleIcon from "../ResearchArticleIcon";
import ResearchMarkdown from "../ResearchMarkdown";
import "../research.css";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getResearchArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getResearchArticles().find((article) => article.slug === slug);
  if (!article) notFound();

  return {
    title: article.title,
    description: article.description,
    keywords: [article.category, ...article.quickStart, ...article.keywords],
    alternates: { canonical: `/research/${article.slug}` },
    openGraph: {
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      title: brandedTitle(article.title),
      description: article.description,
      url: `/research/${article.slug}`,
      siteName: "Cyber Grad Chronicles",
      ...(article.image && {
        images: [{ url: article.image, alt: article.title }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      ...(article.image && { images: [article.image] }),
    },
  };
}

export default async function ResearchArticlePage({ params }: Props) {
  const { slug } = await params;
  const articles = getResearchArticles();
  const article = articles.find((article) => article.slug === slug);

  if (!article) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    author: { "@type": "Person", name: "Millie Altman" },
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    url: `https://cybergradchronicles.com/research/${article.slug}`,
  };

  const relatedArticles = articles.filter(
    (a) => a.slug !== article.slug && article.related.includes(a.slug)
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <LocalBanner />

      <main className="research-page research-watermark">
        <article className="library-article blog-post">
          <Link href="/research" className="back-link">
            ← Back to Intelligence Library
          </Link>

          <p className="eyebrow research-article-category">
            {!article.image && <ResearchArticleIcon category={article.category} size={18} />}
            {article.category}
            {article.type && ` • ${article.type}`}
          </p>

          <h1 className="blog-title">{article.title}</h1>

          {article.date && (
            <p className="last-updated">
              Published <time dateTime={article.date}>{article.publishedAt}</time>
              {article.updated && article.updated !== article.date && (
                <> · Updated <time dateTime={article.updated}>{article.lastUpdated}</time></>
              )}
            </p>
          )}

          <p className="blog-meta">{article.description}</p>

          <div className="quick-start-tags">
            {article.quickStart.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <nav className="research-reading-links" aria-label="Article sections">
            <a href="#article-analysis">Analysis</a>
            {article.keyTakeaways.length > 0 && <a href="#article-takeaways">Key takeaways</a>}
            {article.github && <a href="#article-source">Source research</a>}
            {relatedArticles.length > 0 && <a href="#article-related">Related reading</a>}
          </nav>

          {article.image && (
            <div
              className="library-article-hero"
              style={{ backgroundImage: `url(${article.image})` }}
            />
          )}

          <section className="article-section" id="article-analysis">
            <ResearchMarkdown body={article.body} />
          </section>

          {article.note && (
            <section className="personal-note">
              <p>{article.note}</p>
            </section>
          )}

          {article.keyTakeaways.length > 0 && (
            <section className="article-section" id="article-takeaways">
              <h2>Key Takeaways</h2>

              <ul>
                {article.keyTakeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>
          )}

          {article.github && (
            <section className="github-callout" id="article-source">
              <h2>Project Repository</h2>

              <p>
                Interested in the complete project, lab documentation, or
                research notes? Explore the full repository on GitHub.
              </p>

              <a
                href={article.github}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                View on GitHub →
              </a>
            </section>
          )}

          {relatedArticles.length > 0 && (
            <section className="related-pages" id="article-related">
              <h2>Related Reading</h2>

              <div className="related-page-grid">
                {relatedArticles.map((related) => (
                  <Link key={related.slug} href={`/research/${related.slug}`}>
                    <span>{related.title}</span>
                    <small>{related.description}</small>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="lesson-navigation">
            <Link href="/research">← Back to Intelligence Library</Link>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
