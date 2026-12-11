This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/academy) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
