import { careers } from "./lessons/careers";
import { certifications } from "./lessons/certifications";
import { cloud } from "./lessons/cloud";
import { cyberAwarenessEssentials } from "./lessons/cyber-awareness-essentials";
import { cybersecurity101 } from "./lessons/cybersecurity-101";
import { defense } from "./lessons/defense";
import { governance } from "./lessons/governance";
import { threats } from "./lessons/threats";

export type LessonSection = {
  title: string;
  /** One string per paragraph. */
  body: string[];
  code?: string;
  tips?: string[];
};

/** What you write in the files under ./lessons. Reading time is worked out for you. */
export type LessonContent = {
  slug: string;
  title: string;
  introduction: string;
  sections: LessonSection[];
  keyTerms: { term: string; definition: string }[];
  keyTakeaways: string;
  takeaway: string;
  sources?: { label: string; url: string }[];
};

export type Lesson = LessonContent & { duration: string };

export type AcademyModule = {
  slug: string;
  number: string;
  title: string;
  description: string;
  image: string;
  lessons: LessonContent[];
};

export function lessonText(lesson: LessonContent) {
  return [
    lesson.introduction,
    ...lesson.sections.flatMap((section) => [
      section.title, ...section.body, section.code ?? "", ...(section.tips ?? []),
    ]),
    ...lesson.keyTerms.flatMap(({ term, definition }) => [term, definition]),
    lesson.keyTakeaways,
    lesson.takeaway,
  ].join(" ");
}

// About 200 words a minute, rounded up.
const readingTime = (lesson: LessonContent) =>
  `${Math.ceil(lessonText(lesson).split(/\s+/).length / 200)} min read`;

export const academyModules = [
  cybersecurity101,
  cyberAwarenessEssentials,
  threats,
  defense,
  cloud,
  governance,
  careers,
  certifications,
].map((item) => ({
  ...item,
  lessons: item.lessons.map((lesson): Lesson => ({ ...lesson, duration: readingTime(lesson) })),
}));

export const getAcademyModule = (slug: string) => academyModules.find((item) => item.slug === slug);
export function getAcademyLesson(moduleSlug: string, lessonSlug: string) {
  const academyModule = getAcademyModule(moduleSlug);
  return { academyModule, lesson: academyModule?.lessons.find((item) => item.slug === lessonSlug) };
}
