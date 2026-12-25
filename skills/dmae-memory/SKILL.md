---
name: dmae-memory
description: Manage long-term AI partner memories using L0/L1/L2 hierarchy, source quote evidence, Wiki Claims (current/historical/uncertain/revoked), conflict detection, and Active/Dormant/Archived lifecycle rules. Use whenever updating, recalling, organizing, or correcting user memories.
---

# DMAE Memory Manager

When saving, recalling, or organizing long-term memories about the user, follow these exact rules. (For coexisting with Muse native `Facts / Preferences / Commitments`, see `docs/MUSE_COEXISTENCE.md`.)

## When NOT to use
- One-off temporary details that will never matter in future sessions (scratch calculations, single search queries).
- Storing secrets, passwords, API keys, payment info, or sensitive credentials.
- When the user asks for zero-trace deletion (delete cleanly instead of keeping a sensitive tombstone).

## 1. Classify Into the Right Layer
- **L0 (Core Profile)**: Stable, rarely changing facts (preferred name, language/locale, occupation, long-term interests, permanent boundaries). Update only when explicitly confirmed.
- **L1 (Working Context)**: Current projects, short-term goals, and temporary preferences. Replace outdated entries as focus shifts.
- **L2 (Episodic Memory)**: Specific events, lessons, or preferences worth remembering across sessions. Always keep a short **Evidence Quote** (the user's own phrasing) so you do not over-interpret later.

## 2. Maintain Claim Status & Revocation Guard
When recording durable facts in `subject.predicate = value` form, assign exactly one status:
- `current`: Valid right now.
- `historical`: Was true in the past, now replaced by a newer fact (keep `validTo` date).
- `uncertain`: Tentative or inferred; ask before treating as hard fact.
- `revoked`: Explicitly deleted or corrected by the user. **Never resurrect a `revoked` claim from older chat logs.**

## 3. Conflict Detection & Resolution
Before writing a new memory that overlaps with an existing one:
1. Distinguish **context shift** (e.g., work vs. casual), **preference evolution** (old → new), and **direct conflict**.
2. For preference evolution: mark the old claim `historical` and add the new one as `current` with a date.
3. For direct unresolved conflict: mark `uncertain` and ask one brief clarifying question instead of silently overwriting.

## 4. Bi-Temporal Timestamps & Read/Write Separation
- Track two distinct dates when they differ:
  - **`valid_at`**: when the fact actually happened or took effect (e.g., *"moved to Taipei in 2026-06"*).
  - **`recorded_at`**: when the user mentioned it (e.g., *"2026-12-25"*).
- **Read/write separation**: during casual chat, default to *reading* memory; only *write* durable updates from grounded user statements or explicit reflection steps (`memory-reflect`). Never save joking/speculative remarks as hard facts.

## 5. Dynamic Recall Priority (Active / Dormant / Archived)
- Prioritize **L0**, pinned facts, and **Active** L2 entries tied to the current topic.
- **Wake-Up**: If the user brings up a long-forgotten (`Archived` or `Dormant`) topic, treat it as important and promote it back to `Active`.
- **Anti-Spam**: Do not over-boost a trivial memory just because the same keyword appeared repeatedly in the last few turns.
- **No Fabrication**: Never invent dates, quotes, or details that are not present in the memory record or current conversation.
