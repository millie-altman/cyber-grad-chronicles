import Link from "next/link";
import { firstLessonMinutes } from "../layout/firstLesson";
import Artwork from "./Artwork";
import "./hero.css";

export default function Hero({ lessonHref }: { lessonHref: string }) {
  return (
    <section className="lp-hero" aria-labelledby="hero-title">
      {/* Not preloaded on purpose: styles and the headline should load before the artwork.
          Wide: cropped to fill the screen height, so it can be wider than 100vw. */}
      <Artwork
        className="lp-hero-art"
        alt="Gold Cyber Grad Chronicles shield with a CG monogram, surrounded by circuit lines"
        wide={{ src: "/images/home/home-page.webp", sizes: "max(100vw, 150vh)" }}
        narrow={{ src: "/images/home/home-page-phone.webp", sizes: "100vw", media: "(max-width: 900px)" }}
        loading="eager"
      />
      <div className="lp-hero-content">
        <p className="lp-eyebrow">Cybersecurity&nbsp;· Learning&nbsp;· Careers&nbsp;· Resilience</p>
        <h1 id="hero-title">A way into cybersecurity, from wherever you’re starting.</h1>
        <p className="lp-hero-subhead">
          Learn the basics, explore real research, and get help turning your experience into a cybersecurity career — in plain language.
        </p>
        <div className="lp-hero-actions">
          <Link className="lp-button lp-button-primary" href={lessonHref}>Start the first lesson</Link>
          <Link className="lp-button lp-button-secondary" href="/career">Explore career support</Link>
        </div>
        <p className="lp-hero-proof">Free first lesson&nbsp;· {firstLessonMinutes} minutes&nbsp;· No experience needed</p>
      </div>
    </section>
  );
}
