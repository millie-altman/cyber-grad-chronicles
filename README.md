# Cyber Grad Chronicles

> 📖 **Write-up on Cyber Grad Chronicles:** [Cyber Grad Chronicles Engineering Journal](https://cybergradchronicles.com/research/cyber-grad-chronicles-engineering-journal)

A cybersecurity education, research and career platform, built and run by Millie Altman.

**Live site:** [cybergradchronicles.com](https://cybergradchronicles.com)

## What's on the site

| Area | What it covers |
|---|---|
| [Academy](https://cybergradchronicles.com/academy) | Introductory cybersecurity lessons |
| [Career Intelligence](https://cybergradchronicles.com/career) | Resume, LinkedIn, interview and job search guidance |
| [Research Lab](https://cybergradchronicles.com/research) | Threat intelligence, lab write-ups and career journals |
| [Military Spouse Hub](https://cybergradchronicles.com/military-spouse-hub) | Career, education and community resources |

## Built with

Next.js (App Router), React, TypeScript, Tailwind CSS and Clerk for authentication. Deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Sign-in features need your own Clerk keys in `.env.local`.

## Add a Research article

Copy your Threat Lens article into `app/research/threat-intelligence/` as a
`.md` file. The other article folders are `artificial-intelligence/`,
`career-journals/`, `community-awareness/`, and `labs-and-projects/` under
`app/research/`. Use a unique lowercase, hyphenated filename such as
`example-brief.md`. The filename becomes the URL `/research/example-brief`.

Add YAML front matter before the Markdown body:

```md
---
title: Example threat brief
description: A short summary for the library card and search results.
category: Threat Intelligence
tags:
  - Threat intelligence
keywords:
  - Example keyword
  - Alternate name
---

## Summary

Paste your article here.
```

Only `title`, `description`, and `category` are required in the front matter.
Use one of the existing library categories. `tags` appear in article previews.
`keywords` can contain aliases, acronyms, or other search terms. Search also
matches the article text and works alongside the category filter. Optional
fields include `lastUpdated`, `image`, `github`, `keyTakeaways`, and `related`
(a list of article slugs). See `app/research/threat-intelligence/apt29.md` for a full example.

The same file creates a book on its category shelf and an entry in Catalog View.
Add `spineTitle: "Short title"` for a shorter spine label while keeping the full
title in the preview, catalog, search, and article. Set `bookStyle: distinguished`
for a gold-trimmed binding, or `bookStyle: standard` for the regular binding.
Titles containing ThreatLens or Threat Lens use the distinguished binding by
default. Set `publishedAt: "YYYY-MM-DD"` to show a publication date in the
preview. `lastUpdated` is displayed separately when present.

Keep work off the public site with `draft: true`, `published: false`,
`restricted: true`, or `visibility: private` (also accepts `restricted`).
These articles are excluded from both library views, search, direct article
routes, and the sitemap. Keep confidential material outside a public repository.

If a Threat Lens export has existing front matter, merge the fields into that
block. For images hosted on this site, place the files in `public/` and write
site-relative links such as `/images/research/threat-intelligence/example.png`. A normal site build
adds the article to the library, search, and sitemap.
