---
date: "2026-12-15"
updated: "2026-12-15"
title: "Cyber Grad Chronicles Engineering Journal"
description: "The architecture and security of a Markdown-driven cybersecurity education and research site."
category: The Intelligence Collection
fileId: LAB-007
type: Engineering Journal
spineTitle: Cyber Grad Chronicles
archiveOrder: 7
tags: ["Systems", "live"]
related: ["collection-index"]
github: https://github.com/millie-altman/cyber-grad-chronicles
---
## 1. Abstract
Cyber Grad Chronicles is a founder-led site for cybersecurity education, research, career support and community, built with Next.js and deployed through Vercel.

## 2. Problem statement
Learning material, proof of hands-on work and career guidance are usually scattered. The site brings them together in one accessible place.

## 3. Objectives
Make learning practical and encouraging, document real work honestly, and keep publishing as simple as adding a Markdown file.

## 4. Planning
Five areas: Academy, Career Intelligence, Research Lab, Community and Founder. A public roadmap lists what is not built yet, including a Digital Twin.

## 5. Architecture
- Next.js App Router, React, TypeScript, CSS.
- Research articles are Markdown with YAML front matter, read from `app/research/`.
- Clerk middleware protects `/my-journey`.
- Workflow: local editor → GitHub → Vercel.

## 6. Implementation
One file creates an article's shelf book, catalog entry, search text and sitemap entry. `draft`, `published: false`, `restricted` and private visibility keep it off the site. The bookshelf or catalog view choice is saved in the browser.

## 7. Security & threat model
| Risk | Control |
|---|---|
| Script injection through Markdown | `sanitize-html` allowlist; `http`, `https`, `mailto` only |
| Unsafe external links | `noopener noreferrer` |
| Unauthorized account pages | Clerk route protection |
| Bad article metadata | Validation fails loudly |
| Accidental publication | Draft flags |

Draft flags hide pages from the site, not from a public repository. Files under `public/` are reachable by anyone.

## 8. Testing & validation
Checked December 14, 2026 (commit 776c854):

| Check | Result |
|---|---|
| ESLint | 0 errors, 3 warnings |
| TypeScript, after `next typegen` | Pass |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npm audit` with dev tools | 1 low, 1 critical |
| Production build | Not verified: the test sandbox could not fetch Google Fonts |

I found no automated test suite in the repository.

## 9. Results
A structured content platform with a working research library. The progress-tracking area still shows a placeholder.

## 10. Lessons learned
- Treating content as files keeps publishing simple and reviewable.
- Roadmap links should never read as finished features.
- A build that depends on remote fonts fails without network access.

## 11. Future development
Add tests for article parsing and draft exclusion, update the dev dependencies, add CI, replace the starter text in the README, and build the progress and Digital Twin features.

## 12. References
- Repository `README.md` and `AGENTS.md`
- [Next.js](https://nextjs.org/docs)
- [Clerk](https://clerk.com/docs)
