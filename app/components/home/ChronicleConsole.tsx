import Link from "next/link";
import ConsoleTabs from "./ConsoleTabs";
import { modules, reviewItems } from "./consoleData";
import { featuredBriefs } from "./research";
import "./console.css";

function LearnPanel() {
  return (
    <>
      <p className="lp-eyebrow lp-eyebrow-plain">Academy&nbsp;· Lesson preview</p>
      <h3>Cybersecurity 101</h3>
      <p>What cybersecurity is, how your devices connect, and why logins matter — explained like a person, not a textbook.</p>
      <div className="lp-console-progress" aria-hidden="true" />
      <p className="lp-console-note">Preview progress — not your account</p>
      <ul className="lp-console-rows">
        {modules.map(({ title, status, href }) => (
          <li key={title}>
            <Link className="lp-row" href={href}>
              <span className="lp-console-check" data-status={status} aria-hidden="true">{status === "Complete" && "✓"}</span>
              <strong className="lp-row-title">{title}</strong>
              <span className="lp-console-status">{status}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className="lp-console-more" href="/academy">See every Academy topic <span aria-hidden="true">→</span></Link>
    </>
  );
}

function ResearchPanel() {
  return (
    <>
      <p className="lp-eyebrow lp-eyebrow-plain">Research Lab&nbsp;· Featured briefs</p>
      <h3>Research written for real people</h3>
      <p>Three good places to start reading.</p>
      <ul className="lp-console-rows lp-console-briefs">
        {featuredBriefs().map(({ label, title, summary, href }) => (
          <li key={title}>
            <p className="lp-console-status">{label}</p>
            <div>
              <h4><Link href={href}>{title}</Link></h4>
              <p>{summary}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link className="lp-console-more" href="/research">Browse all research <span aria-hidden="true">→</span></Link>
    </>
  );
}

function CareerPanel() {
  return (
    <>
      <p className="lp-eyebrow lp-eyebrow-plain">Career&nbsp;· What a review can cover</p>
      <h3>See what employers see first</h3>
      <p>All five are part of the $95 Career Presence bundle.</p>
      <dl className="lp-console-rows">
        {reviewItems.map(({ title, description }) => (
          <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
        ))}
      </dl>
      <Link className="lp-console-more" href="/services#bundles">Explore career reviews <span aria-hidden="true">→</span></Link>
    </>
  );
}

export default function ChronicleConsole() {
  return (
    <section className="lp-console" aria-labelledby="console-title">
      <div className="lp-console-wrap">
        <h2 id="console-title">The Chronicle Console</h2>
        <p>Take a look inside: lessons, research and career help in one place.</p>
        <ConsoleTabs labelledBy="console-title" tabs={[
          { id: "learn", label: "Learn", panel: <LearnPanel /> },
          { id: "research", label: "Research", panel: <ResearchPanel /> },
          { id: "career", label: "Career", panel: <CareerPanel /> },
        ]} />
      </div>
    </section>
  );
}
