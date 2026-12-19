---
date: "2026-12-15"
updated: "2026-12-15"
title: "Secure MCP Server Engineering Journal"
description: "Design notes for a defensive MCP server with explicit trust boundaries. In development."
category: The Intelligence Collection
fileId: LAB-011
type: Engineering Journal
spineTitle: Secure MCP Server
archiveOrder: 11
tags: ["Experiments", "in development"]
related: ["collection-index"]
github: https://github.com/millie-altman/agentic-ai-security/tree/main/projects/secure-mcp-server
---
## 1. Abstract
A planned defensive security-information MCP server for testing what happens when an AI client calls tools across trust boundaries. **In development; the public repository holds the design only.**

## 2. Problem statement
A tool-enabled model can be steered into calls its user never intended.

## 3. Objectives
Fail closed, scope every tool, require approval for writes, and record decisions.

## 4. Planning
Still to build: implementation, setup guide, threat model, integration tests and a documented protocol version.

## 5. Architecture
`Client → identity check → authorization policy → argument schema and limits → sandbox adapter → output redaction → audit record → response`

## 6. Implementation
No published code. Proposed tools: `lookup_cve`, `search_ioc`, `query_logs` (read); `create_incident`, `update_incident` (write, approval required). Synthetic or public data only.

## 7. Security & threat model
The model cannot assign roles, approve actions, choose filesystem roots or override policy. Approvals bind to actor, action, resource, arguments and expiry.

## 8. Testing & validation
Not executed. Planned: unknown tool fails closed, wrong scope denied, oversized arguments rejected, injected tool output gains nothing, rate limits measured, secrets absent from logs.

## 9. Results
None yet.

## 10. Lessons learned
Design stage. The guiding principle: authorization belongs in code, not in a prompt.

## 11. Future development
Start with one read-only tool and its denial tests before adding any write tool.

## 12. References
- [Model Context Protocol specification](https://modelcontextprotocol.io/specification)
