import { pageMetadata } from "@/app/pageMetadata";
import Link from "next/link";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FounderJourney from "./FounderJourney";
import "./about.css";

export const metadata = pageMetadata({
  title: "About the Founder",
  description:
    "Meet Millie Altman, founder of Cyber Grad Chronicles, and follow her work in cybersecurity education, threat intelligence, and AI security.",
  alternates: { canonical: "/about" },
});

const evolution = [
  {
    title: "Cybersecurity Foundations",
    skills: "Security principles, networking, risk management, defensive security.",
  },
  {
    title: "IT & Systems Operations",
    skills: "Enterprise systems, identity, endpoint management, integrations.",
  },
  {
    title: "Cyber Threat Intelligence",
    skills: "Vulnerability analysis, OSINT, threat research, security automation.",
  },
  {
    title: "Software & AI Engineering",
    skills: "Full-stack applications, intelligent workflows, API integrations.",
  },
  {
    title: "Secure Agentic Systems",
    skills: "AI security, MCP, trust boundaries, human oversight.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="about-page">
        <header className="about-hero">
          <div className="about-wrap">
            <div className="about-bio">
              <p className="about-label">About the Founder</p>
              <h1>Millie Altman</h1>
              <p className="about-role">Founder &middot; Cyber Grad Chronicles</p>
              <p>
                I run Cyber Grad Chronicles, where I share hands-on labs,
                cybersecurity research, and lessons from building a career in
                technology as a military spouse. I&rsquo;m also exploring job
                opportunities in Wisconsin.
              </p>
              <div className="about-actions">
                <Link href="/credentials" className="about-primary">View credentials</Link>
                <Link href="/services/ai-development">Hire me for AI &amp; web development <span aria-hidden="true">&rarr;</span></Link>
                <Link href="/connect">Connect with me <span aria-hidden="true">&rarr;</span></Link>
              </div>
            </div>
          </div>
        </header>

        <nav className="about-index" aria-label="On this page">
          <div className="about-wrap">
            <Link href="#professional-evolution">Professional evolution</Link>
            <Link href="#founders-journey">Founder&rsquo;s journey</Link>
            <Link href="#career-journal">Career journal</Link>
          </div>
        </nav>

        <section className="about-wrap about-section" id="professional-evolution" tabIndex={-1}>
          <header>
            <p className="about-label">Technical background</p>
            <h2>Professional Evolution</h2>
            <p>An expanding foundation of technical expertise.</p>
            <p className="about-focus">
              Current focus
              <strong>AI Security &amp; Agentic Engineering</strong>
            </p>
          </header>
          <ol className="about-skills">
            {evolution.map((stage, index) => (
              <li key={stage.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.skills}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <FounderJourney />

        <footer className="about-wrap about-closing">
          <blockquote>
            I built this to hold myself accountable, share openly, and
            contribute positively to a community that has given me so much.
          </blockquote>
          <div className="about-actions">
            <Link href="/research" className="about-primary">Explore research</Link>
            <Link href="/connect">Connect with me <span aria-hidden="true">&rarr;</span></Link>
          </div>
        </footer>
      </main>
      <Footer />
    </>
  );
}
