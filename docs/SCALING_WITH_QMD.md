# Scaling Beyond 100+ Notes With Local Hybrid Search (`qmd`)

Once your `partner-diary/`, archived `MEMORY.md` logs, or Obsidian study notes grow past **100+ Markdown files**, stuffing everything into context breaks down.

A lightweight, local-first option is **[`tobi/qmd`](https://github.com/tobi/qmd)** *(MIT)* — a standalone CLI search engine for Markdown collections that combines:
1. **BM25** full-text keyword search
2. **Local vector similarity** search
3. **Query expansion + Reciprocal Rank Fusion (RRF)**
4. **On-device LLM reranking** over AST-aware Markdown heading chunks

## When You Actually Need This
- Under ~50 notes: stick with `MEMORY.lite.md` or `MEMORY.template.md` alone—zero extra tools needed.
- **100+ daily diary entries / research notes / transcripts**: index your folder locally with `qmd` and keep only your active `L0 / L1 / L2` summary inside `MEMORY.md`.

## Recommended Layout (Inside a Local Machine or Secure VM)
```text
workspace/
├── MEMORY.md                 # Hot summary (L0/L1/active L2, read every session)
├── partner-diary/            # Indexed by qmd (cold episodic archive)
└── archive/turns.jsonl       # Append-only source of truth (never truncated)
```

> **Privacy reminder**: Keep personal archives and indexes strictly local—never commit them to public repositories.
