# Character production contract v0.2 — 2026-09-12

User has explicitly requested seven separate character tasks, full-body designs, varied IRIS COLOURS (preserve existing eye shapes), several variants of correct/incorrect/lesson-complete/idle animations, plus a separate app design-system task. Existing avatars are a promising draft, a visual starting point whose eye shapes are largely accepted. User clarified the issue is that all irises are brown, not that every eye shape must be redesigned. The accepted roster excludes Antoś for now.

## Display names

Latest user clarification: show **Karolina** in UI labels, portraits, previews and dialogue attribution. `wydra-karolina` remains the internal character/file ID; the species word Wydra is not part of the required display name. This overrides earlier task-title/prompt wording.

## Common deliverable

Each character owns assets/mascots/characters/<id>/** and docs/design/mascots/characters/<id>/** in its own isolated worktree. Do not edit another character, app screens, shared dependencies or the original checkout. Sources may be read from this coordinator worktree; copy only needed current avatar into the owned directory. Do not copy private historical chat links/provenance to shared folders or external tools.

Produce revised avatar with varied iris colour and preserved eye shape; front/three-quarter full-body model including coherent anatomy/clothes; editable layered or rigged authoring source; real playable articulated animations; static/reduced-motion equivalents; export manifest and inspectable local preview. Merely translating/scaling a whole PNG does not count as character animation.

## Events and count

- correct: 3 distinct short variants, 600–1200 ms.
- try_again: 3 supportive variants, 700–1300 ms; puzzled/thoughtful/supportive, never humiliation, anger, disgust, tears or blame.
- lesson_complete: 3 celebration variants, 1200–2000 ms, confined to stage.
- idle: 3 gentle variants, 1500–3000 ms played sparingly with long still intervals, never continuous nervous movement. Stop offscreen/background.
- welcome: 1 short greeting, 700–1200 ms.
- encourage: 1 supportive recovery reaction after repeated difficulty, 800–1400 ms.

Four requested families therefore require 12 variants per character; welcome/encourage add 2 useful supplementary variants. Each variant has one equivalent static pose. Reduced motion disables movement and does not delay application transitions. Initial face/full-body direction remains available for user refinement; never pretend final user approval exists.

## App integration boundary

Existing app v0 contract source: /Users/vsemashko/.codex/worktrees/7550/bubrolinguo/packages/content-contracts/CONTRACTS-v0.md and src/index.ts. Reconcile with actual current definitions before shipping. Reaction event currently contains eventId, sessionId, attemptId?, characterRoleId, reaction welcome|correct|try_again|lesson_complete|review_due|idle, intensity small|celebration, localized text and reducedMotion. Add encourage only as an explicit additive proposal; use presentation context/variant mapping to existing try_again or idle until app owner accepts extension. review_due can reuse welcome/encourage art; no mandatory unique animation family.

Recommend platform-neutral editable 2D layer rig + PNG/SVG assets and data-only keyframes first, with a self-contained browser preview. Do not add seven different runtime packages. Share timing units in milliseconds, normalized transforms, explicit pivots, base canvas, layer order, loop policy, duration, variant ID and fallback ID. Manifest IDs use <character-id>.<event>.<01..03>, grouped by the app's reaction names. Keep media ID namespace/version reconciliation pending with app owner rather than independently freezing incompatible schemas. If a different export such as Lottie is materially better, prove one sample and propose that single shared runtime before root dependency changes. Image Gen output is not an editable animation rig. A background checkerboard baked into RGB is a defect, not transparency.

No grading, reward or navigation side effects; animation completion never gates answer controls. Latest event interrupts current animation; deduplicate same eventId. No baked-in text, UI overlays or runtime AI dialogue. Keep all motion within padded stage and provide static fallback for missing/unsupported media.

## Bounded production and evaluation

First bounded batch: source inspection; revised iris-colour avatar and neutral full body; one actual articulated correct animation + static fallback + faithful render/export proof. Validate the production path before expanding to all variants. Continue authorized reversible work without repeated permission requests, but surface a concrete export/cost/quality blocker before bulk work. Preserve all requested variants in the plan if blocked; do not shrink scope to a concept picture.

Check Codex and Ollama account usage before dispatch and after bounded batches. Stop at >=80% on either, pause cloud dispatch when current usage is unavailable. Shared latest coordinator observation before task creation: Codex35%, Ollama5.45% (16.35/300), not a global controller. Recheck live; concurrent tasks consume shared allowances. No purchases, subscriptions, top-ups or reset credits. No private documents/source transfer to Ollama, including summaries. No recursive teams. Use a bounded native independent evaluator for rendered samples and final animations after fresh quota checks.

Verify real playback/transitions and species/eyes/body consistency at 64px portrait and ~160–240px full body, loop interruption, long idle cadence, reduced-motion static equivalence and native/web format feasibility. PASS/FAIL/BLOCKED remain separate; browser preview does not prove iPhone integration. Capture candidate hashes, bytes, durations and evidence. No public deploy, broad merge, main promotion, history deletion or force push.

