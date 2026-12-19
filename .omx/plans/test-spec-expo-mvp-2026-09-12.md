# Expo MVP verification contract

Status: accepted planning contract accompanying `prd-expo-mvp-2026-09-12.md`, confirmed in Q44. Cases below are not claimed to pass. Email/password/recovery and Google are required; Apple sign-in is explicitly deferred.

## Gate E0 — delegation and usage

- Refresh all available active Codex/Ollama usage windows before dispatch; stop at 80% used on either. Missing/stale/invalid usage evidence blocks cloud dispatch. No automatic credit purchases, upgrades, or resets.
- Each delegated job has a task/role, input/output contract, selected model/effort, request/output/time bounds, and saved evidence. The evaluator uses a fresh context and does not edit product code while grading.
- Existing proof: `scripts/ollama-delegation-smoke.py` plus `.omx/experiments/ollama-delegation/glm-deepseek-run-1.json` demonstrate bounded tool use and good/bad queue discrimination. Add coding, language, and visual qualification before assigning those roles actual batches.
- Calibrate evaluators with both known-correct and deliberately broken cases. Require exact local assertions where an oracle exists; agreement between two models alone does not prove correctness.

## Gate E1 — reproducible platform feasibility

| ID | Required behavior |
|---|---|
| ENV-1 | A clean checkout and documented prerequisites produce the local app/backend with pinned tools, unchanged lockfile, migrations, fixture hash, and media hashes. |
| ENV-2 | Re-running setup does not erase progress, duplicate content, or fail on already applied migrations. |
| ENV-3 | Two isolated local environments produce equivalent schema and fixture/media checksums. |
| ENV-4 | Readiness fails if database, schema, or mandatory media is unavailable; the UI shows a recoverable error. |
| ENV-5 | Reset refuses non-disposable targets; an unrecognized legacy database is preserved and rejected with migration guidance. |
| PLATFORM-1 | The selected Expo release launches on web, iPhone Simulator, and the actual physical iPhone; exact versions/device and installation procedure are recorded. |
| AUTH-1 | Email/password signup, login, recovery and Google sign-in complete with real integrations; callbacks return to the correct app/origin. Apple sign-in is explicitly deferred. Local mail capture separately proves deterministic email flows. |
| AUTH-2 | Expired sessions require authentication without discarding unsynced learner work. Sign-out/account switching never exposes another account's local data. |
| AUTH-3 | A second user cannot read/write the first user's progress through direct backend requests. Verify server access policies and privileged functions, not UI hiding alone. |
| AUTH-4 | Linking supported login identities to one account requires a verified safe flow; provider email similarity/private relay alone must not grant access to another account. |
| AUTH-5 | Complete offline as A, switch to B, reconnect: A's queued events are neither exposed nor uploaded as B. Reauthenticate as A and recover/sync them once. Credential revocation blocks upload but preserves recoverable local work for A. Test separate browser tabs and native account switching. |
| OFFLINE-1 | Starting a session downloads its required data/audio/images and app resources; incomplete download is visibly not offline-ready. |
| OFFLINE-2 | Disconnect, answer questions, terminate/reopen the app/browser, and resume the same active session without losing answers. |
| OFFLINE-3 | Complete offline, reconnect, and retry upload (including duplicate/concurrent requests): one logical completion and consistent progress; no lost work/double-credit. |
| OFFLINE-4 | Browser quota/eviction, download failure, corrupted/missing asset, and interrupted synchronization have explicit recoverable behavior. Persist local completion until acknowledged. |
| OFFLINE-5 | A session pins its content version. Publishing changed answers while it is active does not alter grading mid-session. |
| MEDIA-1 | Audio plays on explicit user action in Safari/native iPhone; missing audio has a visible recovery state and never silently passes a listening exercise. |

Passing the small-fixture platform gate permits broader implementation; it is not acceptance of the 500-word MVP.

## Gate E2 — learning behavior

| ID | Required behavior |
|---|---|
| COURSE-1 | Main screen presents an ordered course path. Completed lessons can be practiced again; skipping ahead requires an assessment against implemented material. |
| COURSE-2 | One topic contains 8–10 actual lessons, designed for 2–5 minutes each. Every exercise type used has an executable interaction and graded answer contract. |
| COURSE-3 | Incorrect answers receive correction, optional explanation and a later retry; no lives/hearts gate prevents learning. |
| COURSE-4 | Otherwise correct input missing Polish marks is accepted with spelling feedback. Test explicit Polish examples, accepted variants, normalization, punctuation/case, and truly wrong answers with a reviewed answer oracle. |
| COURSE-5 | Known answer sequences yield expected results; forged client scores/XP, unknown answer IDs, duplicate completions and contradictory payloads cannot corrupt progress. |
| COURSE-6 | Outline-only topics through B2 are clearly distinguished from playable content; passing a diagnostic does not lead to a fake lesson. |
| COURSE-7 | Accepted skip-assessment oracle: 7/10 retains the current boundary, 8/10 unlocks exactly the assessed implemented segment; neither unlocks outline-only material. Retrying a failed assessment does not erase earned progress or create a lives gate. Freeze the reviewed questions before implementation. |
| WORD-1 | Add two overlapping packs: shared words appear once in review scheduling and retain one history. Removing one pack does not erase shared history. |
| WORD-2 | Due reviews precede new words. The configured daily new-word allowance is respected across web/iPhone synchronization and day boundaries. Extra pack practice is explicit. |
| WORD-3 | Flashcards, typing, shuffled letters and four-option exercises work. Translation-only recall offers typing and reveal/self-rating on the same card without answer leakage from illustrations or hints. |
| WORD-4 | Fixed review examples prove longer intervals after recall and earlier reviews after failure. Record exercise type, hints/reveal and self-rating separately; repeated requests do not apply scheduling twice. |
| WORD-5 | Dictionary forms are the standalone recall target; key forms remain accessible and course sentences can test inflections. |
| WORD-6 | Polish/Russian/English search, pack filters and selected-word details return the expected catalogue entries, including diacritics and multiple meanings. |
| SYNC-1 | A lesson/word session completed on one device appears correctly on the other after synchronization. |
| SYNC-2 | Delayed offline events from two devices preserve legitimate attempts, reject duplicate event IDs, and produce a documented deterministic review state. Fixed-clock tests cover event ordering and local-day semantics. |
| LANGUAGE-1 | Both Russian and English interface/explanation paths are complete; changing source language preserves Polish progress. |

## Gate E3 — full content and experience

- CONTENT-1: exactly the agreed minimum of 500 distinct frequently used learning entries is accepted, each with both source-language meanings, part of speech, key forms, Polish example/translations, valid illustration and word audio. Multiple pack memberships do not inflate the count. Record frequency source, sense/lemma policy, provenance, and validation results.
- CONTENT-2: every enabled lesson has valid question types, complete media, expected/accepted answers and authored feedback. Reject empty/unsupported exercises during import, not only at runtime.
- CONTENT-3: automatic checks and an independent language evaluator inspect all published entries. Human review resolves flags and checks a recorded sample before invitations. Disagreements remain open until adjudicated.
- CONTENT-4: inspect rendered illustrations for word/sense relevance, clear meaning, consistent style, and unsuitable artifacts; verify pronunciation audio rather than merely the existence of a file. Do not require an image-generation model to evaluate its own output.
- UX-1: independently execute signup → course → mistake/retry → completion → packs → recall → offline restart → sync on web and iPhone. Capture screenshots/interaction evidence. Grade navigation, legibility, feedback, keyboard/touch operation, and recovery.
- UX-2: authored mascot dialogue/stories and animated positive/negative reactions work; animations do not obscure controls, shame users, or block progress. Reduced motion has an equivalent state.
- UX-3: layouts work at the selected phone/tablet/desktop sizes. Check keyboard navigation, accessible labels, contrast, text resizing, and focus when explanations/errors appear. Pin actual browser/device support targets before declaring the gate passed.
- COST-1: measured optimized assets, database size and pilot usage fit the selected free-service quotas. Email signup/recovery works for actual invitees without granting them infrastructure access. No unapproved paid service is introduced.
- COST-2: before 500-entry production, verify an approved image/audio sample can be produced/exported with valid rights, acceptable quality and known usage limits using existing/free tools. Before invitations, verify actual free/existing SMTP and hosting. If either fails, stop that phase and obtain a revised scope/cost decision; do not call zero extra cost achieved.

## Promotion and evidence

For every run: candidate commit/tree hash, tool/runtime versions, platform/device, schema and fixture/media versions, provider/mock mode, UTC start/end, command/status, screenshots or traces as needed, and per-contract PASS/FAIL/BLOCKED. Redact credentials and personal data.

Run lint, type checks, meaningful domain tests, database/integration tests, builds, and critical browser/device E2E checks. Dependency/security checks and access-policy tests apply to the implemented stack. Preserve warnings as explicit findings; never disable checks to create a green report.

Evaluate phases separately: E0 before delegation batches, E1 before expanding the app, E2 before content scale-up, E3 before calling the MVP complete or inviting users. Re-run earlier accepted contracts as regression gates. No mandatory untested or failed case may be reclassified as PASS. Promotion to main requires the same candidate revision to have completed the final evaluation and user review.

## Engineering decisions to specify in the execution plan

Assessment pass thresholds, exact scheduling algorithm/parameters, new-word daily default, content identity/meaning policy, day timezone, event ordering, repetition rewards (if any), local data retention/account switching, app-cache updates and quota recovery, exact device/browser minimums, and the human review sampling rule. Propose bounded defaults and fixed test examples; these are not invitations to invent new product features.

Owner and gate: the lead planner writes a decision record before application implementation; an independent evaluator checks the fixed oracles before the builder receives the task. Q44 accepted 8/10 skip-assessment pass, 10 new words/day (configurable), persisted device-derived account timezone, and human review of all flags plus a stratified 50-of-500 sample with batch expansion on systematic errors. Freeze the selected scheduler's version/default parameters, grade mapping and example schedules in the same record; do not implement scheduling against an unspecified algorithm.
