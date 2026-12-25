# dmae-memory

**English** | [繁體中文 (台灣)](./README.zh-TW.md) | [日本語](./README.ja.md)

> A dynamic long-term memory engine for AI partners — with decay, wake-up recall, conflict resolution, and Meta Muse skills.

Extracted and generalized from **Cyrene-Agent** (DMAE v5.1, L0/L1/L2, Wiki Claims) and **Project AIRI** (profile facts review & context compaction).

---

## Start Simple: Lite vs. Full

- **New users (Recommended)**: start with [`templates/MEMORY.lite.md`](./templates/MEMORY.lite.md) — keeps evidence quotes and status without IDs or `Intrinsic` scores.
- **Power users / 50+ entries**: upgrade to [`templates/MEMORY.template.md`](./templates/MEMORY.template.md), inspect [`examples/MEMORY.example.md`](./examples/MEMORY.example.md), and validate with `dmae-lite/validate-memory.mjs`.
- **Already using Muse native memory?** Read [`docs/MUSE_COEXISTENCE.md`](./docs/MUSE_COEXISTENCE.md) first so `Facts / Preferences / Commitments` and `L0 / L1 / L2` coexist cleanly.

---

## Safe Installation Workflow (v0.3.1)

No scripts are executed automatically (see [`install-manifest.json`](./install-manifest.json)).

1. **Read-only inspect** (pinned release tag `v0.3.1`):
   ```bash
   git clone --branch v0.3.1 --depth 1 https://github.com/4yuying/dmae-memory.git
   ```
   Review `install-manifest.json`, `docs/MUSE_COEXISTENCE.md`, and the skills you plan to install.
2. **Back up** your current `MEMORY.md` (e.g., `MEMORY.backup.md`).
3. **Preview / diff** the template sections against your existing `MEMORY.md` (leave Muse native sections intact).
4. **Confirm** explicitly before applying.
5. **Apply**: merge the chosen template and copy only the skills you need into `~/workspace/custom-skills/` (recommended start: just `dmae-memory`).

### Uninstall / Rollback
- Restore `MEMORY.backup.md` over `MEMORY.md`.
- Remove any copied folders from `~/workspace/custom-skills/` (`dmae-memory`, `open-loops`, `facts-review`, `migrate-memory`, `context-compaction`).

---

## Optional Manual Tools (`dmae-lite/`, Node.js >= 18)

None of these run automatically during installation. Run them manually when needed:

```bash
node dmae-lite/validate-memory.mjs templates/MEMORY.lite.md     # Auto-detects Lite format
node dmae-lite/validate-memory.mjs examples/MEMORY.example.md   # Validate full MEMORY.md
node dmae-lite/validate-memory.mjs --self-test                  # Run validator self-test
node dmae-lite/dmae.mjs --demo                                  # DMAE v5.1 lifecycle demo
node dmae-lite/sim.mjs                                          # Multi-scenario retention simulator
node dmae-lite/conflict-score.mjs --demo                        # Conflict priority scorer demo
```

---

## Structure

```text
dmae-memory/
├── README.md
├── README.zh-TW.md
├── CHANGELOG.md
├── install-manifest.json
├── LICENSE
├── docs/
│   ├── MUSE_COEXISTENCE.md         # Coexisting with Muse Facts/Preferences/Commitments
│   ├── SCALING_WITH_QMD.md         # Scaling 100+ Markdown notes with local hybrid search
│   └── SOURCE_OF_TRUTH.md          # Append-only JSONL archive & safe IANA time context
├── templates/
│   ├── MEMORY.lite.md              # Simplified starter (evidence quote + status)
│   └── MEMORY.template.md          # Full L0/L1/L2 + Open Loops + Wiki Claims
├── examples/
│   └── MEMORY.example.md           # Populated fictional example passing validation
├── skills/
│   ├── dmae-memory/SKILL.md        # Core memory management skill
│   ├── open-loops/SKILL.md         # Optional unfinished thread tracking
│   ├── facts-review/SKILL.md       # On-demand memory audit, merge & dedup
│   ├── migrate-memory/SKILL.md     # On-demand export prompt from other AIs
│   ├── context-compaction/SKILL.md # On-demand long-thread compaction
│   ├── memory-reflect/SKILL.md     # On-demand Mental Models & Reflect pass
│   └── sleep-consolidation/SKILL.md # T0 -> T1 -> T2 sleep-time promotion gate
└── dmae-lite/
    ├── validate-memory.mjs         # Zero-dependency MEMORY.md validator
    ├── dmae.mjs                    # DMAE v5.1 activation engine & demo
    ├── sim.mjs                     # Multi-scenario retention simulator
    └── conflict-score.mjs          # Weighted memory conflict priority scorer
```

## Privacy Note
Never commit your personal `MEMORY.md`, chat exports, or API credentials to a public repository.

## Disclaimer
This is an unofficial project. It is not affiliated with, endorsed by, or supported by Meta. Muse is a product of Meta.

## License
MIT
