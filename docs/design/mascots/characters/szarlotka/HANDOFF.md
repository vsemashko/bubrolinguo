# Szarlotka v02 — handoff

Worktree: `/Users/vsemashko/.codex/worktrees/0876/bubrolinguo`.
Branch: detached HEAD at `b28a9f701d8960e7d4ee6f08ff8fe4400904870b`; no commit, merge, push or promotion performed.
Version: `v02`, candidate; user art approval and app/native acceptance are separate.
Final candidate status: PASS, independent visual score 92/100, no remaining evaluator FAIL findings.

## Delivered

Only `assets/mascots/characters/szarlotka/**` and `docs/design/mascots/characters/szarlotka/**` were written. Existing `.omx/` was left alone.

- Revised avatar: warm chestnut irises, existing eye shapes/eyelids retained.
- Transparent full body in bright and calm expressions; confident cavalier spaniel, coral cardigan, expressive tail.
- Editable layered SVG cutout rig, seven articulated body parts plus clipped calm-mouth layer; source PNGs, pivots, paths and JSON keyframes.
- 14 playable atlas animations: correct×3, try_again×3, lesson_complete×3, idle×3, welcome×1, encourage×1. Total 440 frames, 22 seconds, 256px cells at 20fps. Per-event duration ranges met.
- 14 exact static equivalents, immediate reduced motion, manifest and proposed Media records, SHA-256 inventory, local preview and one 1.7s MP4 celebration proof.

Entry points: `assets/mascots/characters/szarlotka/v02/preview.html`, `manifest.json`, `checksums.json`, `source/rig.svg`, `source/keyframes.json`, `evidence/verification.json`.

Live local preview: `http://127.0.0.1:8764/preview.html` (loopback only). Restart command is in README.

## Validation

PASS: scoped syntax/static analysis (8 ECMAScript modules), 14/440 export verification, checksums, dimensions, real alpha, padded motion bounds, multiple distinct rendered frames, exact static-pose equivalence, timing, event deduplication, latest-event interruption, reduced motion and stop logic. Calm expression changes only internal muzzle; eyes, body and exterior alpha are bit-identical to bright rig render.

PASS: independent first-pass browser evidence for actual articulation, one-shot completion, interruption, immediate static reduced motion, offscreen stop in 390×600 viewport and readable 64px portrait / 160px body. Browser viewport restored.

Initial visual review scored 84/100 (revise): insufficient celebration amplitude and reaction-family differentiation. Fixed with high raised paws, dancing/saluting variants and calm supportive smile. Initial findings remain in `evidence/independent-evaluation.initial.json`; final evaluator followup is recorded in `evidence/independent-evaluation.json`.

Root lint/test: BLOCKED (`turbo` absent; no node_modules). Root typecheck: BLOCKED (no script). No dependencies installed. Standalone asset verification passed; root checks are not claimed passing.

## Integration blockers and next step

- Actual iPhone integration/device acceptance: BLOCKED, not inferred from browser. App owner must verify asset bundling, device memory/DPR, native clipping/timing, background behavior and accessibility.
- Namespace/role IDs and Media import acceptance await owner reconciliation. Written contract contains `reducedMotionMediaId`, current TypeScript Media interface does not. Proposed records are not a validated import.
- `encourage` is an additive presentation proposal mapped to existing `try_again` + `repeated_difficulty`; no enum change.
- Final user art approval remains open. No publication or shared app integration was performed.

Simplification: one shared authoring rig and data-only keyframes produce all variants; PNG atlases avoid adding an animation runtime. The editable rig is raster-based cutout artwork, not a fully vector-painted character. The mouth donor's checkerboard is rejected as standalone art and excluded by the internal muzzle clip; runtime outputs have clean alpha.

Next step: copy only these two owned directories into the coordinator's chosen integration branch, reconcile Media/role mappings, then test on a real iPhone before promotion.

## Budget

Three built-in Image Generation calls; one native evaluator reused for a short corrected-sample followup; no nested teams, Ollama inference, purchases, top-ups or resets. Shared account snapshots progressed 36→39→41→42→46% Codex; Ollama remained 5.45%. These are account-wide readings, not cost attributed solely to this task.

Final manifest SHA-256: `7a9dc5cf77528a5b9b2e3555b7605b23c948baa2bc1b718088a266569e354dac`.

Checksum inventory SHA-256: `5cb9941e780fe342093257b0bfcea868776ea1da4719d28c5a5709762dcb8d90`. 53 sealed files, 26,887,445 bytes (excluding checksum inventory itself).

Final shared account check (2026-09-12 18:47 UTC): Codex 48%, Ollama 5.45%, below the 80% stop threshold.
