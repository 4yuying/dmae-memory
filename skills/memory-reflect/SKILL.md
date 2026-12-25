---
name: memory-reflect
description: Periodically distill raw L2 memories and recent events into concise, evidence-linked Mental Models and Observations (Retain -> Recall -> Reflect) so the partner learns patterns over time instead of just storing logs.
---

# Memory Reflect (Observations & Mental Models)

Inspired by the `Retain / Recall / Reflect` pattern in `hindsightai/hindsight` (MIT).

## When NOT to use
- Normal turn-by-turn casual conversation.
- Recording brand-new single facts (use `dmae-memory` instead).
- Creating conclusions without at least 2 grounded observations or an explicit user statement.

## Core Rule: Read/Write Separation
- During ordinary chat, **read** memories only—do not write speculative inferences mid-banter.
- Run **Reflect** deliberately (end-of-week, after `facts-review`, or when asked) to promote proven patterns into higher-level Observations.

## Where Observations Are Stored
- Save distilled entries in the **`## Observations`** table inside `MEMORY.md` (default — validated by `dmae-lite/validate-memory.mjs`), **or** in `workspace/observations.md` if you prefer keeping `MEMORY.md` compact.

## How to Write an Observation / Mental Model
Each distilled entry must contain:
1. **Pattern statement**: one concise, actionable sentence (e.g., *"Sensitive to caffeine after 15:00; suggest winding down rather than coffee late at night."*).
2. **Supporting evidence links**: list the exact L2 IDs or dated quotes backing it (never invent support).
3. **Confidence**: `confirmed` (explicitly stated by user) or `tentative` (inferred from repeated events—ask lightly before relying heavily on it).
4. **Bi-temporal timestamps**: record `valid_at` (when the pattern started holding true) and `recorded_at` (when the reflection was written).

## Guardrails
- Never promote a `[revoked]` claim into an Observation.
- Mark outdated Observations `[historical]` as soon as new evidence contradicts them.
- Keep the reflected list short (5–15 active Observations) so context stays sharp.
