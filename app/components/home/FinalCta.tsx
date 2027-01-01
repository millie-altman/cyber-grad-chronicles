import Image from "next/image";
import Link from "next/link";
import { firstLessonMinutes } from "../layout/firstLesson";
import "./final-cta.css";

export default function FinalCta({ lessonHref }: { lessonHref: string }) {
  return (
    <section className="lp-final" aria-labelledby="final-title">
      <Image src="/images/home/hero-onyx-gold.webp" alt="" fill sizes="100vw" />
      <p className="lp-eyebrow lp-eyebrow-plain">Begin the chronicle</p>
      <h2 id="final-title">Start where you are.</h2>
      <p>Your first lesson is free, takes about {firstLessonMinutes} minutes, and assumes no experience.</p>
      <Link className="lp-button lp-button-primary" href={lessonHref}>Start the first lesson</Link>
    </section>
  );
}
