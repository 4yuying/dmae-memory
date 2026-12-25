---
name: sleep-consolidation
description: Consolidate daily logs into durable memory using a safe T0 -> T1 -> T2 sleep-time promotion gate (capture while awake, distill provisional drafts offline, promote to permanent MEMORY.md only after user approval).
---

# Sleep-Time Consolidation (`T0 -> T1 -> T2`)

Inspired by sleep-time memory consolidation patterns in `mvplab-ai/agentdream` (MIT) and `aydinnyunus/sleep` (MIT).

## When NOT to use
- Active turn-by-turn chatting (stay read-only during casual banter).
- Urgent troubleshooting or short Q&A sessions.
- Silently overwriting `MEMORY.md` without showing the user what will change.

## Three Authority Tiers

| Tier | When It Runs | What Happens | Where It Writes |
| --- | --- | --- | --- |
| **`T0` · Awake Capture** | During chat | Record only grounded raw observations/quotes when worth keeping; do not merge or reinterpret. | Temporary daily notes / `partner-diary/` |
| **`T1` · Sleep-Time Draft** | End-of-day / weekly idle pass | Merge duplicates, flag stale entries using transcript evidence, and draft candidate `Observations` (`memory-reflect`). | **Provisional draft only** (e.g., `workspace/memory-draft.md`) |
| **`T2` · Human Promotion** | When user reviews & approves | Show a concise diff of proposed additions, edits, and expirations. Only approved items move into permanent `MEMORY.md`. | `MEMORY.md` |

## Relationship With Muse Native Background Memory
- **`T0` and `T1` are a user-controlled draft layer**: Muse's native background memory maintenance continues running normally without interruption.
- **Conflict precedence**: when a native background update conflicts with `sleep-consolidation`, **user-approved `T2` entries inside `MEMORY.md` take priority** (alongside explicit current-turn corrections and `[revoked]` guards).
- **Fixed `T1` draft path**: `workspace/memory-draft.md`.
- **How to trigger `T1` (example)**:
  - *Manual*: *"Run a `sleep-consolidation` pass over today's notes and write proposed changes to `workspace/memory-draft.md`. Do not edit `MEMORY.md` yet."*
  - *Evening proactivity slot*: *"At 23:00 (only outside quiet hours), prepare a short `T1` draft in `workspace/memory-draft.md` for me to review tomorrow."*

## Safety Rules
1. Never promote speculative banter or `[revoked]` claims from `T1` to `T2`.
2. Every proposed `T1 -> T2` edit must cite its `T0` evidence quote and `valid_at` / `recorded_at` dates.
3. If an edit conflicts with an existing `[current]` claim, mark it `conflict-review` instead of overwriting silently.
4. Keep the `T1` draft brief (max 5–10 proposed changes per cycle) so review takes under 30 seconds.
