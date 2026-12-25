# Changelog

All notable changes to `dmae-memory` are documented in this file.

## [0.1.0] - 2026-12-25

### Added
- Full `templates/MEMORY.template.md` (L0/L1/L2, Open Loops, Wiki Claims, `Channel` provenance, revocation guard).
- Simplified `templates/MEMORY.lite.md` keeping evidence quotes and status while omitting manual IDs and `Intrinsic` weights.
- `examples/MEMORY.example.md` — realistic fictional populated example conforming to the full schema.
- `dmae-lite/validate-memory.mjs` — zero-dependency schema validator (sections, table columns, status enums, unique IDs, `--self-test`).
- `docs/MUSE_COEXISTENCE.md` — coexistence layout with Muse native `Facts / Preferences / Commitments`, conflict precedence, and `revoked` tombstone vs. native deletion privacy guide.
- `docs/SOURCE_OF_TRUTH.md` — append-only JSONL archive, cross-channel provenance, and safe IANA timezone guidance.
- Skills: `dmae-memory`, `open-loops`, `facts-review`, `migrate-memory`, `context-compaction` (each with `When NOT to use`).
- `dmae-lite/` tools: `dmae.mjs`, `sim.mjs`, `conflict-score.mjs`.
- `install-manifest.json`, safe 5-step install workflow, uninstall/rollback instructions, and `README.zh-TW.md`.
