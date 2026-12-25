# MEMORY.md

> Structured long-term memory template based on `dmae-memory` (L0 / L1 / L2 + Wiki Claims).
> Never store passwords, API keys, payment info, or temporary noise here.

---

## L0 · Core Profile (Stable Identity)
<!-- Facts that rarely change. Update only when the user explicitly confirms a change. -->
- **Preferred Name**: [How the user wants to be called]
- **Language / Locale**: [e.g., Traditional Chinese (Taiwan), GMT+8]
- **Role / Occupation**: [e.g., Software Engineer / Designer / Student]
- **Long-Term Interests**: [Stable hobbies or passions]
- **Permanent Notes**: [Durable facts, e.g., pets, allergies, communication boundaries]

---

## L1 · Working Context (Recent & Rolling)
<!-- Current focus over the last few days/weeks. Overwrite when goals shift. -->
- **Current Project / Focus**: [What the user is actively working on]
- **Recent Goals**: [Short-term goals]
- **Recent Preferences**: [Temporary preferences, e.g., "wants concise replies this week"]
- **Last Updated**: [YYYY-MM-DD]

---

## L2 · Episodic Memories (With Evidence & State)
<!-- Keep meaningful events and preferences with a short source quote. -->
<!-- Status: active | dormant | archived | superseded -->

| ID | Status | Summary | Evidence Quote | Channel | Intrinsic (1-36) | Last Mentioned |
| --- | --- | --- | --- | --- | --- | --- |
| `m_001` | `active` | [Example: Prefers bullet lists over walls of text] | "[Exact short user quote]" | `muse-app` | 20 | [YYYY-MM-DD] |

---

## Open Loops (Unfinished Threads & Follow-Ups)
<!-- Status: active | superseded | resolved -->
<!-- Follow up gently once; mark `resolved` as soon as the user closes the loop. -->

| ID | Type | Status | Thread | Evidence Quote | Expires |
| --- | --- | --- | --- | --- | --- |
| `ol_001` | `open_loop` | `active` | [Example: Check how Friday's presentation went] | "[Exact short quote]" | [YYYY-MM-DD] |

---

## Wiki Claims (Durable Facts & Revocation Guard)
<!-- Status: current | historical | uncertain | revoked -->
<!-- Include bi-temporal dates when event time differs from mention time: valid_at / recorded_at -->
<!-- If a claim is marked `revoked` (manually deleted/corrected by user), NEVER resurrect it from old chats. -->

- **[current]** `user.schedule.timezone` = `GMT+8` *(source: manual, valid_at: YYYY-MM-DD, recorded_at: YYYY-MM-DD)*
- **[historical]** `user.example_past_role` = `[old value]` *(validTo: YYYY-MM-DD, recorded_at: YYYY-MM-DD)*
- **[revoked]** `user.example_removed_fact` = `[do not use]` *(manually revoked — ignore in future recall)*

---

## Observations (Distilled From `memory-reflect`)
<!-- Optional section (or store in `workspace/observations.md`). -->
<!-- Status: active | historical | revoked | Confidence: confirmed | tentative -->

| ID | Status | Observation | Evidence | Confidence | Valid At | Recorded At |
| --- | --- | --- | --- | --- | --- | --- |
| `ob_001` | `active` | [Example: Prefers winding down instead of late caffeine tips] | `m_001` | `tentative` | [YYYY-MM-DD] | [YYYY-MM-DD] |
