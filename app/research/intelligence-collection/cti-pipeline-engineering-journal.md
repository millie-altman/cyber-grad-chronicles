---
date: "2026-12-15"
updated: "2026-12-15"
title: "AI-Assisted CTI Pipeline Engineering Journal"
description: "A scaffold for ingesting open threat feeds with traceable AI triage."
category: The Intelligence Collection
fileId: LAB-014
type: Engineering Journal
spineTitle: CTI Pipeline
archiveOrder: 14
tags: ["Experiments", "scaffold"]
related: ["collection-index"]
github: https://github.com/millie-altman/threat-intelligence-portfolio/tree/main/finished-intelligence/cti-pipeline
---
## 1. Abstract
A planned pipeline that ingests open feeds, normalizes them and uses a language model to summarize and classify with attribution. **Early scaffold: data model and decisions only.**

## 2. Problem statement
"The AI says it is bad" is not intelligence without source and confidence.

## 3. Objectives
Keep every enriched field traceable to raw data and keep humans reviewing.

## 4. Planning
ThreatFox ingestion, then LLM triage, more sources and deduplication, dashboard and weekly digest, IOC extraction, and possibly clustering.

## 5. Architecture
`ThreatFox, OTX, NVD, CISA, BSI → ingestion → processing → SQLite (Postgres later) → LLM triage → Streamlit dashboard`

## 6. Implementation
No pipeline code in the repository. The draft record has source IDs, type, value, timestamps, confidence, tags and the raw payload.

## 7. Security & threat model
To be written. Expected concerns: injection through feed text, poisoned indicators, and mixing source confidence with model estimates in one field.

## 8. Testing & validation
None yet.

## 9. Results
None yet.

## 10. Lessons learned
Recorded decisions: start with one simple source, and use SQLite until there is a real reason to move.

## 11. Future development
Phase 1 ingestion. Consider building it on ThreatLens to avoid two collectors, and tie it to a priority intelligence requirement. Add the linked `docs/roadmap.md`, which is missing.

## 12. References
- [ThreatFox](https://threatfox.abuse.ch)
