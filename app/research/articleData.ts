import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { researchCategories } from "./categories";

export type ResearchCategory =
  | "The Intelligence Collection"
  | "Threat Intelligence"
  | "Labs & Projects"
  | "AI Security Research"
  | "Career Field Notes"
  | "Career Journal"
  | "Community Awareness";

export type ResearchBookStyle = "standard" | "distinguished";

const categories = new Set<ResearchCategory>([
  ...researchCategories.map(({ label }) => label),
]);
const contentRoot = path.join(process.cwd(), "app/research");

const articleDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

function readArticle(filename: string) {
  const slug = path.basename(filename, ".md");
  const source = readFileSync(filename, "utf8").trimStart();
  const frontMatter = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(source);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !frontMatter) {
    throw new Error(`Research article ${filename} needs a URL-safe filename and YAML front matter.`);
  }

  const data: unknown = parse(frontMatter[1]);
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`Research article ${filename} needs a YAML metadata mapping.`);
  }
  const metadata = data as Record<string, unknown>;

  for (const name of ["draft", "published", "restricted"]) {
    if (metadata[name] !== undefined && typeof metadata[name] !== "boolean") {
      throw new Error(`Research article ${filename}: ${name} must be a boolean.`);
    }
  }
  const visibility = metadata.visibility === undefined ? "public" : metadata.visibility;
  if (!["public", "private", "restricted"].some((value) => value === visibility)) {
    throw new Error(`Research article ${filename}: invalid visibility.`);
  }
  if (metadata.draft || metadata.published === false || metadata.restricted || visibility !== "public") {
    return null;
  }

  function field(name: string) {
    const value = metadata[name];
    if (value === undefined) return undefined;
    if (typeof value === "string" && value.trim()) return value.trim();
    throw new Error(`Research article ${filename}: ${name} must be a nonempty string.`);
  }

  function list(name: string) {
    const value = metadata[name];
    if (value === undefined) return [];
    if (Array.isArray(value) && value.every((item) => typeof item === "string" && item.trim())) {
      return [...new Set<string>(value.map((item) => item.trim()))];
    }
    throw new Error(`Research article ${filename}: ${name} must be a list of nonempty strings.`);
  }

  const title = field("title");
  const description = field("description");
  const category = field("category") as ResearchCategory | undefined;
  const body = source.slice(frontMatter[0].length).trim();
  if (!title || !description || !category || !categories.has(category) || !body) {
    throw new Error(`Research article ${filename} needs a title, description, recognized category, and body.`);
  }

  const image = field("image");
  const date = field("date");
  const updated = field("updated");
  const github = field("github");
  const bookStyle = field("bookStyle");
  if (bookStyle && bookStyle !== "standard" && bookStyle !== "distinguished") {
    throw new Error(`Research article ${filename}: bookStyle must be standard or distinguished.`);
  }
  if (metadata.bookmark !== undefined && typeof metadata.bookmark !== "boolean") {
    throw new Error(`Research article ${filename}: bookmark must be a boolean.`);
  }
  if (image && !/^(?:\/(?!\/)|https:\/\/)[^\s"'()\\]+$/.test(image)) {
    throw new Error(`Research article ${filename}: image must be a site path or HTTPS URL.`);
  }
  if (github && !/^https:\/\/github\.com\//i.test(github)) {
    throw new Error(`Research article ${filename}: github must be an HTTPS GitHub URL.`);
  }

  return {
    slug,
    title,
    description,
    category,
    body,
    image,
    github,
    fileId: field("fileId"),
    originalTitle: field("originalTitle"),
    type: field("type") ?? "Research Article",
    difficulty: field("difficulty"),
    updated,
    date,
    lastUpdated: updated ? articleDate.format(new Date(updated)) : field("lastUpdated"),
    publishedAt: date ? articleDate.format(new Date(date)) : field("publishedAt"),
    spineTitle: field("spineTitle"),
    bookStyle: bookStyle as ResearchBookStyle | undefined,
    bookmark: metadata.bookmark === true,
    note: field("note"),
    quickStart: [...new Set([...list("quickStart"), ...list("tags")])],
    keywords: list("keywords"),
    keyTakeaways: list("keyTakeaways"),
    related: list("related"),
    archiveOrder: typeof metadata.archiveOrder === "number" ? metadata.archiveOrder : 0,
  };
}

export type ResearchArticle = NonNullable<ReturnType<typeof readArticle>>;

let articles: ResearchArticle[] | undefined;

export function getResearchArticles() {
  if (process.env.NODE_ENV === "production" && articles) return articles;

  const collection = readdirSync(contentRoot, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map(({ parentPath, name }) => readArticle(path.join(parentPath, name)))
    .filter((article) => article !== null);
  const slugs = new Set<string>();
  for (const { slug } of collection) {
    if (slugs.has(slug)) throw new Error(`Duplicate research article slug: ${slug}`);
    slugs.add(slug);
  }
  collection.sort((a, b) => a.archiveOrder - b.archiveOrder || a.title.localeCompare(b.title));

  if (process.env.NODE_ENV === "production") articles = collection;
  return collection;
}
