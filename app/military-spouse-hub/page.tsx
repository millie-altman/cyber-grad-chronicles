import { pageMetadata } from "@/app/pageMetadata";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Link from "next/link";
import { marked } from "marked";
import { pillarFaq, pillarSections, pillarTitle } from "./pillarContent";
import "./military-spouse-hub.css";
import "./military-spouse-home.css";

export const metadata = pageMetadata({
  title: "Cybersecurity & Tech Careers for Military Spouses",
  description:
    "A practical guide for military spouses breaking into cybersecurity: funding like MyCAA, certifications that move with you, PCS-proof remote roles, and real support.",
  alternates: { canonical: "/military-spouse-hub" },
});

const sections = [
  {
    title: "Career",
    description:
      "Find jobs, build your brand, prepare for interviews, and grow your career — wherever life takes you.",
    href: "/military-spouse-hub/career",
    items: [
      { label: "AI Tools", slug: "ai-tools" },
      { label: "Career Breaks", slug: "career-breaks" },
      { label: "Federal Jobs", slug: "federal-jobs" },
      { label: "Interview Prep", slug: "interview-prep" },
      { label: "Job Boards", slug: "job-boards" },
      { label: "LinkedIn", slug: "linkedin" },
      { label: "Relocation Survival Kit", slug: "relocation-survival-kit" },
      { label: "Remote Red Flags", slug: "remote-red-flags" },
      { label: "Resume", slug: "resume" },
    ],
  },
  {
    title: "Education",
    description:
      "Invest in your future with degrees, certifications, and learning resources that fit your life.",
    href: "/military-spouse-hub/education",
    // Planned pages: Degree and Learning Paths & Resources.
    items: [{ label: "Certifications", slug: "certifications" }],
  },
  {
    title: "Community",
    description:
      "Read stories, share experiences, and find encouragement from those who get it.",
    href: "/military-spouse-hub/community",
    items: [{ label: "Success Stories", slug: "success-stories" }],
  },
  {
    title: "Where to Start",
    description:
      "New here? Start with the basics and find the right path for you.",
    href: "/military-spouse-hub/where-to-start",
    items: [],
  },
];

const resources = [
  {
    title: "MilSpouse Career Roadmap",
    href: "/military-spouse-hub/where-to-start",
  },
  {
    title: "Remote Work Red Flags",
    href: "/military-spouse-hub/career/remote-red-flags",
  },
  {
    title: "Scholarships & Financial Aid",
    href: "/military-spouse-hub/education",
  },
  {
    title: "Resume Templates",
    href: "/military-spouse-hub/career/resume",
  },
];

function inlineContent(text: string) {
  return marked.Lexer.lexInline(text).map((token, index) => {
    switch (token.type) {
      case "strong":
        return <strong key={index}>{token.text}</strong>;
      case "em":
        return <em key={index}>{token.text}</em>;
      case "link":
        return token.href.startsWith("/") ? (
          <Link key={index} href={token.href}>{token.text}</Link>
        ) : (
          <a key={index} href={token.href} target="_blank" rel="noopener noreferrer">
            {token.text}
          </a>
        );
      default:
        return token.raw;
    }
  });
}

function GuideBody({ body }: { body: string }) {
  return marked.lexer(body).map((block, index) => {
    if (block.type === "paragraph") {
      return <p key={index}>{inlineContent(block.text)}</p>;
    }
    if (block.type === "list") {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List key={index}>
          {block.items.map((item: { text: string }, i: number) => (
            <li key={i}>{inlineContent(item.text)}</li>
          ))}
        </List>
      );
    }
    return null;
  });
}

const answeredQuestions = pillarFaq
  .filter(({ answer }) => answer.trim() && !/\bTODO\b/i.test(answer))
  .map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: marked.Lexer.lexInline(answer)
        .map((token) => ("text" in token ? token.text : token.raw))
        .join(""),
    },
  }));

function CybersecurityGuide() {
  return (
    <article className="msh-pillar" aria-labelledby="guide-title">
      <header className="msh-section-heading">
        <h2 id="guide-title">{pillarTitle}</h2>
        <p><small>Last checked: December 2026</small></p>
      </header>
      <nav className="msh-feature-card" aria-label="Table of contents">
        <p className="msh-eyebrow">Table of contents</p>
        <ol>
          {pillarSections.map(({ id, title }) => (
            <li key={id}>
              <Link href={"#" + id}>{title}</Link>
            </li>
          ))}
          <li><Link href="#faq">FAQ</Link></li>
        </ol>
      </nav>

      {pillarSections.map(({ id, title, body }) => (
        <section key={id}>
          <h2 id={id}>{title}</h2>
          <GuideBody body={body} />
        </section>
      ))}

      <section>
        <h2 id="faq">FAQ</h2>
        {pillarFaq.map(({ question, answer }) => (
          <div key={question}>
            <h3>{question}</h3>
            <p>{inlineContent(answer)}</p>
          </div>
        ))}
      </section>

      {answeredQuestions.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: answeredQuestions,
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </article>
  );
}

export default function MilitarySpouseHubPage() {
  return (
    <>
      <Navbar />

      <main className="msh-page">
        {/* HERO */}
        <section className="msh-hero-split">
          <div className="msh-hero-left">
            <p className="msh-eyebrow">Support. Resources. Opportunity.</p>

            <h1>
              Behind the Mission,
              <br />
              Ahead of the Next
              <span> Chapter.</span>
            </h1>

            <p>
              Practical tools, real support, and a community that understands
              the journey. Build the life and career you deserve, on your terms.
            </p>

            <Link href="#hub-sections" className="msh-button">
              Explore the Hub →
            </Link>
          </div>

          <div className="msh-hero-right">
            <img
              src="/images/military-spouse-hub/hero.png"
              alt="Military spouse workspace"
            />
          </div>
        </section>

        <CybersecurityGuide />

        {/* SECTION INTRO */}
        <section className="msh-compass-bg">
          <div className="msh-section-heading centered">
            <p className="msh-eyebrow">Explore Our Sections</p>
            <h2>Resources for Every Step of the Journey</h2>
          </div>

          <div className="msh-grid-four" id="hub-sections">
            {sections.map((section) => (
              <article key={section.title} className="msh-tall-card">
                <h3>
                  <Link href={section.href}>{section.title}</Link>
                </h3>

                <p>{section.description}</p>

                {section.items.length > 0 && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item.slug}>
                        <Link href={`${section.href}/${item.slug}`}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}

                <span>
                  <Link href={section.href} aria-label={`Explore ${section.title}`}>Explore &rarr;</Link>
                </span>
              </article>
            ))}
          </div>

          <nav className="msh-hero-actions msh-keep-going" aria-label="Keep going">
            <span className="msh-eyebrow">Keep going</span>
            <Link className="msh-button" href="/academy">Start learning</Link>
            <Link className="msh-button" href="/research#labs-projects">See real projects</Link>
          </nav>
        </section>

        {/* FEATURED RESOURCES */}
        <section className="msh-feature-band">
          <div className="msh-feature-card">
            <p className="msh-eyebrow">Featured Resources</p>

            <ul>
              {resources.map((resource) => (
                <li key={resource.title}>
                  <Link href={resource.href}>{resource.title} →</Link>
                </li>
              ))}
            </ul>

            <Link href="/career" className="msh-button">
              View All Resources →
            </Link>
          </div>

          <div className="msh-image-card">
            <img
              src="/images/military-spouse-hub/desk.png"
              alt="Military spouse planning journal"
            />
          </div>

          <div className="msh-quote-card">
             <h3>The path may change. The mission doesn&apos;t.</h3>

            <p>
              You’ve already proven you can adapt to anything. Now, let’s build
              the future you’re moving toward.
            </p>

            <span>{"// Resilience is strategy"}</span>
          </div>
        </section>

        {/* FOOTER STATEMENT */}
        <section className="msh-bottom-statement">
          <p>Military spouses don’t just support the mission.</p>
          <h2>We drive our own.</h2>
        </section>
      </main>

      <Footer />
    </>
  );
}
