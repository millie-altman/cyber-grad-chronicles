import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import BookingLink from "../../components/BookingLink";
import { capabilities, caseStudies, inDesign, principles } from "./projects";
import "./ai-development.css";

const url = "https://cybergradchronicles.com/services/ai-development";

export const metadata = pageMetadata({
  title: "Custom AI Applications and Web Development",
  description:
    "Hire Millie Altman to build secure AI assistants, agents, workflow automations and web apps with human approval, traceable outputs and a written threat model.",
  alternates: { canonical: url },
});

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom AI Applications and Web Development",
  serviceType: ["AI application development", "Workflow automation", "Web development"],
  provider: { "@type": "Person", name: "Millie Altman", url: "https://cybergradchronicles.com/about" },
  url,
};

const steps = [
  ["Free scoping call", "We talk through the problem, the tools you already use, and what success looks like."],
  ["Written scope and quote", "You get a fixed scope and price before any work starts. Anything outside it is quoted separately."],
  ["50% deposit, then build", "Custom projects start with a 50% deposit, invoiced through Stripe. You see working progress, not just a final reveal."],
  ["Review and revise", "Two rounds of revisions are included, along with the threat model and setup notes."],
  ["Launch and handoff", "The balance is due at launch. You own the finished work, and bugs reported within 30 days are fixed free."],
];

function CallButton({ className }: { className?: string }) {
  return (
    <BookingLink className={className} label="Book a free scoping call">
      Book a free scoping call
    </BookingLink>
  );
}

export default function AiDevelopmentPage() {
  return (
    <>
      <Navbar />
      <main className="page-shell ai-dev">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        <header className="ai-dev-hero">
          <p className="eyebrow">Freelance · AI &amp; web development</p>
          <h1>Secure AI applications, built by someone who studies how they break</h1>
          <p className="section-subtitle">
            I build AI assistants, agents, automations and web apps for small
            businesses, nonprofits and solo founders. My background is cybersecurity
            and threat intelligence, so every build starts with the question most AI
            projects skip: what happens when this goes wrong?
          </p>
          <div className="ai-dev-actions">
            <CallButton className="ai-dev-primary" />
            <Link href="/connect" className="ai-dev-primary">Tell me about your project</Link>
            <a href="#case-studies">See the work <span aria-hidden="true">&darr;</span></a>
          </div>
        </header>

        <section aria-labelledby="what-i-build">
          <h2 id="what-i-build">What I build</h2>
          <div className="ai-dev-grid">
            {capabilities.map(item => (
              <article className="card ai-dev-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.href && <Link href={item.href}>Compare website packages <span aria-hidden="true">&rarr;</span></Link>}
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="how-i-build">
          <h2 id="how-i-build">How I build</h2>
          <ol className="ai-dev-principles">
            {principles.map(([title, text]) => (
              <li key={title}><strong>{title}.</strong> {text}</li>
            ))}
          </ol>
        </section>

        <section id="case-studies" aria-labelledby="case-studies-title">
          <h2 id="case-studies-title">Case studies</h2>
          <p className="ai-dev-note">
            These are my own projects. Each one links to its full engineering journal,
            including what isn&apos;t finished and what failed.
          </p>
          {caseStudies.map(study => (
            <article className="card ai-dev-case" key={study.name}>
              <header>
                <h3>{study.name}</h3>
                <p className="ai-dev-status">{study.status}</p>
              </header>
              <p>{study.summary}</p>
              <p><strong>The problem:</strong> {study.problem}</p>
              <div className="ai-dev-columns">
                <div>
                  <h4>What I built</h4>
                  <ul>{study.built.map(point => <li key={point}>{point}</li>)}</ul>
                </div>
                <div>
                  <h4>Security decisions</h4>
                  <ul>{study.security.map(point => <li key={point}>{point}</li>)}</ul>
                </div>
              </div>
              <p><strong>Evidence:</strong> {study.evidence}</p>
              <p className="ai-dev-stack">{study.stack}</p>
              <div className="ai-dev-links">
                <Link href={study.journal}>Read the engineering journal <span aria-hidden="true">&rarr;</span></Link>
                <a href={study.github} target="_blank" rel="noopener noreferrer">View on GitHub</a>
              </div>
            </article>
          ))}
          <div className="ai-dev-design">
            <h3>In design</h3>
            <p>Not built yet. The design notes are public so you can see how I think about agent security.</p>
            <ul>
              {inDesign.map(item => (
                <li key={item.name}><Link href={item.href}>{item.name}</Link>: {item.note}</li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="pricing">
          <h2 id="pricing">Pricing</h2>
          <p>
            Custom AI and app projects are quoted after a free scoping call, with a written
            scope before any work begins. If a fixed package fits, the{" "}
            <Link href="/services/websites">website packages</Link> start at $249 and include
            options for workflow automation and an AI assistant. AI API usage, hosting and other
            third-party costs are paid directly to those providers.
          </p>
        </section>

        <section aria-labelledby="process">
          <h2 id="process">How a project works</h2>
          <ol className="ai-dev-steps">
            {steps.map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
          <p className="ai-dev-note">
            Full details are in the <Link href="/terms">Terms of Service</Link> and{" "}
            <Link href="/refund-policy">Refund Policy</Link>.
          </p>
        </section>

        <section className="ai-dev-cta card" aria-labelledby="start">
          <h2 id="start">Have a task that eats your week?</h2>
          <p>Tell me what it is. If AI isn&apos;t the right answer, I&apos;ll say so.</p>
          <div className="ai-dev-actions">
            <CallButton className="ai-dev-primary" />
            <Link href="/connect" className="ai-dev-primary">Start a conversation</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
