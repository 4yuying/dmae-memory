---
name: context-compaction
description: Compact long conversations into concise, time-anchored summaries that preserve key decisions, unresolved questions, and exact facts without overflowing context budget. Use when a chat thread grows long or before starting a new session.
---

# Context Compaction

When summarizing or compacting a long conversation so your AI partner stays sharp across sessions:

## When NOT to use
- Short conversations under ~10 turns where full context already fits easily.
- Long-term permanent profile updates (promote those to `MEMORY.md` via `dmae-memory` instead).
- Replacing verbatim source logs (`turns.jsonl`)—compaction is always a derived summary.

## 1. Anchor With Time
Always start the summary with a concise date/time marker (`[YYYY-MM-DD HH:mm]`) so past discussions are never confused with present state.

## 2. Keep Only High-Signal Items
Structure the compacted note into 4 short sections:
- **Decisions & Confirmed Facts** (exact names, numbers, dates, choices)
- **Active Goals / Next Steps** (what is still open)
- **Emotional / Boundary Cues** (one line if relevant, e.g., preferred pacing or "no reminders this week")
- **Promote to Memory?** (flag any durable L0/L2 facts or Wiki Claims that belong in `MEMORY.md`)

## 3. Drop the Noise
- Remove greetings, filler confirmations, repeated trial-and-error logs, and superseded drafts.
- Never invent details or turn guesses into confirmed facts.
- Keep the final summary compact (target 150–300 words unless exact technical details are required).
