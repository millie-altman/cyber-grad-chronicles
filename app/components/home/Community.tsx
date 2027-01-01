import Link from "next/link";
import SectionIntro from "./SectionIntro";
import "./community.css";

const topics = [
  { title: "Portable career paths", text: "Roles and skills that can come with you to the next duty station." },
  { title: "Certification guidance", text: "Which certifications are worth your time, and where to start." },
  { title: "Remote-work resources", text: "Where to look, and how to spot a fake job listing." },
  { title: "PCS continuity help", text: "Planning tools that keep your career going through a move." },
];

export default function Community() {
  return (
    <section className="lp-community" aria-labelledby="community-title">
      <SectionIntro art="/images/home/community-burgundy.webp" artSide="left">
        <p className="lp-eyebrow">Community</p>
        <h2 id="community-title">Built for careers that move.</h2>
        <p>A military move shouldn’t mean starting over. The Military Spouse Hub gathers what you need in one place.</p>
        <dl>
          {topics.map(({ title, text }) => (
            <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
          ))}
        </dl>
        <Link className="lp-button lp-button-secondary" href="/military-spouse-hub">Visit the Military Spouse Hub</Link>
      </SectionIntro>
    </section>
  );
}
