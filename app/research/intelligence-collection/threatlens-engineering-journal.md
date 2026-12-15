---
title: "ThreatLens Engineering Journal"
description: "A local cyber threat intelligence workbench with verified history, tool-free AI research and human approval."
category: The Intelligence Collection
fileId: LAB-005
type: Engineering Journal
spineTitle: ThreatLens
archiveOrder: 5
tags: ["Systems", "built, preparing release"]
related: ["collection-index", "building-threatlens"]
github: https://github.com/millie-altman/agentic-ai-security/tree/main/projects/threat-lens
---
## 1. Abstract
ThreatLens is a local CTI workbench. It collects public vulnerability and advisory data, keeps a checksummed history, supports search and comparison, and offers operator-started AI research and drafting. A person approves the exact Markdown before export. Release target: v0.1.0 (preparing release).

## 2. Problem statement
Threat research means filtering fast-changing feeds, preserving where each claim came from, and keeping source statements separate from analyst judgment. The engineering question: which controls can be verified independently of how a model behaves?

## 3. Objectives
- Collect only from authorized sources, with provenance.
- Detect corrupted or incomplete local data.
- Give the model no tools and validate its citations.
- Require human approval before export.
- Back these claims with tests and CI evidence.

## 4. Planning
Phase 1 built intelligence collection and the secure foundation, starting with CISA KEV alone, then adding NVD, FIRST EPSS, CISA advisories and approved RSS feeds. Phase 2 added AI research and citations. Still open: the release pull request and tag, and fuller extraction of CVEs, IOCs and threat actors. Autonomous orchestration and cross-source verification are future work.

## 5. Architecture
`Sources → authorized collectors → validate, enrich, merge → versioned JSON + SHA-256 sidecars → FastAPI + Next.js on loopback → research and writing (on request) → human approval → Markdown export`

The AI step uses the OpenAI Responses API with structured output and zero tools. Publishing happens outside the app; ThreatLens only records it.

## 6. Implementation
- Python (FastAPI, HTTPX, Pydantic, defusedxml, feedparser) and Next.js/React.
- Exact-host HTTPS allowlisting, no redirects, bounded retries and response sizes.
- Deterministic UUID5 record identities and deduplication.
- Revalidation on read, with fallback to the newest verifiable snapshot.
- Approval bound to the SHA-256 of the Markdown bytes; edits revoke it.
- Daily limits on AI requests and a switch that disables them.

## 7. Security & threat model
STRIDE analysis lives in `docs/threat-model.md`.

| Risk | Control | Residual risk |
|---|---|---|
| SSRF, malicious URLs | Host allowlist, HTTPS, no redirects | No network-level egress control |
| Poisoned data | Strict schemas, provenance, checksums | No cross-source verification |
| Prompt injection | Instructions separated from excerpts, no tools | Live-model resistance unmeasured |
| False citations | Citation IDs validated locally | A valid ID may not support the claim |
| Tampering | SHA-256 sidecars | Detects mismatch, does not authenticate origin |

The design assumes a trusted, single-user workstation.

## 8. Testing & validation
The project records 506 passing tests in its final MVP gates, with 98.26% application coverage, zero Bandit findings and zero known dependency vulnerabilities.

**Independent rerun, December 14, 2026** (commit 9a019f6, Linux, Python 3.12.3): **505 passed, 1 failed**, total coverage about 98%.

- Failing test: `test_combined_reuses_and_tracks_usage`. It expected `[S1]` to be the CISA KEV URL; the draft cited Cisco Talos. It failed on repeated runs.
- The hash-locked install did not complete (one hash mismatch), so I used the unpinned requirement files. The project targets Python 3.12.10 on Windows.
- The cause is not yet established. Evidence ordering that differs by environment is a hypothesis to check.

## 9. Results
A working local workbench. Recorded results include 1,805 CISA KEV records collected and reloaded in 2.45 s (historical run), and a mocked browser audit where the downloaded file's digest matched the approved one. Model accuracy has not been measured.

## 10. Lessons learned
- A successful scanner run is not proof: an audit once passed with an empty inventory, so an independent validator was added.
- Safe in preview is not safe after export: HTML shown as text locally could render elsewhere.
- A pre-check does not stop a concurrent overwrite; exclusive file creation does.
- Loopback apps still need Origin and Host checks, and careful logging.

## 11. Future development
Fix or explain the Linux test failure, tag v0.1.0, measure claim support against a labeled source set, add backfill after outages, and add signed provenance.

## 12. References
- Repository docs: `architecture.md`, `threat-model.md`, `lab-writeup.md`, `development-log.md`
- [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [NIST NVD](https://nvd.nist.gov/developers/vulnerabilities)
- [FIRST EPSS](https://www.first.org/epss/api)
