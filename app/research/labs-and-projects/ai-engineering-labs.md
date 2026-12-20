---
date: "2026-12-19"
updated: "2026-12-19"
title: "AI Engineering Labs: Course Projects and Security Notes"
description: "Three AI app labs built while following Ed Donner's AI courses, from a one-file FastAPI app to a Bedrock chatbot, with the security gaps each one would need closed before going live."
github: https://github.com/millie-altman/ai-engineering-labs
category: Labs & Projects
fileId: LAB-018
type: Project Write-Up
difficulty: Beginner
spineTitle: AI Engineering Labs
quickStart:
  - AI Engineering
  - Deployment
  - Cloud
  - Secure Defaults
keyTakeaways:
  - Course labs teach deployment fast, but they skip access control and spending limits.
  - Any page that calls a paid model on load can be turned into a bill by anyone who finds it.
  - Demo apps that handle sensitive data need clear "never enter real data" warnings.
related:
  - building-threatlens
  - cognitive-os-engineering-journal
  - prompt-injection
archiveOrder: 21
---

**Status:** Learning projects | **Repository:** [millie-altman/ai-engineering-labs](https://github.com/millie-altman/ai-engineering-labs)

## Overview

These are projects I built while taking Ed Donner's AI courses on Udemy. They follow the course exercises, so the original designs are his. I'm documenting them here because they show the deployment side of AI engineering, and because each one is a useful example of what a tutorial leaves out before something is safe to put online. My independent work is in projects like [ThreatLens](/research/building-threatlens) and [Cognitive OS](/research/cognitive-os-engineering-journal).

## The labs

| Lab | What it does | Main tools |
| --- | --- | --- |
| Instant | One-page AI app: each visit asks an OpenAI model to write a welcome message | FastAPI, OpenAI, Vercel |
| MediNotes (SaaS) | Turns a doctor's visit notes into a summary, next steps and a patient email, behind a sign-in, streaming the answer onto the page | Next.js, FastAPI, Clerk, OpenAI, Docker, AWS Lambda |
| Digital Twin | Chatbot that answers questions about a person's background from their profile and a summary, with conversation memory | Next.js, FastAPI, Amazon Bedrock, AWS Lambda, S3 |

## Security notes on each lab

**Instant.** Every page load makes a paid API call. That's fine for a lab, but a public deployment lets anyone run up the bill just by refreshing. The fix is to call the model only from a deliberate action, cache the result, or rate-limit the endpoint.

**MediNotes.** Sign-in through Clerk keeps strangers out, but the app handles what look like medical notes. It's a demo only, and real patient information should never be entered. A real version would need far more than authentication: data handling rules, logging limits and compliance review.

**Digital Twin.** As built in the lab, there's no sign-in or rate limiting, so anyone with the backend address could run up AWS charges. Saved conversations can be read by anyone who has the session ID. Before putting it online, it needs access controls and a spending alert, and session IDs need to be treated as secrets. A chatbot that speaks for a person is also a [prompt injection](/research/prompt-injection) target.

## What these labs taught me

- How quickly an AI app can go from one file to a deployed service on Vercel or AWS.
- How sign-in (Clerk), containers (Docker) and serverless hosting (Lambda) fit together.
- That the gap between "it works" and "it's safe to share" is mostly access control, cost limits and data handling, which is the same lesson my own projects are built around.

## Credit

Course material by [Ed Donner](https://github.com/ed-donner), including his [AI in Production course repo](https://github.com/ed-donner/production).
