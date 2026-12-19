---
date: "2026-12-15"
updated: "2026-12-15"
title: "Email Header Analyzer Field Notes"
description: "A small Python triage tool for authentication failures and sender mismatches in email headers."
category: The Intelligence Collection
fileId: LAB-008
type: Technical Field Notes
spineTitle: Email Header Analyzer
archiveOrder: 8
tags: ["Toolkit", "v1"]
related: ["collection-index", "python-security-tools"]
github: https://github.com/millie-altman/python-security-tools/tree/main/email-header-analyzer
---
## 1. Overview
A Python command-line script that takes pasted email headers and lists warning signs. Version 1, standard library only.

## 2. Problem addressed
Reading raw headers by hand during phishing triage is slow and easy to get wrong.

## 3. Technical concepts
SPF checks whether a server may send for a domain. DKIM verifies a signature. DMARC ties those results to the visible From domain. The Return-Path is the bounce address. `Received` lines trace the route.

## 4. Implementation
Regular expressions read `spf:`, `dkim:` and `dmarc:` values, compare From and Return-Path domains, and list IPv4 addresses outside `10.`, `192.168` and `172.16` prefixes.

## 5. Installation & usage
```bash
git clone https://github.com/millie-altman/python-security-tools.git
cd python-security-tools/email-header-analyzer
python3 header-analysis-script.py
```
Paste the headers, then type `END`.

## 6. Example output
Synthetic input with `spf: fail`, `dmarc: fail` and mismatched domains:
```
⚠️ SPF authentication FAILED
⚠️ DMARC authentication FAILED
⚠️ From domain does NOT match Return-Path domain
🔎 Public IP found in Received chain: 203.0.113.45
```

## 7. Testing & limitations
Run December 14, 2026 with synthetic headers.
- **Missed failures:** `Authentication-Results: ... spf=fail; dkim=fail; dmarc=fail` produced no authentication warnings. This is the common real-world format.
- **False public IP:** `172.20.1.5` is private but was reported as public.
- A domain mismatch is common with legitimate mailing services.
- IPv6 is ignored.

Do not use a quiet result to clear an email.

## 8. Lessons learned
Test against the formats real mail servers produce, not only simplified samples.

## 9. GitHub repository
<https://github.com/millie-altman/python-security-tools/tree/main/email-header-analyzer>

Next fixes: parse headers with Python's `email` module, read `key=value` results, and use `ipaddress` to classify IPs.
