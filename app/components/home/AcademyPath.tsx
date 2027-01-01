import Link from "next/link";
import { academyModules } from "../../academy/academyData";
import { firstLessonMinutes } from "../layout/firstLesson";
import SectionIntro from "./SectionIntro";
import StepTrail from "./StepTrail";
import "./academy-path.css";

/* Reads the Academy data only. Like the path picker, radio buttons and CSS do the switching. */
export default function AcademyPath({ lessonHref }: { lessonHref: string }) {
  return (
    <section className="lp-academy" aria-labelledby="academy-title">
      <SectionIntro art="/images/home/academy-espresso.webp">
        <p className="lp-eyebrow">Academy</p>
        <h2 id="academy-title">Start where you are. Level up in order.</h2>
        <p>Eight steps, each building on the last. Tap one to see what’s inside.</p>
      </SectionIntro>
      <div className="lp-academy-wrap">
        <StepTrail>
          {academyModules.map(({ slug, title, lessons }, i) => {
            const minutes = lessons.reduce((total, lesson) => total + parseInt(lesson.duration, 10), 0);
            return (
              <div className="lp-step" key={slug}>
                <input type="radio" name="module" id={`step-${slug}`} defaultChecked={i === 0}
                  aria-describedby={`step-${slug}-time`} />
                <label htmlFor={`step-${slug}`}>
                  <span className="lp-step-number">{i + 1}</span>
                  {title}
                </label>
                <div className="lp-step-panel lp-ivory">
                  <div>
                    <h3>{title}</h3>
                    <p id={`step-${slug}-time`}>{lessons.length} lessons · {minutes} minutes total</p>
                  </div>
                  <ol>
                    {lessons.map(lesson => (
                      <li key={lesson.slug}><Link href={`/academy/${slug}/${lesson.slug}`}>{lesson.title}</Link></li>
                    ))}
                  </ol>
                </div>
              </div>
            );
          })}
        </StepTrail>
        <div className="lp-academy-cta">
          <Link className="lp-button lp-button-primary" href={lessonHref}>Start the first lesson</Link>
          <p>Free&nbsp;· {firstLessonMinutes} minutes&nbsp;· No experience needed</p>
        </div>
      </div>
    </section>
  );
}
