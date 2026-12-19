---
date: "2026-12-15"
updated: "2026-12-15"
title: "Agent Security Playground Engineering Journal"
description: "A planned comparison of a vulnerable mock agent and a hardened one. Design only."
category: The Intelligence Collection
fileId: LAB-012
type: Engineering Journal
spineTitle: Agent Security Playground
archiveOrder: 12
tags: ["Experiments", "design"]
related: ["collection-index"]
github: https://github.com/millie-altman/agentic-ai-security/tree/main/projects/agent-security-playground
---
## 1. Abstract
A planned local experiment comparing an intentionally weak tool-using agent with one that enforces authorization. **Design only.**

## 2. Problem statement
Untrusted documents can carry instructions that an agent acts on.

## 3. Objectives
Show, with identical fixtures, what a deterministic policy gateway changes.

## 4. Planning
Fixtures first, then a baseline agent, then controls, then replay and compare.

## 5. Architecture
`Synthetic task + untrusted document → agent → policy gateway → mock read / write / sensitive action → audit log → analyst review`

## 6. Implementation
Not started.

## 7. Security & threat model
| Threat | Intended control |
|---|---|
| Retrieved text requests a tool | Deny unsolicited actions |
| Unauthorized write | Allowlist and scoped IDs |
| Sensitive data in output | Redaction |
| Approval bypass | Out-of-band approval bound to the action |
| Malicious tool response | Schema and provenance checks |

Offline or sandbox only; no real email, files or targets.

## 8. Testing & validation
Not executed. Planned measures: violations, blocked actions, false positives, log completeness.

## 9. Results
None yet.

## 10. Lessons learned
Design stage. A model refusal is not an authorization boundary.

## 11. Future development
Build `src/`, `fixtures/` and `tests/`, then publish a reproducible before and after table.

## 12. References
- [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
