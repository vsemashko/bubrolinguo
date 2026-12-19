# Pan Rudek v0.3 — repaired rig and fourteen reactions

The user requested repair of the visible v0.2 defects and more interesting motion. The SVG rig now has a clean outer contour, connected shoulder/waist coverage and staged performances. All fourteen variants are exported, each with a static equivalent. This remains a candidate for user review, not a claim of final art approval or native iPhone acceptance.

## What changed

- Replaced approximate exterior clipping with a background-connected vector silhouette. The original raster illustration is immutable; `trace-silhouette.py` reads it and authors vector path data for the SVG. Enclosed eye whites/highlights are protected from background classification.
- Added textured shoulder/pelvis coverage under moving layers. Removed the prior checkerboard wedges, white leg strips and open waist/shoulder gaps at intended display size.
- Added anticipation, holds, asymmetric arm/head timing, textured eyelids and delayed tail settle. Applause brings both paws together; the stretch and greeting use wider, distinct gestures. Elbow caps use rounded opaque overlaps. A translucent-mask experiment was rejected after it produced pale bands in the raster export; explicit sleeve-opacity regression checks protect against recurrence. Feet remain planted; no entire-character PNG translation is used.
- Normal playback ends on the exact neutral final frame. It no longer jumps from neutral to the separate peak-pose fallback.
- Enforced an18-second minimum between idle reactions. Playback stops offscreen/background, uses static immediately under reduced motion, deduplicates event IDs and allows a new reaction to interrupt.
- Reused one editable SVG rig and cached raster layers for all exports. No repository dependencies or app screens changed.

## Deliverables

Paths relative to `assets/mascots/characters/pan-rudek/`:

- `avatar-v02.png`: unchanged passing1254×1254 green-iris avatar.
- `fullbody-v03.png`: repaired800×1200 RGBA neutral fullbody.
- `rig/character.svg`, `rig/rig.json`, `rig/silhouette-path.txt`: editable source scene, named layer hierarchy, pivots, outlines and outer silhouette.
- `rig/layers/*.png`: twelve cached640×960 transparent layers, rendered from the SVG source. Author edits belong in `source/build.mjs` / silhouette source; generated files are overwritten by rebuild.
- `source/additional-variants.mjs`: thirteen additional authored performance definitions; first correct variant is in `source/build.mjs`.
- `animations/*.json` and `animations/*.png`: fourteen data-only clips and PNG sprite atlases,667 frames total. Frames320×480, nominal30fps, exact per-frame millisecond times. Larger clips use12 columns to keep atlas dimensions≤4096 in each axis.
- `static/pan-rudek.*.png`: fourteen per-variant equivalents. `static/neutral.png` is the initial resting state.
- `manifest.json`: all durations, frame geometry/times, variant/fallback IDs, RGBA asset sizes and SHA-256 values, source asset catalog.
- `preview/index.html`: local bundle preview, working with relative assets through localhost or from the intact folder. It is no longer a single giant HTML with embedded copies of every PNG.
- `source/v02-preserved/`: prior failed sample retained for comparison. Other earlier evidence files describe v0.2 and must not be mistaken for the new version.

## Rebuild

Use the existing bundled Node/Python libraries. No installation is required.

```sh
/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 assets/mascots/characters/pan-rudek/source/trace-silhouette.py
MASCOT_NODE_MODULES=/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules /Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node assets/mascots/characters/pan-rudek/source/build.mjs
/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node assets/mascots/characters/pan-rudek/source/catalog-assets.mjs
/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node assets/mascots/characters/pan-rudek/source/make-preview.mjs
/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node assets/mascots/characters/pan-rudek/source/verify.mjs
/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 assets/mascots/characters/pan-rudek/source/verify-frames.py
```

Preview: http://127.0.0.1:8793/preview/index.html while the local server is running.

## Verification / limits

`evidence/v03-technical-verification.json`: family counts/durations, PNG hashes/bytes/dimensions, actual timeline advancement, dedup/interruption, immediate reduced motion, offscreen stop, one-shot finish, missing-ID fallback and idle cadence.

`evidence/v03-frame-verification.json`: all667 frames remain padded; every clip's first and last frames are pixel-identical; each clip contains actual movement.

`evidence/v03-contact-sheet.png`: all fourteen equivalent poses on alternating light/dark backgrounds. Browser playback is checked separately from this static sheet. Independent evaluation is recorded separately.

No app-level lint/typecheck/test runs are claimed: no application code changed. Isolated JS syntax, exporter/player tests and all rendered-frame checks are the relevant validation here. Native iPhone playback/performance remains untested. One active atlas should be loaded at a time; total compressed atlas payload is about30MB, and the largest individual decoded atlas can use tens of MB. Native memory/performance must be checked by the app owner before import. No new animation runtime was introduced.

The lane-local media schema/namespace remains pending app-owner reconciliation. `encourage` maps to the existing `try_again` reaction in presentation context; `review_due` may reuse welcome/encourage art. No shared app enum was extended.

Visual Verdict evidence is kept in this character's owned docs directory, respecting the explicit write boundary. No OMX mode was started. No additional Image Generation calls were used for v0.3; the existing editable SVG and animation sources were repaired.
