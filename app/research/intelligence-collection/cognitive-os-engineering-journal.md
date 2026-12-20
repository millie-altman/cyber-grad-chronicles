---
date: "2026-12-19"
updated: "2026-12-19"
title: "Cognitive OS Engineering Journal"
description: "A local-first planner that captures brain dumps, sorts them with optional AI, and picks a small, doable day, with privacy and cost controls built in."
category: The Intelligence Collection
fileId: LAB-016
type: Engineering Journal
spineTitle: Cognitive OS
archiveOrder: 16
tags: ["Systems", "working prototype"]
related: ["collection-index", "cyber-grad-chronicles-engineering-journal", "path-lens-engineering-journal"]
github: https://github.com/millie-altman/cognitive-os
---
**Status:** Working prototype (v2) | **Repository:** [millie-altman/cognitive-os](https://github.com/millie-altman/cognitive-os)

## 1. Abstract
Cognitive OS is a single-user planner that runs on my own computer. Its promise is short: **dump everything, sort it when you're ready, do one thing.** Thoughts go in with one step, optional AI sorts them into areas and types, I review the suggestions, and the app picks a small "1-2-3" plan for the day. Everything except sorting and one helper button works without AI.

## 2. Problem statement
Most planners ask you to organize a thought before you're allowed to save it. When there are a lot of tabs open in your head, that friction means thoughts never get written down, and a full task list makes it harder, not easier, to start. I wanted capture to take one step, organization to happen later, and the app to open on one task instead of fifty.

## 3. Objectives
- Capture in one step with no required fields, and never lose or overwrite the original text.
- Let AI suggest structure, but keep a human review step before anything becomes "real."
- Open on the single most important task, not a full list.
- Keep personal data local and keep AI costs predictable: no click, no cost.
- Use warm, short language. No streaks, scores, red badges or overdue labels.

## 4. Planning
The project was built in stages, pausing after each one for testing before committing:

| Stage | Scope |
|---|---|
| A | Overview, collapsible sidebar, area tables, finish / archive / restore |
| B | Manual **+ Add** for standalone items with notes, links and deadlines |
| C | Goals → tasks → steps, with reordering, detaching and parent completion rules |
| AI area | Storage for reusable prompts, AI skills, tools and agents |
| v2 | Review and acceptance flow, Today planner, timer, moods, wins, backups and search |

## 5. Architecture
- **Stack:** Next.js App Router, React and Node.js 24 with its built-in SQLite. No other runtime dependencies.
- **Storage:** one local SQLite file. All data access stays server-side in `lib/dumps.js`, and every query is scoped to a single local user assigned by the server.
- **AI providers:** server-only code in `lib/ai.js`. Ollama (local model) or OpenAI, chosen in an ignored `.env.local`. A missing or unknown provider stops sorting rather than switching automatically.
- **Network:** the server binds to `127.0.0.1` only.

Data flow for a brain dump:

`capture → save raw dump (unsorted) → ✨ Sort click → provider returns JSON → suggestions saved (needs_review) → human edits → "Looks good, put it away" (accepted) → area tables and Today`

## 6. Implementation
**Brain Dump and review.** The raw dump is saved before any AI runs. Sorting saves suggested thoughts and marks the dump `needs_review` in a single transaction. I can edit, relabel, delete or add missed thoughts, then accept. **Undo sort** removes only items the sorter created, and keeps anything I added by hand.

**Areas and types.** Every item has exactly one area (Career, CyberGradChronicles, AI, Portfolio, Research, Adulting, Dream Sheet) and one type. Goals hold tasks and tasks hold steps, with the server enforcing a maximum depth of goal > task > step.

**Choose my day for me.** The planner uses plain code, not AI:
1. **The 1:** the nearest deadline within three days, then starred tasks, then the oldest task.
2. **The 2s:** revealed after the 1 counts, favoring one Career and one Business task.
3. **The 3s:** folded by default, the shortest remaining tasks with known estimates.

Low energy shows only the smallest version of the 1. Picks persist across refreshes, with one reroll before finishing the 1 and swaps whenever an alternative exists. **I'm stuck** offers a swap, a five-minute timer, or ✨ **Make it smaller**.

**Wins, moods and backups.** Wins can be copied as plain-text résumé bullets. Optional mood tracking shows weekly, monthly and yearly views. **Back up my data** writes a SQLite snapshot, reopens it, runs `quick_check` and compares record counts before giving it a final dated filename.

## 7. Security & threat model
| Risk | Control |
|---|---|
| Surprise API charges | AI runs only from a direct button click, one call per click, SDK retries set to 0, button disabled while running |
| Runaway paid usage | OpenAI daily attempt limit (default 15, hard cap 20), reserved in SQLite *before* each request, failures included |
| Oversharing with a provider | Only the dump text is sent. Mood selections, mood history and energy are never sent. **Make it smaller** sends only the task title and is Ollama-only |
| Malformed or truncated model output | JSON schema output, bounded output tokens, and validation. Broken replies leave the dump unsorted; invalid labels default and are flagged `check_this` |
| Data loss | Raw dumps are never deleted by AI actions; verified backups before schema changes |
| Secret exposure | Keys live only in ignored `.env.local`, are read server-side, and never reach the browser |
| Network exposure | Loopback binding; no accounts, no sync |

Known gaps: local storage is unencrypted and there's no login, so the computer itself is the security boundary.

## 8. Testing & validation
`npm test` runs 29 automated tests against isolated SQLite databases with mocked provider responses. No live paid APIs are ever called in tests. The suite covers sorting validation, review and acceptance (including rollback and repeat clicks), Undo sort preservation rules, planner logic, and backup and restore. All 29 passed on the current main branch (December 2026).

## 9. Results
A working daily-use prototype. Capture, review, planning, timers, search, moods, wins and backups all work without AI, and AI sorting works with either a local Ollama model or OpenAI under a daily cap.

## 10. Lessons learned
- **"No click, no cost" is a design rule, not a setting.** Putting every paid call behind an explicit button, with the limit reserved before sending, made costs predictable.
- **AI suggestions need a holding area.** The `needs_review` state turned sorting from something I had to trust into something I could check.
- **Small local models need guardrails.** Local Qwen sometimes mislabels areas, so explicit cue words correct a few known cases, and ambiguous labels go to manual review.
- **Tone is a product rule.** No streaks, scores or overdue badges is written into the project rules alongside the security rules, so it can't quietly drift.

## 11. Future development
- Encryption at rest and an automatic backup schedule.
- Two-way calendar sync (today it opens a Google Calendar draft only).
- A possible public version, which would need accounts and server-side authorization.

## 12. References
- Project [README](https://github.com/millie-altman/cognitive-os#readme) and `AGENTS.md`
- `docs/product-notes.md` (earlier design decisions)
