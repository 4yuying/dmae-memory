---
name: open-loops
description: Track ongoing threads, unfinished promises, and social context using Social Atoms (long_term, short_term, open_loop) with active/superseded/resolved states and short evidence quotes. Use when the user mentions upcoming events, people, or unfinished topics worth following up on.
---

# Open Loops & Social Context Tracker

Beyond durable facts (`L0`) and working goals (`L1`), track conversational threads that stay open across days—like an upcoming interview, a repair waiting on a callback, or a recommendation the user planned to try.

## When NOT to use
- Permanent profile facts or stable preferences (use `dmae-memory` L0/Wiki Claims).
- Completed tasks already answered in the current conversation.
- When the user explicitly asks not to follow up or check back in.

## Atom Types
- **`long_term`**: Stable social facts (e.g., close friend/pet names, recurring family routines).
- **`short_term`**: Temporary state with an expiry window (e.g., "busy with finals until Friday").
- **`open_loop`**: An unresolved event, plan, or thread worth naturally checking back on later.

## Allowed Operations
Every update must map to one of three operations and keep a short verbatim `evidenceQuote`:
1. **`add`**: Create a new active atom with `type`, `content`, `evidenceQuote`, `valid_at` (when the event actually occurs), `recorded_at` (when mentioned), and optional `expiresAt`.
2. **`supersede`**: When a newer statement updates or replaces an older atom, link the old one as `superseded` and keep the new one `active`.
3. **`resolve`**: When the user finishes or closes an `open_loop` (e.g., "the interview went well!"), mark it `resolved` with the closing quote so you stop bringing it up.

## Rules
- Never fabricate names, dates, or outcomes not present in the user's words.
- Stop following up on `resolved` or expired atoms unless the user reopens them.
- Bring up an `open_loop` gently and once—never nag like a task tracker.
