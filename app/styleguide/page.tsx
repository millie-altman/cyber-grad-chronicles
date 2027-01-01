import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { landingTheme } from "../components/layout/fonts";
import "../components/layout/palette.css";
import "../components/home/tokens.css";
import "../components/home/links.css";
import "./styleguide.css";

export const metadata: Metadata = {
  title: "Landing Page Styleguide",
  robots: { index: false, follow: false },
};

const colors = [
  { token: "--onyx", hex: "#0D0D0D", use: "Page background, Research Lab section" },
  { token: "--charcoal", hex: "#1C1C1E", use: "Sections, text on ivory" },
  { token: "--espresso", hex: "#3A2F2A", use: "Academy and Community sections, default cards, links on ivory" },
  { token: "--plum", hex: "#6A4A52", use: "Labels on ivory, hover states" },
  { token: "--slate", hex: "#6B6965", use: "Borders and dividers only, never text" },
  { token: "--gold", hex: "#B08D57", use: "Buttons, links, accents on dark" },
  { token: "--beige", hex: "#D8C9B7", use: "Secondary text on dark" },
  { token: "--ivory", hex: "#E8E0D4", use: "Main text on dark, lesson backgrounds" },
];

const cards = [
  { color: "espresso", section: "Academy" },
  { color: "onyx", section: "Research" },
  { color: "charcoal", section: "Career" },
];

export default function StyleguidePage() {
  // Internal review page: visible locally and on previews, never on the live site.
  if (process.env.VERCEL_ENV === "production") notFound();

  return (
    <div className={landingTheme}>
      <main className="lp styleguide">
        <h1>Landing page styleguide</h1>

        <section aria-labelledby="sg-color">
          <h2 id="sg-color">Color tokens</h2>
          <ul className="sg-colors">
            {colors.map(({ token, hex, use }) => (
              <li key={token}>
                <div className="sg-swatch" style={{ background: `var(${token})` }} />
                <code>{token}</code>
                <code>{hex}</code>
                <p>{use}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sg-type">
          <h2 id="sg-type">Type</h2>
          <div className="sg-type">
            <p className="sg-kicker">Kicker · Atkinson Hyperlegible Mono</p>
            <p className="sg-heading">Heading in Newsreader</p>
            <p>Body text in Atkinson Hyperlegible Next, ivory on dark.</p>
            <p className="sg-muted">Secondary text in soft beige.</p>
          </div>
        </section>

        <section aria-labelledby="sg-buttons">
          <h2 id="sg-buttons">Buttons</h2>
          <div className="sg-row">
            <button type="button" className="lp-button lp-button-primary">Primary button</button>
            <button type="button" className="lp-button lp-button-secondary">Secondary button</button>
          </div>
        </section>

        <section aria-labelledby="sg-links">
          <h2 id="sg-links">Link states</h2>
          <div className="sg-grid">
            {[{ label: "On dark", className: "sg-dark" }, { label: "On ivory", className: "lp-ivory" }].map(surface => (
              <div key={surface.label} className={`sg-surface ${surface.className}`}>
                <p className="sg-kicker">{surface.label}</p>
                <p>Rest: <a href="#sg-links">Read the brief</a></p>
                <p>Hover: <a href="#sg-links" className="sg-hover">Read the brief</a></p>
                <p>Focus: <a href="#sg-links" className="sg-focus">Read the brief</a></p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="sg-cards">
          <h2 id="sg-cards">Section cards</h2>
          <div className="sg-grid">
            {cards.map(({ color, section }) => (
              <article key={color} className="sg-surface" style={{ background: `var(--${color})` }}>
                <p className="sg-kicker">{section}</p>
                <h3>Sample {section} card</h3>
                <p>Main text is ivory.</p>
                <p className="sg-muted">Secondary text is soft beige.</p>
                <a href="#sg-cards" className="sg-card-link">Gold link <span aria-hidden="true">→</span></a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
