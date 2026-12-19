---
title: The LockBit Ledger
category: Threat Intelligence
fileId: INT-003
originalTitle: LockBit
type: Ransomware Analysis
difficulty: Intermediate
description: A ransomware operation known for its affiliate model, rapid encryption, public leak sites, and widespread enterprise targeting.
image: /images/research/threat-intelligence/lockbit.png
date: "2026-08-15"
updated: "2026-08-15"
quickStart:
  - CTI Focus
  - Ransomware
  - Affiliate Model
  - Enterprise Risk
note: LockBit is useful to study because of its scale. It shows how ransomware can operate like a criminal ecosystem with branding, affiliates, infrastructure, and pressure tactics.
keyTakeaways:
  - Affiliate models increase ransomware scale.
  - Leak sites add pressure beyond encryption.
  - Identity security is a major defensive priority.
  - Backups must be tested before an incident.
  - Ransomware defense should begin before payload execution.
github: https://github.com/millie-altman/malware-analysis/blob/main/reports/lockbit-analysis-report.md
related:
  - blackcat-alphv
  - cl0p
  - wannacry
archiveOrder: 10
---

LockBit is one of the most recognizable ransomware operations because of its scale, affiliate model, public leak site, and broad targeting across industries.

Studying LockBit shows how ransomware can operate less like a single malware family and more like a criminal business ecosystem.

<section class="analyst-snapshot">
<h2>Analyst Snapshot // Intelligence Brief</h2>
<div class="snapshot-grid">
<div>
<span>Threat Type</span>
<p>Ransomware-as-a-Service (RaaS)</p>
</div>
<div>
<span>Primary Motivation</span>
<p>Financial extortion through ransomware deployment, data theft, and double extortion</p>
</div>
<div>
<span>Primary Tactics</span>
<p>
Phishing, exploitation of known vulnerabilities, credential theft,
privilege escalation, rapid lateral movement, and automated ransomware
deployment
</p>
</div>
<div>
<span>Primary Targets</span>
<p>
Government agencies, healthcare organizations, manufacturing,
financial services, critical infrastructure, and large enterprises
</p>
</div>
<div>
<span>Analyst Level</span>
<p>Intermediate</p>
</div>
</div>
</section>

## Background

LockBit became known for fast-moving ransomware operations, public victim shaming, and a ransomware-as-a-service model that allowed affiliates to conduct intrusions using shared infrastructure and tools.

Its operations demonstrated how branding, automation, affiliate recruitment, and extortion pressure can all become part of a ransomware group’s strategy.

## Operational model

LockBit relied on affiliates to carry out attacks while the core operation maintained ransomware tooling, payment infrastructure, and leak site pressure.

This model increased scale. Different affiliates could use different intrusion paths while still contributing to the same broader criminal ecosystem.

## Extortion pressure

Like many modern ransomware operations, LockBit used more than encryption. Public leak sites, countdown timers, and stolen data created additional pressure on victims.

This matters because ransomware response is not only about restoring encrypted systems. Organizations must also prepare for legal, reputational, regulatory, and communication challenges.

## Defensive priorities

- Strengthen identity and access controls.
- Use MFA for remote access and privileged accounts.
- Maintain tested backup and recovery procedures.
- Segment networks to reduce lateral movement.
- Monitor for unusual authentication, privilege escalation, and data staging.

## Why this matters for CTI

LockBit is useful to study because it shows how ransomware groups scale through infrastructure, affiliates, and repeatable extortion workflows.

For defenders, understanding the operational model helps explain why ransomware defense must start before encryption, with controls around identity, exposure, logging, backups, and early detection.
