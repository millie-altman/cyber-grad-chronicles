---
date: "2026-12-15"
updated: "2026-12-15"
title: "Purple Team CTI Lab Engineering Journal"
description: "Emulating ATT&CK techniques in an isolated Wazuh and Sysmon lab to find and close detection gaps."
category: The Intelligence Collection
fileId: LAB-006
type: Engineering Journal
spineTitle: Purple Team CTI Lab
archiveOrder: 6
tags: ["Systems", "active"]
related: ["collection-index", "cti-research-lab"]
github: https://github.com/millie-altman/cti-research-lab
---
## 1. Abstract
An isolated purple team lab that emulates documented adversary techniques, checks what a SIEM sees and turns the findings into intelligence. Its clearest result: LSASS memory dumping went unseen until the right telemetry was collected.

## 2. Problem statement
Having a SIEM does not show what it can detect. Coverage has to be tested against real behavior.

## 3. Objectives
Collect endpoint telemetry, emulate selected techniques, write a custom detection, and record gaps with evidence.

## 4. Planning
Three phases: foundation and telemetry, passive detection, then active emulation. A credential-access exercise (June 5, 2026) followed.

## 5. Architecture
| Component | Role |
|---|---|
| VMware Workstation, NAT | Isolated network |
| Wazuh manager, indexer, dashboard | SIEM |
| Windows 10 Pro + Sysmon | Target endpoint |
| Kali Linux | Adversary node |
| Atomic Red Team | Technique emulation |
| AbuseIPDB | IP reputation |

Agents run on both attacker and target, so both sides appear in one view.

## 6. Implementation
- Sysmon events forwarded to Wazuh; file integrity monitoring on a test folder.
- Fixed a subnet mismatch that split the lab across two networks.
- Custom Wazuh rule 100050, child of rule 92029, matching a planted script name in the command line.
- For LSASS: a Sysmon `ProcessAccess` rule targeting `lsass.exe`, enabling Wazuh rule 92900.

## 7. Security & threat model
Emulation runs only on lab machines I control. A memory dump contains credentials, so delete dump files and use throwaway lab accounts. NAT is not full isolation: the guests can still reach outward unless that is restricted.

## 8. Testing & validation
| Technique | ID | Detected | Method |
|---|---|---|---|
| Network service discovery | T1046 | Yes | Rules 92031 / 92032 |
| Scheduled task | T1053.005 | Yes | Sysmon process creation |
| PowerShell | T1059.001 | Yes | Custom rule 100050 |
| File integrity change | T1565 | Yes | Wazuh FIM |
| LSASS memory | T1003.001 | Only after config change | Rule 92900 |

Evidence screenshots are in the repository. These results were not rerun for this write-up.

## 9. Results
The LSASS dump first succeeded with no alert. After adding process-access collection, rule 92900 fired at level 12. The gap was in telemetry, not in the detection rule.

## 10. Lessons learned
- Rules cannot fire on events that are never collected.
- Wazuh's `<match>` did not reach nested Sysmon fields; a parent rule and field match did.
- Trailing whitespace broke a CDB list lookup.

**Analytic limits**
- Rule 100050 matches a filename, so renaming the file evades it.
- The APT29 link rests on a self-planted indicator and shared public techniques. It is an emulation theme, not attribution.
- A local staging path is not adversary infrastructure in the Diamond Model sense.

## 11. Future development
- Check that loading `lsass-watch.xml` with `-c` did not replace earlier settings, such as network connection logging. Merge it into one full Sysmon config.
- Filter expected LSASS access to measure false positives.
- Planned: T1218, T1047, T1071 and a Volt Typhoon living-off-the-land chain.
- Add the LSASS exercise to the main README, which still lists it as planned.

## 12. References
- Lab notes, days 1 to 7, in the repository
- [MITRE ATT&CK](https://attack.mitre.org)
- [Sysmon](https://learn.microsoft.com/sysinternals/downloads/sysmon)
- [Wazuh documentation](https://documentation.wazuh.com)
- [Atomic Red Team](https://github.com/redcanaryco/atomic-red-team)
