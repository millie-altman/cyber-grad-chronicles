---
title: The Lazarus Dossier
category: Threat Intelligence
fileId: ACT-003
originalTitle: Lazarus Group
type: Threat Actor Profile
difficulty: Intermediate
description: A North Korean threat actor linked to espionage, destructive malware, and financial theft.
image: /images/research/threat-intelligence/lazarus-group.png
date: "2026-08-15"
updated: "2026-08-15"
quickStart:
  - CTI Focus
  - Financial Theft
  - Destructive Malware
  - Nation-State
note: Lazarus Group is important because of its range. It blends espionage, financial crime, and destructive capability in a way that makes motivation especially important to understand.
keyTakeaways:
  - Lazarus blends financial and geopolitical objectives.
  - Nation-state activity can overlap with cybercrime.
  - Strategic context matters in CTI.
  - Financial systems require strong monitoring.
  - Actor motivation helps explain targeting.
github: https://github.com/millie-altman/threat-actor-profiles/blob/main/nation-state/lazarus-group.md
related:
  - apt29
  - volt-typhoon
  - wannacry
archiveOrder: 15
---

Lazarus Group is a North Korean state-linked threat actor associated with cyber espionage, financial theft, destructive malware, and long-running campaigns targeting governments, financial institutions, cryptocurrency platforms, and critical infrastructure.

Unlike many threat groups that specialize in a single objective, Lazarus Group demonstrates how one organization can conduct intelligence collection, generate revenue for a sanctioned regime, and support geopolitical objectives through cyber operations.

<section class="analyst-snapshot">
<h2>Analyst Snapshot // Intelligence Brief</h2>
<div class="snapshot-grid">
<div>
<span>Threat Type</span>
<p>Nation-State Advanced Persistent Threat (APT)</p>
</div>
<div>
<span>Primary Motivation</span>
<p>Financial gain, strategic espionage, and geopolitical objectives</p>
</div>
<div>
<span>Primary Tactics</span>
<p>
Supply chain compromise, malware deployment, phishing campaigns,
cryptocurrency theft, and custom backdoors
</p>
</div>
<div>
<span>Primary Targets</span>
<p>
Financial institutions, cryptocurrency platforms, defense contractors,
governments, healthcare organizations, and critical infrastructure
</p>
</div>
<div>
<span>Analyst Level</span>
<p>Advanced</p>
</div>
</div>
</section>

## Background

Lazarus Group has been linked to numerous high-profile cyber campaigns over the past decade. Their operations span multiple industries and regions, making them one of the most consistently studied nation-state actors in cyber threat intelligence.

Their activity illustrates how nation-state operations often evolve over time, adapting new tools, infrastructure, and targeting strategies while maintaining broader strategic objectives.

## A unique operational model

One of Lazarus Group's defining characteristics is the combination of espionage and financially motivated operations. While many nation-state actors primarily gather intelligence, Lazarus has repeatedly conducted operations designed to generate revenue through cyber theft.

This blend of intelligence collection and financial crime makes the group particularly unique within the modern threat landscape.

## Primary objectives

- Strategic intelligence collection
- Financial theft and cryptocurrency targeting
- Long-term persistence within victim environments
- Support of broader geopolitical objectives
- Disruption of organizations considered strategically valuable

## Defensive lessons

Because Lazarus Group operates across multiple sectors and attack methodologies, defenders must focus on layered security rather than looking for a single attack pattern.

Strong identity controls, continuous monitoring, threat hunting, network segmentation, and behavioral detection all contribute to reducing the likelihood of successful long-term compromise.

- Continuously monitor privileged account activity.
- Strengthen phishing defenses and user awareness.
- Protect financial and cryptocurrency-related systems.
- Use threat intelligence to prioritize defensive monitoring.
- Review persistence mechanisms during incident response.

## Why this matters for CTI

Lazarus Group highlights the importance of understanding attacker motivation alongside technical capability. Intelligence analysts must consider geopolitical context, financial objectives, and operational behavior when evaluating emerging threats.

Studying this actor reinforces a core principle of cyber threat intelligence: effective analysis requires connecting technical evidence with strategic context to understand not only how an attack occurred, but why it happened.
