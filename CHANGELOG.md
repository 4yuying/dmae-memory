# Changelog

All notable changes to `dmae-memory` are documented in this file.

## [0.3.1] - 2026-12-25

### Added
- `## Observations` table with bi-temporal `Valid At` / `Recorded At` columns in `templates/MEMORY.template.md` and `examples/MEMORY.example.md`; `dmae-lite/validate-memory.mjs` validates `Observations` columns, `Confidence` (`confirmed | tentative`), and ISO bi-temporal dates.
- Documented `memory-reflect` storage location (`## Observations` or `workspace/observations.md`).
- Clarified `sleep-consolidation` coexistence with Muse native background memory (`T0/T1` draft layer, approved `T2` wins), fixed `T1` path (`workspace/memory-draft.md`), and trigger examples.
- Added official `tobi/qmd` install link and private-index cloud-sync warning in `docs/SCALING_WITH_QMD.md`.
- Release checksums published as `SHA256SUMS.txt` on the `v0.3.1` GitHub Release.

## [0.3.0] - 2026-12-25

### Added
- `skills/sleep-consolidation/SKILL.md` implementing the `T0 -> T1 -> T2` sleep-time memory promotion gate (awake capture → provisional draft → human-approved promotion; inspired by `mvplab-ai/agentdream` & `aydinnyunus/sleep`, MIT).
- `docs/SCALING_WITH_QMD.md` guiding power users on scaling 100+ Markdown diaries/notes with local hybrid search (`tobi/qmd`, MIT).
- Release checksums published as `SHA256SUMS.txt` on the `v0.3.0` GitHub Release.

## [0.2.0] - 2026-12-25

### Added
- `skills/memory-reflect/SKILL.md` introducing `Retain / Recall / Reflect` Mental Models / Observations with evidence links and read/write separation (inspired by `hindsightai/hindsight`, MIT).
- Bi-temporal timestamp rules (`valid_at` vs. `recorded_at`) and read/write separation guidelines in `dmae-memory/SKILL.md` and `open-loops/SKILL.md`.
- Release checksums published as `SHA256SUMS.txt` on the `v0.2.0` GitHub Release.

## [0.1.1] - 2026-12-25

### Fixed
- `dmae-lite/validate-memory.mjs` now auto-detects `templates/MEMORY.lite.md` (and supports `--lite`), validating evidence quotes and status enums.
- `install-manifest.json` now marks `MEMORY.lite.md` vs. `MEMORY.template.md` as `pick-one` instead of merging both.

### Added
- Non-blocking validator warnings for stale `L1 Last Updated` (> 30 days), `Intrinsic` out of 1–36, expired unresolved `Open Loops`, and `revoked` Wiki Claim keys referenced in other sections.
- GitHub Actions CI (`.github/workflows/ci.yml`) checking validator modes, demos, manifest JSON, and relative Markdown links.
- Japanese README (`README.ja.md`) and unified language-switcher header across EN / zh-TW / JA.
- Release checksums published as `SHA256SUMS.txt` on the `v0.1.1` GitHub Release.

## [0.1.0] - 2026-12-25

### Added
- Full `templates/MEMORY.template.md` (L0/L1/L2, Open Loops, Wiki Claims, `Channel` provenance, revocation guard).
- Simplified `templates/MEMORY.lite.md` keeping evidence quotes and status while omitting manual IDs and `Intrinsic` weights.
- `examples/MEMORY.example.md` — realistic fictional populated example conforming to the full schema.
- `dmae-lite/validate-memory.mjs` — zero-dependency schema validator.
- `docs/MUSE_COEXISTENCE.md` and `docs/SOURCE_OF_TRUTH.md`.
- Skills: `dmae-memory`, `open-loops`, `facts-review`, `migrate-memory`, `context-compaction`.
- `dmae-lite/` tools: `dmae.mjs`, `sim.mjs`, `conflict-score.mjs`.
- `install-manifest.json` and `README.zh-TW.md`.
