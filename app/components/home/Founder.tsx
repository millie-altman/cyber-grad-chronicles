import Link from "next/link";
import "./founder.css";

const background = [
  "B.S. Cybersecurity, summa cum laude",
  "3.95 GPA",
  "CompTIA Security+",
  "IT Operations",
  "AI Application Developer",
  "WiCyS",
  "GKI Honour Society",
  "NSLS",
];

export default function Founder() {
  return (
    <section className="lp-founder" aria-labelledby="founder-title">
      <div className="lp-founder-wrap">
        <p className="lp-eyebrow lp-eyebrow-plain">Founder</p>
        <h2 id="founder-title">Built from rural Alaska. Run from Wisconsin.</h2>
        <figure>
          <blockquote>
            “I built the resource I wished I’d had — lessons, research, and career guidance for people starting from wherever they are, including military spouses whose careers move when they do.”
          </blockquote>
          <figcaption>
            Millie Altman
            <span>Founder, Cyber Grad Chronicles</span>
          </figcaption>
        </figure>
        <Link href="/about">Read my story <span aria-hidden="true">→</span></Link>
        <ul aria-label="Millie’s background">{background.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>
  );
}
