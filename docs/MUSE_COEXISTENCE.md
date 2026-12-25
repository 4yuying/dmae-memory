# Coexisting With Muse Native Background Memory

Meta Muse periodically maintains native sections inside `MEMORY.md`—commonly **`Facts`**, **`Preferences`**, and **`Commitments`**.
If you also add `dmae-memory` sections (`L0 / L1 / L2 / Open Loops / Wiki Claims`) without clear boundaries, both formats can drift or duplicate the same information.

---

## 1. Recommended Coexistence Layout

Keep Muse's native blocks **intact at the top**, and place `dmae-memory` blocks cleanly beneath a divider:

```markdown
# MEMORY.md

## Facts
<!-- Written by Muse native background maintenance -->
- User lives in Taipei.

## Preferences
- Prefers concise bullet lists.

## Commitments
- Finish portfolio copy by Friday.

---
<!-- Managed by dmae-memory (review periodically with facts-review) -->

## L0 · Core Profile (Stable Identity)
...

## L1 · Working Context (Recent & Rolling)
...

## L2 · Episodic Memories (With Evidence & State)
...

## Open Loops (Unfinished Threads & Follow-Ups)
...

## Wiki Claims (Durable Facts & Revocation Guard)
...
```

> Do **not** delete or rename Muse's native headings unless you intend to stop using native memory layout.

---

## 2. Conflict Precedence Rules

When a native background summary conflicts with a `dmae-memory` entry, apply this order from highest to lowest authority:

1. **Explicit user correction in the current conversation** (always wins).
2. **`[revoked]` claim in Wiki Claims** (blocks resurrection from older logs).
3. **Dated `[current]` entry with a verbatim `Evidence Quote`** (more trustworthy than an undated paraphrase).
4. **Muse native `Facts / Preferences / Commitments`** (useful quick summary; verify date when ambiguous).
5. **Undated or `[uncertain]` inferences** (ask one short clarifying question before treating as fact).

During periodic cleanup (`facts-review`), map clear native entries into `L0` (`Facts`), `L2` (`Preferences`), or `Open Loops` (`Commitments`) rather than duplicating them indefinitely.

---

## 3. Revocation Guard vs. Native Deletion (Privacy Caveat)

| Action | What Happens | Trade-Off |
| --- | --- | --- |
| **Delete line via Muse UI** | Removes the fact cleanly with zero trace. | Good for privacy; however, if old chat logs remain, an assistant reviewing older chats could theoretically infer and re-add it later. |
| **Mark `[revoked]` in Wiki Claims** | Leaves a minimal tombstone preventing old-log replay from re-adding the claim. | Prevents unwanted resurrection; leaves a key visible in `MEMORY.md`. |

**Privacy rule**:
- Never store sensitive raw text (passwords, health details, private identifiers) inside a `[revoked]` tombstone.
- If the user asks to **forget something completely with zero trace**, honor full deletion and do not leave a tombstone—just avoid re-saving it from historical chat snippets.
- If the user only says **"stop remembering my old preference X, I switched to Y,"** mark `X` as `[historical]` (or use a non-sensitive `[revoked]` key) and save `Y` as `[current]`.
