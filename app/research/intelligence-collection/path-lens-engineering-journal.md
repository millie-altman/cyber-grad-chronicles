---
date: "2026-12-19"
updated: "2026-12-19"
title: "Path Lens Engineering Journal"
description: "A local job search workspace that matches a resume to a posting, drafts applications only from your own facts, and never submits without approval."
category: The Intelligence Collection
fileId: LAB-017
type: Engineering Journal
spineTitle: Path Lens
archiveOrder: 17
tags: ["Systems", "in development"]
related: ["collection-index", "job-search-agent-engineering-journal", "cognitive-os-engineering-journal"]
github: https://github.com/millie-altman/path-lens
---
**Status:** Working prototype; auto-apply in development | **Repository:** [millie-altman/path-lens](https://github.com/millie-altman/path-lens)

## 1. Abstract
Path Lens is a job search workspace that runs on your own computer. It is the built version of the [Human-Approved Job Search Agent](/research/job-search-agent-engineering-journal) specification (working name JobPilot). You bring a resume and a job posting. It shows which requirements you meet and why, drafts a tailored resume and cover letter using only lines from your own resume, and waits for your approval before anything leaves your machine.

## 2. Problem statement
Tailoring applications is repetitive, and the usual shortcut, letting an AI rewrite your resume, invites invented skills and claims you can't back up. Automated "apply" tools add a second risk: submitting the wrong thing, or submitting to a form that changed.

## 3. Objectives
- Explain every match with the evidence behind it, and show gaps honestly.
- Never put a claim in a draft that can't be traced to the user's own facts.
- Work fully without AI and at no cost; make paid AI optional, visible and confirmed.
- Never submit an application without explicit, current approval.

## 4. Planning
The workflow tracks each job from found to submitted:

`profile → add or import job → analyze fit → draft application → review → approve → download or check form → confirm submission → receipt`

The sample workspace at `/demo` uses fictional jobs and in-memory data, so the whole flow can be shown without personal information.

## 5. Architecture
- **Server:** Node.js and plain JavaScript, bound to `127.0.0.1`. No accounts.
- **Documents:** Python 3 standard library for reading PDF, DOCX and TXT resumes and exporting a single-column Word document; `pdftotext` for PDFs.
- **Employer forms:** Playwright with Microsoft Edge, for a narrow set of simple forms.
- **Storage:** one local JSON file for profile, applications and receipts.
- **AI:** every model call goes through a single function in one file, in mock mode by default.

## 6. Implementation
**Fit analysis.** Each requirement has equal weight. A match needs all of a requirement's significant terms in one resume line, and numbers and some negation terms are sent to manual review. Scores measure wording overlap, not hiring odds, and the app says so.

**Drafting.** Matching lines are promoted into the resume, and the cover letter template uses exact source lines. Any unsupported text, or a missing answer to a screening question, blocks approval.

**Resume uploads.** Up to five files, each up to 5 MB and 80,000 extracted characters, with an editable preview before saving. Temporary PDF files are removed after parsing.

**Job import and connectors.** Batch import of up to 250 jobs, plus optional connectors for exact HTTPS URLs that the user configures (Greenhouse public board JSON and JobPosting JSON-LD pages). No automatic polling.

## 7. Security & threat model
| Risk | Control |
|---|---|
| Fabricated experience | Drafts are built from saved resume lines; untraceable text blocks approval |
| Surprise API charges | Mock mode by default; live calls only when `ALLOW_API_CALLS=true` is set by the user. Each action shows the model, payload and estimated cost first, and only **Send 1 request** dispatches. No auto-runs or retries |
| Stale approvals | Previews expire after five minutes, after changes or on use. Editing the profile clears drafts and approvals on unfinished jobs |
| Form changes after approval | The submitter re-reads the complete form page immediately before posting; any change cancels approval |
| Duplicate submissions | A missing confirmation receipt locks retries until the user checks with the employer |
| Untrusted job postings | Postings are data. Only one static same-origin POST form type is supported; logins, uploads, scripts, hidden fields and redirects are refused |
| Local data exposure | Loopback-only server, no accounts. Known gap: no encryption at rest, so the JSON file and its backups must be protected |

## 8. Testing & validation
`npm test` runs 21 offline tests covering resume handling, AI action gating and the agent workflow. The sample workspace and all automated tests run in mock mode. All 21 passed on the current main branch (December 2026). Live connector integrations have only been tested against local fixtures.

## 9. Results
A working local workspace that covers matching, drafting, Word export, job tracking and approval-gated form submission, with free local operation and optional, confirmed AI actions.

## 10. Lessons learned
- **Traceability beats fluency.** Requiring every draft line to map to a source fact makes the output less flashy and much more trustworthy.
- **Approval has to be bound to what was approved.** Expiring previews and re-checking the form right before submission closes the gap between "I said yes" and "this is what was sent."
- **Honest scoring matters.** Labeling scores as wording overlap avoids implying a prediction the tool can't make.

## 11. Future development
- Auto-apply, in development: extending approval-gated submission to more employers while keeping the human approval step.
- Support for more employer form types, if they can be handled safely.
- Encryption at rest for the local data file.

## 12. References
- Project [README](https://github.com/millie-altman/path-lens#readme) and [detailed guide](https://github.com/millie-altman/path-lens/blob/main/docs/guide.md)
- Original specification: [Human-Approved Job Search Agent](/research/job-search-agent-engineering-journal)
