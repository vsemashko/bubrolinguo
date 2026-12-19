# v0.5 — one genuine Rive artistic trial

User rejected the visual quality of the 14 v0.4 cutout animations, comparing them to old South Park. User then selected the proposed Rive/simplified-art direction and requested one sample to look at. This is the active artistic experiment; v0.4 is retained for comparison, not treated as an approved result.

Worktree remains `/Users/vsemashko/.codex/worktrees/0719/bubrolinguo`, detached HEAD `b28a9f701d8960e7d4ee6f08ff8fe4400904870b`. Exclusive character-owned asset/docs scope maintained. No app changes, publication, push, merge or purchase.

## Open

http://127.0.0.1:8791/rive-v05/compare.html

Click Compare movements, New only, or Face closer. The prior painted cutout and new native Rive animation render side by side at matched approximate body height. Reduced motion shows neutral; hidden/offscreen playback stops. No continuous autoplay loop.

## What is new

- `assets/mascots/characters/teodor-mostowski/rive-v05/scene.rml`: native editable Rive markup, named vector paths and facial features. No PNG body-part layers and no scripts inside the Rive file.
- `teodor-v05.riv`: genuine native RIVE binary, compiled locally by official Rive CLI1.0.2. It plays with official @rive-app/canvas2.42.1.
- One 1.6s/96-frame one-shot Approval state machine: eyes shift attention, blink, brows anticipate, head nods/settles, cheek/jaw paths change locally, mouth moves slightly, beret follows with a small delay. Pupils retain their shape and are clipped by changing eyelid geometry. Fully closed eyes are hidden to avoid white slivers.
- `compare.html`, `compare.js`: isolated local comparison. Runtime JS/WASM lives in this folder's vendor directory, not the shared application's dependencies.
- `static.png`, `blink.png`, `smile.png`, `settled.png`: real native Rive GPU snapshots at0,24,42,96 frames. These are QA captures on the CLI's dark viewport, not transparent image fallbacks.
- `manifest.json`, `performance.json`: hashes, dimensions/timing/scope and technical status.
- Generator: `docs/design/mascots/characters/teodor-mostowski/build-rive-v05.py`.

## Important artistic qualification

This is a NEW VECTOR INTERPRETATION, not a minor polish of the original image. Hat, spectacles, teeth, grey-blue irises, vest, scarf, broad single tail and personality cues remain recognizable. Proportions, texture and exact eye/muzzle geometry differ. Exact source eye anatomy preservation is not established. Do not call this approved, claim Duolingo-quality, or recreate all14variants before user feedback on this sample.

Independent evaluator confirmed actual Rive/vector/facial-animation technical feasibility, and flagged flattened pupils, closed-eye white stripes, only global head scaling and limited smile. Follow-up fixed pupil clipping/eyelid paths, hidden closed-eye stripes and added local cheek/jaw vertex animation. Artistic acceptance remains for the user; iPhone acceptance remains NOT TESTED.

## Tools and reproducibility

Official Rive CLI1.0.2 is temporarily installed at `/tmp/teodor-rive-tools/bin/rive`. Its archive was verified SHA-256 `1cb3c910d67c814cf03cd9c779bcc8b03ac145a5487d20a13ed27a1f37aa07ba` against official release manifest. Nothing installed in global PATH or app package.json. CLI docs and samples are beside it.

No Rive account/login, AI agent, paid export, token or cloud publish used. Pure-RML local unsigned `.riv` works in the browser; script-signing distinction does not arise because there are no scripts. `.rev` editor backup was not created (that CLI mode requires account access); editable source is RML.

Rebuild:
1. `python3 docs/design/mascots/characters/teodor-mostowski/build-rive-v05.py`
2. `/tmp/teodor-rive-tools/bin/rive assets/mascots/characters/teodor-mostowski/rive-v05 --verify`
3. `/tmp/teodor-rive-tools/bin/rive inspect assets/mascots/characters/teodor-mostowski/rive-v05 --json`
4. `/tmp/teodor-rive-tools/bin/rive assets/mascots/characters/teodor-mostowski/rive-v05 --once`
5. Copy `build/teodor-v05.riv` to `teodor-v05.riv` for the comparison page.

Native GPU QA: use `--screenshot=<path> --advance=24`; local Metal requires running outside filesystem sandbox. Actual browser control used CUA. Web runtime downloaded from official npm registry, pinned2.42.1, SHA-512 verified; source/integrity in vendor/NOTICE.md. Runtime remains isolated and an app-wide adoption decision is pending.

## Acceptance evidence

Rive verify: zero errors/warnings. Resolved inspect: problems[]. Pure vector scene with separate named keyed facial components and local vertex keys. Native snapshots differ across phases. Actual browser loaded the real .riv successfully, played it and comparison controls worked. No iPhone/Expo device validation, no production approval.

Next step is user review of the new art/motion direction. Keep it bounded to this one gesture until the direction is satisfactory.

Final verified file:26,124 bytes,54 keyed objects across25 components,6 iris/pupil/catchlight clipping shapes. Local build and inspect clean; native and browser playback verified, comparison zoom and reduced-motion verified. Latest live quotas: Codex56%, Ollama5.45%; no purchases or paid cloud calls.

## Browser playback correction after user report

User correctly reported no visible new motion. Prior browser PASS claim was insufficient: it relied on a progress counter and did not prove canvas pixels changed. Native CLI phase renders were valid, but browser reset() alone never restarted the render loop. Fixed compare.js to reset paused, explicitly redraw neutral, and call public play('Approval'). Before fix the full clip produced1distinct canvas state; after fix17sampled states with visible blink, and replay also advances. Both buttons and reduced motion checked; no browser errors. `rive-v05-playback-regression.json` is the authoritative browser proof. A frozen canvas now produces an explicit error rather than the success label.
