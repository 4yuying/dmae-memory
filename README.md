# dmae-memory

> A dynamic long-term memory engine for AI partners — with decay, wake-up recall, conflict resolution, and Meta Muse skills.
>
> 專為 AI 夥伴打造的動態長期記憶框架：支援 L0/L1/L2 分層記憶、Wiki 事實狀態、遺忘曲線與久別重逢加權，並內建 Meta Muse 可直接安裝的 `SKILL.md` 與模板。

Extracted and generalized from the memory architectures of **Cyrene-Agent** (DMAE v5.1, L0/L1/L2, Wiki Claims) and **Project AIRI** (profile facts review & context compaction).

---

## Why dmae-memory?

Most AI companions dump everything into one flat `MEMORY.md`. Over time:
- Old or revoked facts resurface and contradict new ones.
- Important long-term details get buried under noisy chat trivia.
- The AI forgets the *exact quote* behind a preference and starts hallucinating.

`dmae-memory` fixes this with **four simple mechanisms**:
1. **L0 / L1 / L2 Hierarchy**: Stable profile (`L0`), current goals & state (`L1`), and episodic memories with `sourceQuote` evidence (`L2`).
2. **Wiki Claims & Revocation Guard**: Long-term facts carry `current | historical | uncertain | revoked` status so manually deleted/corrected facts are never overwritten by old logs.
3. **Facts Review & Cleanup**: Periodically merges fragmented facts, removes greetings/noise, and deduplicates entries.
4. **DMAE v5.1 Lifecycle (Optional CLI)**: Pure-math activation scoring (`Active` / `Dormant` / `Archived`) with forgetting resistance (`intrinsicValue`), wake-up bonus on long silence, saturation damping, and repeat-hit dampening.

---

## Quick Start for Meta Muse (Zero Code)

### Method A: One-Sentence Auto-Install (Recommended)
Ask your Muse to `git clone` (or `pull`) first so it avoids stale GitHub page cache:
```text
Please clone https://github.com/4yuying/dmae-memory (or pull if already cloned), read templates/MEMORY.template.md and skills/dmae-memory/SKILL.md, and install this memory system for us.
```

### Method B: Paste directly into chat
1. Open [`templates/MEMORY.template.md`](./templates/MEMORY.template.md) and paste its structure into your Muse **Identity → Memory (`MEMORY.md`)**.
2. Open [`skills/dmae-memory/SKILL.md`](./skills/dmae-memory/SKILL.md), copy the full text, and send it to your Muse:
   > "Please save and follow this skill whenever you update, recall, or clean up our memories."
3. *(Optional)* Do the same with [`skills/facts-review/SKILL.md`](./skills/facts-review/SKILL.md) to periodically audit your memory file.

### Method C: Persistent `custom-skills/` install
Copy the folders inside `skills/` into your Muse workspace:
```bash
cp -r skills/* ~/workspace/custom-skills/
```

---

## Optional: `dmae-lite` (Zero-Dependency Math Engine)

If you run scripts inside your Muse Secure VM or locally, `dmae-lite/dmae.mjs` implements the DMAE v5.1 formula with zero external dependencies (Node.js >= 18):

```bash
node dmae-lite/dmae.mjs --demo
```

### Formula Overview (DMAE v5.1)
- **User Hit Reward** (`Ru*`): `Bu × (1 + γ · ln(1 + U_old)) × (1 - A_old / A_max)^p / (1 + ρ · n_w)`
- **Model Hit Reward** (`Rm`, Active only): `Bm × exp(-λ · U_old)`
- **Decay** (`D`): `(α · U_new² + β · M_new²) / √I`
- **States**: `Active` (`activation >= promptThreshold`), `Dormant` (`0 < activation < promptThreshold`), `Archived` (`activation <= 0`)

---

## Structure

```text
dmae-memory/
├── README.md
├── LICENSE
├── docs/
│   └── SOURCE_OF_TRUTH.md          # Append-only JSONL archive & safe IANA time context
├── templates/
│   └── MEMORY.template.md          # Drop-in L0/L1/L2 + Open Loops + Wiki Claims
├── skills/
│   ├── dmae-memory/SKILL.md        # Core memory management skill for Muse
│   ├── open-loops/SKILL.md         # Social context & unresolved thread tracking
│   ├── facts-review/SKILL.md       # Memory audit, merge & dedup skill
│   ├── migrate-memory/SKILL.md     # Bilingual export prompt (ChatGPT/Claude/etc.)
│   └── context-compaction/SKILL.md # Time-anchored long-thread compaction skill
└── dmae-lite/
    ├── dmae.mjs                    # Zero-dependency DMAE v5.1 engine & demo
    ├── sim.mjs                     # Multi-scenario retention / wake-up / anti-spam simulator
    └── conflict-score.mjs          # Weighted memory conflict priority scorer
```

## Privacy Note
Never commit your personal `MEMORY.md`, chat exports, or API credentials to a public repository.

## Disclaimer
This is an unofficial project. It is not affiliated with, endorsed by, or supported by Meta. Muse is a product of Meta.

## License
MIT
