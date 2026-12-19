---
date: "2026-12-15"
updated: "2026-12-15"
title: "Phishing URL Analyzer Field Notes"
description: "Rule-based URL risk scoring in three versions, with its known false positives."
category: The Intelligence Collection
fileId: LAB-009
type: Technical Field Notes
spineTitle: Phishing URL Analyzer
archiveOrder: 9
tags: ["Toolkit", "v3"]
related: ["collection-index", "python-security-tools"]
github: https://github.com/millie-altman/python-security-tools/tree/main/phishing-url-analyzer
---
## 1. Overview
A rule-based URL scorer in three stages: basic checks (v1), WHOIS domain age (v2) and report-style output (v3).

## 2. Problem addressed
Analysts repeat the same URL checks during phishing triage.

## 3. Technical concepts
Indicators of a risky URL: raw IP address, plain HTTP, lure words, shorteners and a newly registered domain. An indicator is a reason to look closer, not proof.

## 4. Implementation
| Check (v3) | Points |
|---|---|
| IP address as host | 2 |
| HTTP | 1 |
| Lure word (counted once) | 1 |
| Shortener | 1 |
| Domain under 30 days / under 180 days | 2 / 1 |

0 is Low, 1 to 2 Medium, 3 or more High.

## 5. Installation & usage
```bash
git clone https://github.com/millie-altman/python-security-tools.git
cd python-security-tools/phishing-url-analyzer
pip install python-whois
python3 phishing-investigation-tool.py
```

## 6. Example output
For `http://192.0.2.10/verify` (documentation address):
```
• URL uses an IP address instead of a domain
• URL uses HTTP instead of HTTPS
• Suspicious keyword detected: verify
Domain age: Unable to determine
Risk Score: 4
Threat Level: HIGH 🚨
```

## 7. Testing & limitations
Run December 14, 2026. WHOIS was unreachable, so domain-age scoring was not tested.
- **False positive:** `https://www.microsoft.com` was flagged as a URL shortener, because `microsoft.com` contains `t.co`.
- A failed WHOIS lookup adds no points, which can lower a risky URL's score.
- There is no brand impersonation or path analysis beyond the keyword list.

## 8. Lessons learned
Compare hostnames exactly; substring matching creates false alarms.

## 9. GitHub repository
<https://github.com/millie-altman/python-security-tools/tree/main/phishing-url-analyzer>

Next fixes: exact host match for shorteners, use `urlparse().hostname`, report lookup failures, add tests.
