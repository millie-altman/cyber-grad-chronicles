---
date: "2026-12-15"
updated: "2026-12-15"
title: "IP Enrichment Tool Field Notes"
description: "Looking up IP reputation in AbuseIPDB during alert triage."
category: The Intelligence Collection
fileId: LAB-010
type: Technical Field Notes
spineTitle: IP Enrichment Tool
archiveOrder: 10
tags: ["Toolkit", "needs a fix to run"]
related: ["collection-index", "python-security-tools"]
github: https://github.com/millie-altman/python-security-tools/tree/main/ip-enrichment-tool
---
## 1. Overview
A Python script that asks AbuseIPDB about one IP address and prints its score, country and ISP. Developed during CTI lab work.

## 2. Problem addressed
Manual reputation lookups are slow and recorded inconsistently.

## 3. Technical concepts
Enrichment adds context to an indicator. AbuseIPDB's confidence score reflects community abuse reports. The API key is read from an environment variable, never stored in code.

## 4. Implementation
One `GET` to `/api/v2/check` using `requests`, with basic error handling. Defaults to `8.8.8.8` when no address is given.

## 5. Installation & usage
```bash
git clone https://github.com/millie-altman/python-security-tools.git
cd python-security-tools/ip-enrichment-tool
pip install requests
export ABUSEIPDB_API_KEY="your_key"
python3 ip-enrich.py <IP_ADDRESS>
```
**Fix needed first:** see section 7.

## 6. Example output
From the repository README (not reproduced here):
```
[+] Results for 1.0.164.165:
    - Score: 100/100
    - Country: TH
    - ISP: TOT Public Company Limited
```

## 7. Testing & limitations
Run December 14, 2026.
- **The committed file does not run.** It stops with `NameError: name 'cat' is not defined`, because shell heredoc lines were saved into it. Delete the first line (`cat << 'EOF' > ip_enrich.py`) and the last (`EOF`). With those removed it compiles and attempts the request.
- A live lookup was not tested (no key or network).
- No request timeout, input validation or missing-key message.
- A score is not a verdict. Check context before blocking.

## 8. Lessons learned
Run the exact file you committed, ideally from a fresh clone.

## 9. GitHub repository
<https://github.com/millie-altman/python-security-tools/tree/main/ip-enrichment-tool>

Reference: [AbuseIPDB API](https://docs.abuseipdb.com)
