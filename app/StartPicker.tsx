"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const paths = [
  {
    prompt: "I’m new to cybersecurity",
    title: "Academy",
    description: "Short lessons in plain language, from your first question about security to threats, cloud and defense. Quizzes help it stick.",
    image: "academy/101-academy",
    href: "/academy",
    action: "Go to the Academy",
  },
  {
    prompt: "I’m looking for work",
    title: "Career Intelligence",
    description: "Explore cybersecurity roles, build a resume around your experience and prepare for interviews.",
    image: "heroes/resume-hero",
    href: "/career",
    action: "Explore career resources",
  },
  {
    prompt: "I’m a military spouse",
    title: "Military Spouse Hub",
    description: "Find education funding, flexible training and career resources you can take with you through a move.",
    image: "military-spouse-hub/community-hero",
    href: "/military-spouse-hub",
    action: "Visit the hub",
  },
  {
    prompt: "I want to read the research",
    title: "Research Library",
    description: "Browse threat intelligence reports, AI security research and field notes from hands-on projects.",
    image: "heroes/research-page",
    href: "/research#research-library",
    action: "Browse the library",
  },
  {
    prompt: "Who’s behind this?",
    title: "Meet Millie Altman",
    description: "Read how a cybersecurity journey that began in rural Alaska grew into Cyber Grad Chronicles.",
    image: "heroes/about-hero",
    href: "/about",
    action: "Read my story",
  },
];

export default function StartPicker() {
  const [index, setIndex] = useState(0);
  const path = paths[index];

  return (
    <div className="start-picker">
      <div role="group" aria-labelledby="start-question">
        {paths.map(({ prompt }, i) => (
          <button key={prompt} type="button" aria-pressed={index === i}
            aria-controls="start-result" onClick={() => setIndex(i)}>
            {prompt}
          </button>
        ))}
      </div>
      <article id="start-result" aria-live="polite" aria-atomic="true">
        <div className="landing-art">
          <Image src={`/images/${path.image}.png`} alt="" fill sizes="(max-width: 760px) 100vw, 760px" />
        </div>
        <div className="start-copy">
          <h3>{path.title}</h3>
          <p>{path.description}</p>
          <Link href={path.href}>{path.action}</Link>
        </div>
      </article>
    </div>
  );
}
