---
date: "2026-12-11"
updated: "2026-12-17"
title: What Building ThreatLens Taught Me About Securing Agentic AI
github: https://github.com/millie-altman/threat-lens
category: AI Security Research
fileId: AI-005
type: Project Reflection
difficulty: Intermediate
description: A first-person reflection on limiting AI authority, tracing claims to evidence, and enforcing human approval in a threat intelligence workbench.
spineTitle: Securing Agentic AI
bookStyle: distinguished
quickStart:
  - Agentic AI
  - Indirect Prompt Injection
  - Least Privilege
  - Human Review
keyTakeaways:
  - Limit model authority by keeping calls explicit and tool-free.
  - Show readers which claims come from sources and which are model assessments.
  - Verify citation references in code and have a reviewer check whether they support the claims.
  - Bind approval to the exact revision and evaluate live model behavior separately.
related:
  - building-threatlens
  - indirect-prompt-injection
  - prompt-injection
archiveOrder: 7
---

The most useful thing I learned building ThreatLens is that securing an AI agent is mostly about deciding what the AI is allowed to do, not about making the AI smarter. This reflection walks through the concepts I had to learn, the design choices that taught them to me, and the questions I still can't answer. If you are moving from traditional cybersecurity into AI security, as I am, I hope it saves you some of the detours.

[ThreatLens](/research/building-threatlens) is a local cyber threat intelligence (CTI) workbench. It collects public intelligence from sources like CISA KEV and NIST NVD, stores it with integrity checks, and lets me ask an AI model for cited research and article drafts. A human has to review and approve each article revision before export. It is a v0.1.0 MVP still being prepared for release, and it is meant for defensive research and portfolio demonstration.

## Why I started with security instead of AI

My background is traditional cybersecurity, so I came to this project asking a familiar question: what can go wrong, and who could make it go wrong? That led me to build a threat model before I built any AI feature.

Threat intelligence turned out to be a great place to learn this. The inputs are written by or about adversaries, so they can be wrong, stale or deliberately misleading. The outputs can be damaging if they are wrong, because a false claim about a threat actor, published under a security brand, is hard to take back. And the pull toward full automation is strong. Those three facts together force the central question of agentic security: how much autonomy should the AI get?

## Concept 1: An agent is a model plus authority

A chatbot produces text. An agent reads things, decides, and acts, often by calling tools. That difference is where most of the new risk lives.

Two ideas helped me think about it:

- **Indirect prompt injection.** If a model reads text written by someone else, such as a feed entry or an advisory, that text can contain instructions the model might follow. In CTI, where the content is attacker-influenced by nature, this is not a hypothetical.
- **Excessive agency.** The damage from a successful injection depends on what the model can do. A model that can only write text can do far less harm than one that can browse, run commands or send messages.

Seeing these two together changed my design. I could not stop injection entirely, but I could limit what a manipulated model could do.

## Concept 2: Take capability away before you try to filter behavior

The single most reliable control in ThreatLens is that the model gets zero tools. It has no browsing and no way to act. It receives bounded excerpts of records the application already collected and verified, and it returns structured output that the application validates.

Every AI call is also the result of a deliberate click. Opening the dashboard, refreshing data, searching and comparing snapshots never touch the model. There is no background loop for an attacker to hijack.

The lesson for a learner: it is easier to defend a system that cannot do dangerous things than to watch a capable system and hope you catch the bad moment. Ask early, "what is the least this component needs?"

## Concept 3: Keep facts and judgments visibly apart

Language models are fluent, which makes their mistakes persuasive. In ThreatLens, research results show source-reported facts separately from the model's own assessment, and uncertainties are labeled. If a topic has no matching local data, the tool says there is an evidence gap rather than quietly filling it.

This is a design choice about the reader, not the model. A person reviewing the output should always be able to tell what a source actually said and what the model inferred.

## Concept 4: A valid citation is not a true claim

This was the lesson I found most humbling. The writing step cites evidence IDs, and ThreatLens checks that each ID exists and resolves it to a saved source URL. That catches invented citations.

What it cannot catch is a real citation attached to a claim the source does not support. The application cannot tell whether the cited text says what the draft says it does. That judgment is still the human reviewer's job, and I wrote the review workflow around it.

I now think of this as a pattern: a control often narrows a risk without removing it, and part of the work is being honest about the remainder.

## Concept 5: Make human approval enforceable

"A human reviews it" is easy to say and easy to undermine. In ThreatLens, approval is tied to the SHA-256 hash of the exact Markdown that was reviewed. If anyone edits the text afterward, that creates a new revision and the earlier approval no longer applies. Approval also requires a verified citation and a References section, and saved articles cannot contain raw HTML, images or inline links.

At export, the tool can verify that the Markdown matches the version the reviewer approved. Review stops being a ritual and becomes a property the system enforces.

## Concept 6: Budget the AI like any other resource

Agents can run up costs or be spammed. ThreatLens caps explicit AI requests per day, reserves provider call slots, rejects replayed request IDs and near-identical submissions within 60 seconds, and shows token usage in Settings. There is also a global switch that turns off all AI execution while leaving manual editing available. These are ordinary resource-abuse controls applied to a new kind of component.

## Concept 7: Trustworthy AI needs a trustworthy foundation

Most of my time went into the non-AI layer: HTTPS-only collection with exact hostname allowlisting, strict schema validation, deterministic record identities, atomic writes, checksums and hash-pinned dependencies. That felt like a detour at first. It wasn't. If the data going into the model is verified and bounded, the remaining AI risk is far easier to reason about.

The verification effort followed the same idea. The final MVP run passed 506 tests with 98.26% application coverage and 100.00% coverage on the CI evidence module, with zero Bandit findings and zero known dependency vulnerabilities detected by the audits. Those numbers tell me the controls are tested. They say nothing about how a live model behaves, which brings me to what I haven't shown yet.

## What I haven't proven

The honest limit of this project is that I have not yet run live evaluations against a real model for hallucination, false attribution or prompt injection. Everything I have said about model-side risk is a design argument, not a measured result. Other gaps remain:

- Claims are not yet cross-checked across multiple sources.
- Collection windows are bounded (24 hours for NVD, 14 days for RSS and Atom), so downtime can leave gaps.
- The design assumes a trusted local workstation, with no network egress enforcement.
- The multi-agent architecture in my original proposal, with specialized verification, analysis and reporting agents, is still future work.

I would rather publish these gaps than let a clean test report suggest more than it shows. Coverage and security scans do not prove the absence of vulnerabilities.

## Questions to try on your own project

If you are building something similar, these are the questions ThreatLens taught me to ask:

1. What is the least authority this AI component needs, and can I give it less?
2. Which inputs are attacker-influenced, and what is the worst thing the model could do after reading them?
3. Can a reader tell what is a source's claim and what is the model's inference?
4. Which of my controls narrow a risk, and which actually remove it? Have I said which is which?
5. If a human approves something, what stops it from changing afterward?
6. What would I need to measure, not just argue, to trust this system?

## What comes next

My next steps are live evaluations for hallucination, attribution and prompt injection; cross-source claim verification; AI extraction of CVEs, indicators, threat actors and ATT&CK techniques; and an experiment with multi-agent orchestration that keeps the same human-approval boundary. The code, threat model and documentation are in the [ThreatLens repository](https://github.com/millie-altman/threat-lens).

ThreatLens treats all external content as data and is intended for defensive research and portfolio demonstration only.
