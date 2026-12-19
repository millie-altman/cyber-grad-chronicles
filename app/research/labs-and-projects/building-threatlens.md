---
date: "2026-12-11"
updated: "2026-12-17"
title: "Building ThreatLens v0.1.0"
description: A security-first cyber threat intelligence workbench for collecting public intelligence, drafting cited research, and reviewing articles before export.
github: https://github.com/millie-altman/threat-lens
category: Labs & Projects
fileId: LAB-004
type: Project Write-Up
difficulty: Intermediate
spineTitle: Building ThreatLens
bookStyle: distinguished
quickStart:
  - Cyber Threat Intelligence
  - AI Security
  - Human Review
  - Secure Engineering
keyTakeaways:
  - Verify provenance and snapshot integrity before adding AI to the workflow.
  - Require explicit operator actions for tool-free model calls.
  - Bind approval to the exact Markdown and have a human verify that citations support its claims.
related:
  - securing-agentic-ai-with-threatlens
  - cti-research-lab
  - python-security-tools
  - indirect-prompt-injection
archiveOrder: 20
---

**Release target:** v0.1.0 local MVP | **Status:** Portfolio release preparation | **Repository:** [millie-altman/threat-lens](https://github.com/millie-altman/threat-lens)

## Overview

ThreatLens is a local cyber threat intelligence (CTI) platform that collects authorized public intelligence, keeps a verified history of it, and supports on-demand AI research and article drafting with mandatory human review. It runs on a trusted workstation and is built for defensive research and portfolio demonstration.

This lab documents what I built, how it is put together, how to run it, how I verified it, and what is still unfinished.

## Objectives

1.  Personal research assistant: automate repetitive intelligence collection and analysis.
2.  Public educational resource: turn complex incidents into understandable briefs.
3.  Professional portfolio: demonstrate agentic AI engineering, cybersecurity, automation and secure system design.

The guiding rule throughout was to build the secure foundation first and add AI capability only once the controls around it were tested.

## What was built

### Collection and data integrity

- Modular Python project with centralized YAML configuration and validated Pydantic data contracts.
- Secure collection using HTTPS, exact hostname allowlisting, TLS verification, bounded retries and response sizes, and strict JSON validation.
- Deterministic UUID5 record identities, source provenance, UTC timestamps and deduplication with deterministic tie handling.
- Local JSON snapshots with unique filenames, atomic writes, SHA-256 sidecars, bounded reads, path restrictions and schema revalidation.
- Independent integrity checks for normalization, deduplication and persistence round trips, categorized exit codes and sanitized logging.

### Intelligence sources

| Source | Type | Status |
| --- | --- | --- |
| CISA KEV | Known exploited vulnerabilities | Enabled |
| NIST NVD | Recently modified CVEs and CVSS base metrics | Enabled |
| CISA cybersecurity advisories | Advisories | Enabled |
| Cisco Talos (RSS) | Security news and research | Enabled |
| FIRST EPSS | 30-day exploitation probability | Enabled as CVE enrichment |
| MITRE ATT&CK, AlienVault OTX, Microsoft Security Blog, Google Threat Intelligence, BleepingComputer, The Hacker News | Various | Proposed |

Source reputation does not establish the truth of individual claims, and proposed sources need authorization and validation before integration.

### The workbench

A loopback-only FastAPI backend and Next.js dashboard provide seven pages:

| Page | Purpose |
| --- | --- |
| Intelligence | Browse the latest verified snapshot; filter by source, topic, dates, CVSS severity, EPSS and KEV status; hand up to eight records to Research or Reports |
| Snapshots & Research Library | Search history, inspect original JSON and citations, compare snapshots, export and restore backups |
| Research | Start a cited assessment from a topic, CVEs or selected records |
| Reports | Generate technical briefs, executive summaries or public articles; preview, revise and export Markdown |
| Human Review | Inspect exact Markdown, evidence and citation warnings; approve, reject or request changes |
| Publishing | Copy or download approved Markdown and record publication done externally |
| Settings | Check AI availability, toggle AI, inspect daily usage |

Opening or refreshing the dashboard never triggers a model call. Research, drafting and AI revisions each require an explicit submission.

## Architecture

Authorized sources (CISA KEV, NVD, approved feeds, EPSS) → authorized collectors → validate, enrich and merge against the previous verified snapshot → versioned JSON with SHA-256 sidecars → loopback FastAPI and Next.js for search, comparison and evidence inspection. From there, an explicit research or writing action calls a budgeted, tool-free Responses API step, which produces validated research and cited draft revisions. A human approves the exact Markdown, which is then exported with a local publication record.

The original proposal also describes an autonomous multi-agent design (orchestrator plus verification, analysis, enrichment, risk and reporting agents). That remains future work. The MVP implements the operator-driven slice of it: citation checks, tool-free model calls and human approval.

## Technology stack

Python 3.12.10, FastAPI, Uvicorn, Next.js, React, HTTPX, Pydantic, PyYAML, feedparser, defusedxml, the OpenAI Responses API via a hash-locked SDK, pytest, RESPX, coverage.py, Bandit, pip-audit, pip-tools, Git and GitHub Actions.

## Running it yourself

You need Windows PowerShell, Python 3.12.10 and Node.js 22 or later. Use a short checkout path on Windows to avoid path length failures when installing the SDK.

```powershell
python -m venv .venv
$python = '.\.venv\Scripts\python.exe'
& $python -m pip install --require-hashes --no-cache-dir --only-binary=:all: -r docs/requirements-bootstrap-lock.txt
& $python -m pip install --require-hashes --no-cache-dir --only-binary=:all: -r docs/requirements-lock.txt
& $python -m pip check
npm.cmd ci --ignore-scripts
$env:Path = (Resolve-Path '.\.venv\Scripts').Path + ';' + $env:Path
npm.cmd run dev
```

Then open the dashboard at `http://127.0.0.1:3000` and check API health at `http://127.0.0.1:8000/health`. An empty catalog is expected on first run. Select Update Intelligence to collect live public data, or run `& $python main.py` from the project directory.

No credentials are needed for collection or the dashboard. The optional AI features use `OPENAI_API_KEY` and `OPENAI_MODEL` from `.env`. `NVD_API_KEY` is optional. For a demo with no AI requests, leave the OpenAI variables unset and keep AI disabled in Settings or set `ai.enabled: false` in `config/settings.yaml`.

## Security and verification

### Engineering controls

- STRIDE threat model, extended for the active AI components, with adversarial regression tests and documented residual risks.
- Hash-pinned bootstrap, runtime and development dependencies, with clean-environment rebuilds and vulnerability assessments.
- A GitHub Actions workflow that builds isolated environments, runs five dependency audits, Bandit and the regression suite, and enforces separate 98% combined coverage gates.
- An independent validator (`scripts/validate_ci_evidence.py`) that requires nine reports and rejects incomplete evidence. In a controlled hosted test, an emptied dependency inventory was rejected with exit code 1.

### Results

| Metric | Result |
| --- | --- |
| Final MVP test run | 506 tests passed |
| Application coverage (statement + branch) | 98.26% |
| CI evidence module coverage | 100.00% |
| Coverage gate | 98% per scope |
| Bandit findings | 0 |
| Known dependency vulnerabilities detected by Python and npm audits | 0 |
| CI evidence reports accepted | 9 of 9 |
| Clean Windows install, loopback startup without credentials | Verified |
| Live collection displayed as a verified partial snapshot | Verified |

An earlier hosted baseline (November 28, 2026) recorded 351 passing tests and 99.30% application coverage, plus a live CISA KEV collection of 1,805 records in 2.45 seconds on November 25, 2026. Those are historical figures, not current catalog counts or performance guarantees.

Coverage and security scans do not prove the absence of vulnerabilities.

## Challenges and lessons learned

- Build the boring layer first. Strict parsing, provenance, hashing and atomic writes made every later feature easier to trust and test.
- Removing capability beats filtering behavior. Giving the model zero tools and requiring explicit invocation was more dependable than trying to police a capable agent.
- Make review enforceable. Binding approval to the SHA-256 of the exact Markdown means a human approval cannot silently drift from what is exported.
- Be exact about control limits. Citation IDs are validated, but whether a source supports a claim is still a human judgment, and the docs say so.
- Windows details matter. Path length and PATH handling affected setup, so the guide addresses them directly.

## Limitations

- Live model evaluations for hallucination, attribution and prompt injection are not done yet.
- No cross-source claim verification. NVD (24-hour) and RSS/Atom (14-day) windows can leave gaps after downtime or truncation.
- Assumes a trusted local workstation, with no network egress enforcement, transactional multi-file persistence or authenticated snapshot provenance.
- Multi-agent orchestration, AI extraction of CVEs, IOCs, actors and ATT&CK techniques, and broader source coverage are planned.

## Roadmap

Phases 1 through 9 are largely complete, covering secure collection, the Responses API integration, the dashboard, reporting, persistent history and the security audit. Remaining items:

- Open the release pull request, tag v0.1.0 and publish the release, after hosted CI on the release revision.
- Live AI evaluations (hallucination, attribution, prompt injection).
- LangGraph orchestration with specialized agents and failure handling.
- Broader sources and cross-source claim verification.
- A recorded demonstration and a sanitized portfolio publication.

## Resources

The repository includes a portfolio overview with a synthetic demo, system architecture, threat model, dependency management notes, development log and a technical lab write-up under `docs/`.

ThreatLens treats all external content as data and is intended for defensive research and portfolio demonstration only.
