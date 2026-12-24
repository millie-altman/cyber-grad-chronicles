import { pageMetadata } from "@/app/pageMetadata";
import LocalBanner from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Link from "next/link";
import { siteUpdates } from "./changelog/siteUpdates";
import Image from "next/image";
import { academyModules } from "./academy/academyData";
import { bundles, reviews, offeringId } from "./services/offerings";
import StartPicker from "./StartPicker";
import "./landing.css";

export const metadata = pageMetadata({
  title: "Cybersecurity Learning and Careers",
  description:
    "Students, career changers, military spouses, and rural learners can explore cybersecurity lessons, hands-on research, and guides to finding work in tech.",
  alternates: { canonical: "/" },
});

const intro = academyModules[0];
const feature = siteUpdates.find(item => item.href === "/research/securing-agentic-ai-with-threatlens")!;
const latest = siteUpdates.filter(item => item !== feature && item.href.startsWith("/research") && item.href !== "/research").slice(0, 4);

export default function HomePage() {
  return (
    <>
      <LocalBanner />
      <main className="landing">
        <section className="landing-hero">
          <div className="landing-wrap">
            <div>
              <h1>A way into cybersecurity, from wherever you’re starting.</h1>
              <p>Learn the basics, explore real research and get help turning your experience into a cybersecurity career.</p>
              <Link className="landing-button gold" href={`/academy/${intro.slug}/${intro.lessons[0].slug}`}>Start the first lesson</Link>
            </div>
            <div className="landing-crest">
              <Image src="/images/heroes/home-page.png" alt="" fill preload sizes="(max-width: 760px) 480px, 1050px" />
            </div>
          </div>
        </section>

        <section className="landing-wrap">
          <h2 id="start-question">What brings you here today?</h2>
          <StartPicker />
        </section>

        <section className="landing-band">
          <div className="landing-wrap lesson-preview">
            <div>
              <h2>One lesson at a time.</h2>
              <p>Start with the basics in Cybersecurity 101. Each lesson takes just a few minutes. Visit My Journey for career resources and rewards.</p>
              <Link href="/my-journey">Open My Journey</Link>
            </div>
            <div className="lesson-card">
              <div><h3>{intro.title}</h3><small>Example · 1 of {intro.lessons.length} lessons</small></div>
              <progress value={1} max={intro.lessons.length} aria-label="Example lesson progress" />
              {intro.lessons.map((lesson, i) => (
                <Link key={lesson.slug} href={`/academy/${intro.slug}/${lesson.slug}`}>
                  <span aria-hidden="true">{i === 0 && "✓"}</span>
                  {lesson.title}
                  <small>{lesson.duration.split(" min")[0]} min</small>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-wrap career-help">
          <h2>Your experience deserves to be understood.</h2>
          <p>Get personal, written feedback on what employers see first. Pick a bundle or start with one review.</p>
          <div className="landing-bundles">
            {bundles.map(item => (
              <article key={item.name}>
                <h3>{item.name}</h3>
                <div className="landing-price">${item.price}</div>
                <p>{item.description}</p>
                <ul>{item.includes.map(point => <li key={point}>{point}</li>)}</ul>
                <Link className="landing-button" href={`/services#${offeringId(item)}`}>Choose {item.name}</Link>
              </article>
            ))}
          </div>
          <nav className="service-menu" aria-labelledby="individual-services">
            <h3 id="individual-services">Individual services</h3>
            <ul>
              {reviews.filter(item => item.name.endsWith("Review") || item.name === "Interview Prep Guide").map(item => (
                <li key={item.name}>
                  <Link href={`/services#${offeringId(item)}`}>
                    <span>{item.name}</span>
                    <span className="service-price">${item.price}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="service-actions">
              <Link href="/services#bundles">Compare bundles</Link>
              <Link href="/services">All services <span aria-hidden="true">→</span></Link>
            </div>
          </nav>
        </section>

        <section className="landing-band">
          <div className="landing-wrap">
            <div className="latest-heading">
              <h2>Latest from the Chronicles</h2>
              <Link href="/changelog">See everything new</Link>
            </div>
            <div className="landing-news">
              <Link href={feature.href}>
                <div className="landing-art">
                  <Image src="/images/research/ai-security/agentic-ai.png" fill sizes="(max-width: 760px) 100vw, 580px" alt="" />
                </div>
                <h3>{feature.title}</h3>
                <p>How tool-free model calls, evidence checks and reviewing the exact draft limit what AI can do.</p>
              </Link>
              <div>
                {latest.map(item => (
                  <Link key={item.title} href={item.href}><small>{item.date}</small>{item.title}</Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="landing-quote">
          <Image src="/images/military-spouse-hub/where-start-hero.png" alt="" fill sizes="100vw" />
          <div className="landing-wrap">
            <h2>You can never fail if you do not stop trying.</h2>
            <p>This platform brings together the lessons, tools and guidance I wish I had when I started building from rural Alaska.</p>
            <strong>Millie Altman, founder</strong>
            <div className="landing-links">
              <Link className="landing-button gold" href="/about">Read my story</Link>
              <Link className="landing-button" href="/connect">Connect with me</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
