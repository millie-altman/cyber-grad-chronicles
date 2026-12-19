---
title: The Python Analyst Toolkit
category: Labs & Projects
fileId: LAB-002
originalTitle: 'Python Security Tools: Automating Analyst Workflows'
type: Project Write-Up
difficulty: Beginner
description: How I built Python tools for phishing analysis, header review, indicator enrichment, and repeatable analyst workflows.
image: /images/research/labs-and-projects/python-security-tools.png
date: "2026-08-15"
updated: "2026-08-15"
quickStart:
  - Python
  - Security Automation
  - SOC Workflow
  - Beginner Friendly
note: Start with one repeatable task instead of trying to automate everything at once. Pick something simple, like checking URLs or organizing indicators, then build from there.
keyTakeaways:
  - Small scripts can improve investigation consistency.
  - Python should help answer security questions.
  - Repeatable workflows are a strong beginner starting point.
  - Automation supports analyst judgment.
  - Clear documentation makes tools more useful.
github: https://github.com/millie-altman/python-security-tools
related:
  - lessons-from-the-lab
  - cti-research-lab
  - phishing-red-flags
archiveOrder: 18
---

This project focuses on using Python to automate small but useful cybersecurity analyst tasks. Instead of treating Python as just a programming language, I used it as a way to make investigations faster, more consistent, and easier to repeat.

## Why I built it

As I worked through phishing investigations and threat research, I noticed that many analyst tasks follow repeatable patterns: checking URLs, reviewing email headers, enriching IP addresses, identifying suspicious indicators, and organizing findings.

I built these tools to practice the type of automation a SOC analyst, junior threat analyst, or security researcher might use during everyday investigations.

## What the project includes

- Phishing URL analysis workflows
- Email header review concepts
- IP enrichment using threat intelligence sources
- Indicator organization and investigation notes
- Beginner-friendly Python security scripting

## What I learned

This project taught me that automation does not need to be huge to be useful. Even small scripts can reduce repetitive work and make investigations more consistent.

It also helped me think more like an analyst. The goal is not just to write code that runs. The goal is to write code that helps answer security questions.

## How it connects to cybersecurity

Python is useful across many cybersecurity roles because it helps analysts collect, parse, enrich, and organize information. For CTI and SOC work, that can mean turning raw indicators into something easier to investigate and explain.
