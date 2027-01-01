import type { MetadataRoute } from "next";
import { academyModules } from "./academy/academyData";
import { getResearchArticles } from "./research/articleData";

// Older articles use English display dates. Keep month-only dates at their original precision.
function legacyDate(value?: string) {
  if (!value) return undefined;
  const date = new Date(`${value} UTC`);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString().slice(0, /^[A-Za-z]+ \d{4}$/.test(value) ? 7 : 10);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://cybergradchronicles.com";

  // Update each fixed date only when the page content changes meaningfully.
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: "2026-12-15",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: "2026-12-15",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/academy`,
      lastModified: "2026-12-31",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/research`,
      lastModified: "2026-12-15",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/career`,
      lastModified: "2026-12-18",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/credentials`,
      lastModified: "2026-12-17",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/military-spouse-hub`,
      lastModified: "2026-10-20",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/connect`,
      lastModified: "2026-12-18",
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const careerPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/next-chapter`,
      lastModified: "2026-10-18",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: "2026-12-18",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-development`,
      lastModified: "2026-12-20",
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const militarySpousePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/military-spouse-hub/where-to-start`,
      lastModified: "2026-10-18",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career/interview-prep`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career/resume`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career/ai-tools`,
      lastModified: "2026-10-18",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career/career-breaks`,
      lastModified: "2026-10-18",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career/federal-jobs`,
      lastModified: "2026-12-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career/job-boards`,
      lastModified: "2026-10-18",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career/linkedin`,
      lastModified: "2026-10-18",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career/relocation-survival-kit`,
      lastModified: "2026-10-18",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/military-spouse-hub/career/remote-red-flags`,
      lastModified: "2026-10-18",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/military-spouse-hub/community`,
      lastModified: "2026-12-15",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/military-spouse-hub/community/success-stories`,
      lastModified: "2026-08-15",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/military-spouse-hub/education`,
      lastModified: "2026-08-15",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/military-spouse-hub/education/certifications`,
      lastModified: "2026-10-18",
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const researchPages: MetadataRoute.Sitemap = getResearchArticles().map(
    (article) => ({
      url: `${baseUrl}/research/${article.slug}`,
      lastModified: article.updated ?? article.date ?? legacyDate(article.lastUpdated),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const academyPages: MetadataRoute.Sitemap = academyModules.flatMap((module) => [
    `${baseUrl}/academy/${module.slug}`,
    ...module.lessons.map((lesson) => `${baseUrl}/academy/${module.slug}/${lesson.slug}`),
  ]).map((url) => ({ url, lastModified: "2026-12-31", changeFrequency: "monthly", priority: 0.7 }));

  const journeyPages: MetadataRoute.Sitemap = ["/my-journey", "/my-journey/rewards"].map((path) => ({
    url: `${baseUrl}${path}`, lastModified: "2026-12-31", changeFrequency: "monthly", priority: 0.6,
  }));

  const pages = [
    ...mainPages,
    ...academyPages,
    ...journeyPages,
    ...researchPages,
    ...careerPages,
    ...militarySpousePages,
  ];

  return Array.from(new Map(pages.map((page) => [page.url, page])).values());
}
