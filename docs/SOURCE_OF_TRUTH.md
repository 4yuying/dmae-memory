# Source-of-Truth & Time Context Principles

Two lightweight architectural rules distilled from `Cyrene-Agent` for anyone building custom memory pipelines inside a Muse Secure VM or local companion runtime.

## 1. Append-Only Verbatim Archive (`turns.jsonl`)
- Treat raw conversation logs as an **append-only JSONL source of truth**: never truncate, never semantically deduplicate the raw log.
- Derived indexes (summaries, `MEMORY.md`, vector embeddings, Wiki Claims) can always be rebuilt—lost original phrasing cannot.
- Store minimal per-turn fields: `{ id, sessionId, channel, role, content, at }`.
- Tag memories with their **`channel`** (e.g., `muse-app`, `muse-web`, `discord`, `line`) so one partner shares unified context across every surface while keeping provenance clear.
- When returning recalled memory to the prompt, pair a **concise summary** with the **original quote / raw snippet** so downstream reasoning stays grounded.

## 2. Validated Time Context
- Validate every user timezone with `Intl.DateTimeFormat("en-US", { timeZone })` before formatting timestamps—never pass untrusted profile strings directly into `Intl`.
- Keep **clean messages** (for decision/action gates) separate from **timestamped messages** (`[YYYY-MM-DD HH:mm, IANA/Zone] ...`, for memory & conversational grounding).
- Strip internal `<think>...</think>` blocks before injecting historical context into prompts.
