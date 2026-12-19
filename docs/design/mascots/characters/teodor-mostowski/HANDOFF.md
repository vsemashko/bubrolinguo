# Current direction: v14 elbow return correction

See [HANDOFF-v14.md](HANDOFF-v14.md). The specific1.20s elbow reversal is fixed with an outward release arc. No Ollama usage checks.

# Current direction: v13 connected shoulders, elbows and boots

See [HANDOFF-v13.md](HANDOFF-v13.md). Preservev12acting and original2Dface. No Ollama usage checks.

# Current direction: v12 expressive2D celebration

See [HANDOFF-v12.md](HANDOFF-v12.md). Stronger acting while preserving the original drawing. Ollama usage checks remain disabled.

# Current direction: v11 original2D with depth in movement

See [HANDOFF-v11.md](HANDOFF-v11.md). User rejected the3D look; do not publish it. User also asked to stop all Ollama usage checks.

# Current direction: v10 actual 3D prototype

See [HANDOFF-v10.md](HANDOFF-v10.md) for the current model, source, review cycle and comparison route. Previous 2D work remains available.

# Current delivery — v0.9 natural-motion iteration

Private Site: https://teodor-three-reactions.vsemashko.chatgpt.site . Articulated knees, planted contact and550ms flight replace whole-model squash/float. Read HANDOFF-v09.md and v09-independent-pass.json. User has explicitly overridden the old Codex usage cap; no purchases/resets remain authorized.

---

# Teodor Mostowski — v0.4 animation candidate

Worktree: `/Users/vsemashko/.codex/worktrees/0719/bubrolinguo`
Git: detached HEAD `b28a9f701d8960e7d4ee6f08ff8fe4400904870b`. No commit/merge/promotion. All writes are within this character's assets and docs folders. Other characters and app code/dependencies unchanged.

## Result

14 articulated clips: 3 correct, 3 try_again, 3 lesson_complete, 3 idle, 1 welcome, 1 encourage. 432 exported RGBA frames at 20fps, 14 equivalent static PNG poses plus neutral full body. Original avatar corrected to grey-blue iris colour; eye anatomy retained.

Editable source: `rig/teodor-editable.svg`, vector masks, explicit pivots/hierarchy/draw order in `rig/rig.json`, individual SVG + RGBA PNG layers in `rig/layers/`, and per-clip normalized keyframes in `animations/*.json`. Parts: head, torso, upper arms, forearms/paws, legs and single paddle tail; body is a hierarchy group. This is a textured cutout rig, not a fully vector-redrawn illustration. The face stays the supplied painted face; these clips use body language, without synthetic mouth/eyelid redraws.

The former transparency blocker is resolved. User explicitly approved local mask/extraction tools in this task. Connected neutral background removal + one-pixel edge trim produces true alpha; original candidate images remain in `source/`. Hidden joint caps fill shoulder/elbow areas for the delivered motion range. Forearms render in front of torso with inherited shoulder transforms.

## Files and use

- `avatar-v03.png`: revised avatar.
- `static/neutral.png`: transparent full body, 512×512 padded canvas.
- `static/<event>-<NN>.png`: 14 static/reduced-motion equivalents, 512×512.
- `animations/<event>-<NN>.atlas.png`: RGBA PNG atlases, each frame 256×256.
- Matching `.atlas.json`: absolute frame timestamps in ms, atlas dimensions via manifest, columns/count, duration, no loop.
- Matching `<event>-<NN>.json`: editable joint tracks in milliseconds, degrees and normalized source-canvas translations.
- `manifest.json`: IDs, durations, dimensions, bytes, SHA-256, fallback links and integration status.
- `preview.html` + `preview.mjs`: local viewer with playback, scrubbing, 160/240/320px stages, white/dark background, static pose, reduced motion, duplicate event test and opt-in idle cadence.

Viewer: http://127.0.0.1:8791/preview.html
Serve this asset folder with `python3 -m http.server 8791 --bind 127.0.0.1`. This ES-module viewer requires HTTP; direct file:// is not the supported playback path.

## Contract boundary

Existing app reaction union remains unchanged. `encourage` is a `try_again` presentation mapping, not a new accepted runtime enum. `review_due` may reuse welcome. Media namespace/version acceptance is pending app owner. No animation package added: delivery uses standard PNG atlas/frame timing. App adapter should crop frame i at (i % columns × frameWidth, floor(i / columns) × frameHeight), select the greatest frame timestamp ≤ elapsed time, and respect the manifest duration.

Latest event interrupts. Same sessionId:eventId is suppressed in a bounded 256-entry recent-event cache. Missing/unsupported animation shows static fallback, then neutral if static is unavailable. Animation has no grading, reward or navigation side effects and cannot delay answer controls. Reduced motion swaps immediately to static; offscreen/background cancels movement. Idle has ≥20 seconds still time and is opt-in in preview.

## Verification and limits

`export-verification.json`: PASS 14 clips /432 frames, true alpha, changing frame hashes, known joint tracks, measured padding ≥22px for every exported frame, dimensions/timings/checksums.
`motion-check.mjs`: PASS interpolation, event deduplication, interruption, reduced motion, visibility, idle cadence, unsupported variant fallback and completion.
`contact-sheet.png`: static pose overview on white/dark backgrounds. Visual iterations and independent evaluator findings are stored alongside this handoff.

Browser playback is verified separately in this task. iPhone/Expo on-device acceptance remains BLOCKED / not run; browser playback does not count as native acceptance. Final user artistic approval is not claimed. No shared app lint/typecheck was run because no app code changed; local JS syntax and focused logic/export checks are the applicable checks.

## Reproduction

Use installed bundled Node from `/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node` (system shim has no selected Node version), and bundled `sharp` already available; no dependency installation.

Run in repository root, sequentially:

1. Node `docs/design/mascots/characters/teodor-mostowski/prepare-rig.mjs`
2. Python3 `docs/design/mascots/characters/teodor-mostowski/build-clips.py`
3. Node `docs/design/mascots/characters/teodor-mostowski/export-rig.mjs`
4. Node `docs/design/mascots/characters/teodor-mostowski/verify-export.mjs`
5. Node `docs/design/mascots/characters/teodor-mostowski/motion-check.mjs`

The old `build-review.py` is the historical v0.3 blocked-review generator and must not overwrite v0.4 delivery. Its guard prevents accidental execution.

Next step: app owner imports atlas/static media and validates playback on physical iPhone/Expo using existing runtime; reconcile canonical media IDs. For substantially larger joint angles, extend hidden source art and re-run visual QA before export.

## Independent evaluation follow-up

Single native evaluator independently confirmed 14 clips,432 frames,RGBA,≥22px padding,durations and all then-current78 manifest hashes; also confirmed real limb articulation. It found idle timing started at dispatch and a sharp raised shoulder seam. Both were fixed locally: lastActivity updates after terminal frame/stop, with added20-second-after-completion/stop tests; shoulder mask and rounded cap corrected. Final local visual verdict92/100. Manifest now also hashes cutout and source reference(80 file entries). See `evaluation-v04.json` for original findings, `final-visual-verdict.json` and `motion-check.mjs` for closure evidence.

Final live budget: Codex47%, Ollama5.45%. Runtime candidate media/keyframe/index bytes: 16,583,471; source/layer SVGs are authoring artifacts and should not be bundled into the app. Preview preloads its gallery for inspection; app adapter should load only active atlas/static media and release decoded atlases when no longer needed.
