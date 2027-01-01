import Link from "next/link";
import { latestBriefs } from "./research";
import SectionIntro from "./SectionIntro";
import "./research-briefs.css";

export default function ResearchBriefs() {
  return (
    <section className="lp-briefs" aria-labelledby="briefs-title">
      <SectionIntro art="/images/home/research-forest.webp">
        <p className="lp-eyebrow">Research Lab</p>
        <h2 id="briefs-title">Research, translated.</h2>
        <p>Threats, tools and career questions, explained in plain language.</p>
        <Link href="/research">See all research</Link>
      </SectionIntro>
      <ul>
        {latestBriefs().map(({ label, title, summary, date, href }) => (
          <li key={href}>
            <p className="lp-briefs-kicker">{label}</p>
            <h3>{title}</h3>
            <p>{summary}</p>
            {date && <p className="lp-briefs-date">{date}</p>}
            <Link href={href} aria-label={`Read the brief: ${title}`}>
              Read the brief <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
