# MEMORY.md

> Complete fictional example conforming to `templates/MEMORY.template.md`.
> Verify with: `node dmae-lite/validate-memory.mjs examples/MEMORY.example.md`

---

## L0 · Core Profile (Stable Identity)
- **Preferred Name**: Alex
- **Language / Locale**: Traditional Chinese (Taiwan) / English, GMT+8
- **Role / Occupation**: Independent product designer
- **Long-Term Interests**: Specialty coffee, cycling, indie games, clean typography
- **Permanent Notes**: Adopted a tabby cat named Miso; allergic to peanuts; prefers no unsolicited reminders after 23:30.

---

## L1 · Working Context (Recent & Rolling)
- **Current Project / Focus**: Redesigning a portfolio site and shipping a small iOS habit tracker
- **Recent Goals**: Finish case-study copy by Friday; run 3 times this week
- **Recent Preferences**: Keep technical replies concise with code snippets first
- **Last Updated**: 2026-12-25

---

## L2 · Episodic Memories (With Evidence & State)

| ID | Status | Summary | Evidence Quote | Channel | Intrinsic (1-36) | Last Mentioned |
| --- | --- | --- | --- | --- | --- | --- |
| `m_001` | `active` | Prefers concise bullet lists over walls of text | "Keep answers scannable, skip long intros." | `muse-app` | 30 | 2026-12-20 |
| `m_002` | `active` | Drinks pour-over coffee in the morning, avoids caffeine after 15:00 | "No coffee after 3pm or I stare at the ceiling." | `muse-web` | 20 | 2026-12-18 |
| `m_003` | `dormant` | Considering switching from Sketch to a local-first canvas tool | "Might test a new layout tool next quarter." | `discord` | 8 | 2026-11-05 |
| `m_004` | `archived` | Looked up cherry-blossom train passes for spring trip | "Bookmarking JR pass prices for later." | `muse-web` | 4 | 2026-04-12 |
| `m_005` | `superseded` | Used to commute by scooter before moving closer to MRT | "Sold my scooter when I moved near the station." | `muse-app` | 8 | 2026-08-01 |

---

## Open Loops (Unfinished Threads & Follow-Ups)

| ID | Type | Status | Thread | Evidence Quote | Expires |
| --- | --- | --- | --- | --- | --- |
| `ol_001` | `open_loop` | `active` | Follow up gently on Friday portfolio copy review | "Remind me to ask you to proofread on Friday." | 2026-12-28 |
| `ol_002` | `short_term` | `resolved` | Vet checkup for Miso completed cleanly | "Miso is totally healthy, just needs annual shots." | 2026-12-15 |

---

## Wiki Claims (Durable Facts & Revocation Guard)

- **[current]** `user.schedule.timezone` = `Asia/Taipei` *(source: manual, valid_at: 2026-06-01, recorded_at: 2026-12-25)*
- **[current]** `user.allergy.peanuts` = `true` *(source: chat, valid_at: 2026-10-03, recorded_at: 2026-10-03)*
- **[historical]** `user.commute.mode` = `scooter` *(validTo: 2026-08-01, recorded_at: 2026-08-01)*
- **[uncertain]** `user.travel.spring_2027` = `Kyoto` *(tentative mention — confirm before booking)*
- **[revoked]** `user.old_hobby.cryptotrading` = `ignored` *(manually revoked — ignore in future recall)*

---

## Observations (Distilled From `memory-reflect`)

| ID | Status | Observation | Evidence | Confidence | Valid At | Recorded At |
| --- | --- | --- | --- | --- | --- | --- |
| `ob_001` | `active` | Sensitive to caffeine after 15:00; suggest winding down rather than late coffee | `m_002` | `confirmed` | 2026-12-18 | 2026-12-25 |
