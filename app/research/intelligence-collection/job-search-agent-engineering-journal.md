---
date: "2026-12-15"
updated: "2026-12-15"
title: "Human-Approved Job Search Agent Engineering Journal"
description: "A specification for a user-initiated job search agent that never applies without approval."
category: The Intelligence Collection
fileId: LAB-015
type: Engineering Journal
spineTitle: Job Search Agent
archiveOrder: 15
tags: ["Experiments", "specification"]
related: ["collection-index", "path-lens-engineering-journal"]
github: https://github.com/millie-altman/path-lens
---
> **Update:** This specification is now being built as [Path Lens](/research/path-lens-engineering-journal).

## 1. Abstract
JobPilot (working name) is a local agent designed to find remote jobs, score fit, tailor a resume and prepare applications for human approval. **Specification only.**

## 2. Problem statement
Applications are repetitive, and careless automation can invent experience or submit the wrong thing.

## 3. Objectives
Run only on request, never fabricate, and never submit without approval.

## 4. Planning
Seven milestones: foundation, sources, scoring, tailoring, approval gate, dry-run form filling, live submission.

## 5. Architecture
`discover → deduplicate → filter → score → tailor → verify → fill → human review → submit → record`

Ordinary code controls the flow; the model judges fit and writes.

## 6. Implementation
Not started. `AGENTS.md` and `README.md` are written.

## 7. Security & threat model
Job posts are untrusted input. Approval is bound to a hash of the exact application. The model has no approve or submit tool. No CAPTCHA bypass; LinkedIn and Indeed stay manual.

## 8. Testing & validation
Not executed. Planned: reused or expired approval, edited package, invented skill, injected job post.

## 9. Results
None yet.

## 10. Lessons learned
Design stage. Safety rules need enforcement in code and tests.

## 11. Future development
Build milestone 1.

## 12. References
- Project `AGENTS.md` and `README.md`
