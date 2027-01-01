import { academyModules } from "../../academy/academyData";

/* Homepage wording about the first lesson, read from the Academy so it always matches. */
const [firstModule] = academyModules;
const [firstLesson] = firstModule.lessons;

export const firstLessonHref = `/academy/${firstModule.slug}/${firstLesson.slug}`;
export const firstLessonMinutes = parseInt(firstLesson.duration, 10);
export const firstModuleLessonCount = firstModule.lessons.length;
