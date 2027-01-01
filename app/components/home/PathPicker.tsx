import Link from "next/link";
import { firstLessonMinutes, firstModuleLessonCount } from "../layout/firstLesson";
import "./path-picker.css";

const paths = [
  {
    id: "beginner",
    label: "Beginner",
    empathy: "You do not need a technical background to begin.",
    step: `Start Cybersecurity 101, ${firstModuleLessonCount} short lessons in plain language.`,
    href: "/academy/cybersecurity-101",
    link: "Open Cybersecurity 101",
  },
  {
    id: "career-changer",
    label: "Career changer",
    empathy: "Your experience already counts; the work is translating it.",
    step: "Explore career support, from free guides to written reviews.",
    href: "/career",
    link: "Explore career support",
  },
  {
    id: "military-spouse",
    label: "Military spouse",
    empathy: "Your career should be able to move when you do.",
    step: "Visit the Military Spouse Hub and pick what you need most right now, like a job, training or help with a move.",
    href: "/military-spouse-hub",
    link: "Visit the Military Spouse Hub",
  },
  {
    id: "rural-learner",
    label: "Rural learner",
    empathy: "You do not need a tech hub nearby to build a real path.",
    step: `Start the first lesson. It takes about ${firstLessonMinutes} minutes to read.`,
    link: "Start the first lesson",
  },
];

/* Native radio buttons and CSS do all the work, so this needs no JavaScript. */
export default function PathPicker({ lessonHref }: { lessonHref: string }) {
  return (
    <section className="lp-paths" aria-labelledby="paths-title">
      <h2 id="paths-title">What brings you here today?</h2>
      <div className="lp-paths-grid" role="radiogroup" aria-labelledby="paths-title">
        {paths.map(({ id, label, empathy, step, href, link }) => (
          <div className="lp-path" key={id}>
            <input type="radio" name="path" id={`path-${id}`} aria-describedby={`path-${id}-about`}
              defaultChecked={id === "military-spouse"} />
            <label htmlFor={`path-${id}`}>{label}</label>
            <div className="lp-path-panel">
              <p className="lp-path-empathy" id={`path-${id}-about`}>{empathy}</p>
              <p><strong>Your first step</strong>{step}</p>
              <Link href={href ?? lessonHref}>{link} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
