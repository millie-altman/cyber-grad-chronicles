---
date: "2026-12-15"
updated: "2026-12-15"
title: "Agentic SOC Analyst Engineering Journal"
description: "A planned human-supervised alert investigation assistant. Design only."
category: The Intelligence Collection
fileId: LAB-013
type: Engineering Journal
spineTitle: Agentic SOC Analyst
archiveOrder: 13
tags: ["Experiments", "design"]
related: ["collection-index"]
github: https://github.com/millie-altman/agentic-ai-security/tree/main/projects/agentic-soc-analyst
---
## 1. Abstract
A planned assistant that helps investigate synthetic SIEM alerts and drafts findings for a human. **Design only.**

## 2. Problem statement
Triage requires gathering and weighing evidence, and confident unsupported answers are dangerous.

## 3. Objectives
Evidence-first drafts, stated uncertainty and no autonomous response actions.

## 4. Planning
Labeled synthetic dataset, read-only adapters, orchestration, review interface, security tests, lab report.

## 5. Architecture
`Alert → triage orchestrator → IOC enrichment, log correlation, intelligence retrieval, ATT&CK hypotheses → evidence check → draft → analyst decision`

## 6. Implementation
Not started.

## 7. Security & threat model
Read-only by default. No isolation, blocking, deletion or ticket dispatch. Tool output is untrusted. Personal data is minimized.

## 8. Testing & validation
Not executed. Planned cases: benign, known-bad, conflicting intelligence, injected tool output, missing source, containment request, noisy batch.

## 9. Results
None yet. Planned metrics: precision, recall, citation validity, unsupported claims, unauthorized actions, analyst corrections, latency and cost.

## 10. Lessons learned
Design stage. An ATT&CK mapping is a hypothesis, not proof.

## 11. Future development
Create the ground-truth dataset first.

## 12. References
- [MITRE ATT&CK](https://attack.mitre.org)
