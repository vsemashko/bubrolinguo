# v0.7 — three-performance independent reviewer cycle (IN PROGRESS)

Latest user request: review and rework animations with an independent reviewer cycle; existing14look similar/dull and larger arm motion glitches. Focus exactly3proper/lively performances. User also asks whether3D would help and is possible.

Current scope: correct,try_again,lesson_complete. Keep accepted v0.6 face/avatar artwork. v0.6 technical playback PASS is NOT artistic approval; user has rejected the performances.

Worktree `/Users/vsemashko/.codex/worktrees/0719/bubrolinguo`, detached HEAD `b28a9f701d8960e7d4ee6f08ff8fe4400904870b`. Own asset/docs folders only. No commit/merge/publication/app dependencies changed.

## Review cycle so far

1. Independent existing native evaluator diagnosed v0.6: same hump/ease timings, weak sequential acting/holds, height-weighted contour shifting changes limb lengths and paw shapes; interpolated Bezier handles are not guaranteed stable.
2. New fixed-length two-link arm controls and rigid native vector paws built. Local iteration1 found hand disappearing behind chin, chicken-wing celebration, shoulder layering. Fixed wrist targets and upper sleeves behind torso.
3. Local iteration2 found too-symmetric T-pose celebration. Added asymmetric raised hands, weight shift and a held happy-eye expression. Extended thinking gaze/head hold.
4. Twenty-four native Rive phase captures and dense joint/half-frame numerical checks complete. Detailed30fps native frame/GIF review export also prepared/running in this turn.
5. NEXT independent reviewer pass has NOT been dispatched: Mac became locked; CUA reports automatic unlock unavailable. Required fresh quota reading and actual browser normal/slow/scrub checks await the user manually unlocking. An asynchronous unlock request is pending. Do not mark cycle complete or claim artistic PASS.

## Current deliverables

`assets/mascots/characters/teodor-mostowski/rive-v07/`:
- `scene.rml`, `teodor-v07.riv`:3animation timelines;3normal and3slow-review state machines. Pure vector graphics, no embedded scripts/PNGparts.
- `clips.json`:1200ms success,1300ms thinking/reassurance,2000ms celebration. Held primary pose durations252/325/460ms.
- `joint-proof.json`:65-unit upper arms/forearms, rigid paw geometry, exact joint lengths at authored60fps frames.
- `static/*.svg/png`, `neutral.svg`: static/reduced-motion candidates.
- `review/*.svg`:eight phase samples per clip.
- `preview.html`, `preview.js`: normal playback, native35% slow playback, per-frame slider/steps, held pose, white/dark backgrounds, pixel-change diagnostics. Explicit reset+play fix retained. Scrub uses supported but deprecated linear-animation API in pinned runtime2.42.1 for review only.
- `manifest.json`: explicitly review-candidate, browser/reviewer pass pending.

Preview URL: http://127.0.0.1:8791/rive-v07/preview.html . Server serves character asset directory on8791.

Docs evidence:
- `v07-cycle-plan.md`, `v07-iteration01-verdict.json`, `v07-iteration02-verdict.json`.
- `rive-v07-storyboard.png`: derived SVG phase overview.
- `rive-v07-native/`:24actual native Rive GPU captures.
- `rive-v07-motion-review/`:dense actual native frames and looping review GIFs (GIF terminal hold is review-only; `.riv` timelines remain one-shot).
- `rive-v07-local-validation.json`:local PASS, not artistic acceptance. At integer authored frames joint errors ~1e-13. Half-frame interpolated attachment errors max0.0968/0.2511/0.2115source px across the three clips (under0.1screen px at240px height; joint caps overlap1.5source px). Paws are rigid transforms only. All keyed properties return to neutral modulo full rotations.

## Remaining work on unlock

1. Refresh both live quotas; stop dispatch if unknown or≥80%.
2. Open preview with CUA, check all3normal/slow runs and actual pixel changes; scrub intermediate folds and blink transitions on light/dark backgrounds. Check interruption/static/reduced motion and final neutral pose.
3. Send native evaluator the actual revision/strips/live preview for strict performance review, not a technical check. Reuse `bounded_evaluator` if available; do not spawn unsupported model overrides or new user tasks.
4. Fix concrete findings and request a re-review until resolved; save review verdicts. Ask user to judge artistic direction, do not claim their approval.

##3D assessment

3D is feasible: Blender5.0.1 is installed. A3Dmodel/skin/face shape-key rig would help turns, occlusion and volume, but still needs good timing/acting and would require recreating the character. It does not automatically fix repetition. The independent reviewer recommends proving these3in2D first; consider3D when complex turns/props are needed. Pre-rendered3D can be delivered as frames/static assets without forcing a realtime3Dengine into Expo. No3Dmodel has been created in this cycle and no app-wide3Dconversion is implied.

Primary references consulted: https://docs.blender.org/manual/en/3.6/animation/shape_keys/index.html ; https://www.rive.app/blog/intro-to-meshes .

## Rebuild

Use Python3 `build-rive-v07.py`; official `/tmp/teodor-rive-tools/bin/rive` verify/inspect/--once, copy built.riv to served path; `render-rive-v07.py` and bundled Node `render-rive-v07.mjs`; `native-cycle-v07.py` for24GPUframes (optional event arg filters); bundled Python `export-v07-motion-review.py` for30fps native review; `verify-rive-v07.py` for structural/attachment checks.

Budget: live Codex65%/Ollama5.45% before initial independent diagnosis; Codex66% after first rebuild. Subsequent Ollama refresh failed when Mac locked, so no additional cloud reviewer dispatch performed. No purchases/resets/Ollama inference/private chat reads.

## Added delivery requirement — Sites once ready

User explicitly requested: "please also use sites once ready". This authorizes Sites hosting after the three-performance reviewer cycle passes; it supersedes the earlier no-publication instruction only for that scoped delivery. Default to a private owner-only Site, not public access. Do not deploy unreviewed drafts.

Sites building/hosting skills and both environment references were read from the installed sites0.1.66 plugin. Root agent owns the Site lifecycle; the independent reviewer must not create, initialize, edit or deploy it.

When ready, use an isolated static Site checkout inside this character's owned directory (e.g. `assets/mascots/characters/teodor-mostowski/site/`). Bundle only the final preview HTML/JS, accepted Rive file, avatar and static fallbacks, pinned local Rive runtime/notice and necessary public metadata. Rewrite sibling paths into the self-contained static tree. Do not upload historical chats, reviewer notes, budget/account data, unrelated repository files or credentials. Use `dist/index.html` and `.openai/hosting.json` static.directory=dist; a framework/starter is unnecessary.

Register exactly once, retain project_id and source credential in the prescribed safe surfaces, validate the exact source, use a Site-rooted Git repository (not the parent app repo), package with the Sites helper, privately deploy, poll to terminal success, and hand off the hosted URL. No Sites registration/deployment has been attempted yet because the explicit readiness gate is still pending. Source credentials must never be logged or written to files/remotes.

Current remaining blocker is unchanged: manual Mac unlock for real browser motion/slow/scrub checks and fresh quota check before the next independent reviewer pass. No new approval for routine work or private hosting is needed once those checks pass.

## Completion —2026-09-13

The Mac was unlocked; fresh quotas67–68%Codex /5.45%Ollama permitted the reviewer cycle. Independent pass2 returned87/100: success and thinking passed, celebration's elbow-leading transitions failed at022–030 and090–098. Reworked only celebration with outward-low wrist waypoints before lifting, the same outward-low path on return, and staggered arm timing. All61native celebration frames were re-rendered. Independent pass3 returnedPASS92/100 with no required corrections.

The final self-contained Site package passed actual browser normal playback for all3(pixels13/13/21 distinct sampled states),35%slow celebration(56),frame stepping,and matching reduced-motion fallback. Source drawing and source segments remain finite/fixed; no stretched paws. Artistic approval belongs to user; iPhone acceptance still untested.

Private Site is live: https://teodor-three-reactions.vsemashko.chatgpt.site . See `v07-completion.json` for exact project/version/deployment identifiers. Site-rooted nested Git checkout: `assets/mascots/characters/teodor-mostowski/site`, source commit3c0320b1f9b93e074bb4b63344bb9ff3f73a25c3. Parent app Git history and dependencies untouched. No private research/budget/reviewer notes were bundled into the Site. No purchases, resets, public access or full3Dconversion performed.

The earlier IN PROGRESS/locked entries above are historical; the reviewer and private-hosting gates are now complete. Keep the final Site source revision immutable unless making a requested update; updates must validate/push/package/save/deploy a new exact version.
