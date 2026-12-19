# Szarlotka v02 — candidate production pack

Assets: `assets/mascots/characters/szarlotka/v02/`. No shared app dependencies or screens changed.

## Art and editable source

- `avatar.png`: chestnut iris revision from current avatar; existing eye outline, eyelids and expression retained.
- `source/full-body.png`: generated transparent full-body master.
- `source/rig.svg`: self-contained editable SVG cutout rig with embedded master and named clipping layers. Raster paint remains raster; this is not a fully vector character.
- `source/rig.mjs` and `source/rig.json`: seven parts, paths, explicit pivots, layer order and source/stage coordinates.
- `source/keyframes.json`: editable animation curves with milliseconds, degrees and normalized translations. Smoothstep interpolation.
- Calm expression uses only an internal muzzle patch from `source/mouth-donor.png`. That donor's generated checkerboard is rejected for full-body use and lies outside the clip. Original eyes, body and transparent alpha are retained. `full-body-calm.png` is the clean resting export for support/idle.
- `source/author-clips.mjs`: reproducible authored curve definitions. Rerunning overwrites keyframes; edit either the definitions or the JSON deliberately.

## Runtime export

14 one-shot PNG atlases, 256×256 frame cells, 20 fps, maximum atlas side 2048px. Each has an exact rendered static pose. Transparent alpha is preserved. No animation library is required to decode these PNGs. The atlas exporter evaluates separate head, forepaw, hind-leg and tail transforms; it does not translate one flattened character PNG.

`manifest.json` specifies IDs, semantic event mapping, duration, frame rectangles/durations, bytes, SHA-256 and static/reduced-motion media IDs. The proposed `encourage` presentation maps to app reaction `try_again`, context `repeated_difficulty`; `review_due` may reuse welcome art. Namespace/character-role integration awaits app owner reconciliation with content contract 0.1.0. No new reaction enum was introduced.

`media-records.proposal.json` supplies the required Media fields from current `src/index.ts`. Contract drift remains: the written contract documents optional `reducedMotionMediaId`, but the current TypeScript `Media` interface does not declare it. The proposal includes that field for owner review; it is not a validated import or an app schema change.

Web preview draws atlas rectangles on canvas. For Expo native integration, the existing app owner can crop a PNG atlas in a fixed-size overflow-hidden View with an Image positioned by each frame rectangle, or use its chosen shared sprite player. Load only the current atlas plus its fallback; all decoded atlases together are unnecessary. This is format feasibility, **not iPhone acceptance**. Verify device memory, asset bundling, background handling and accessibility in the actual app before promotion.

Latest event interrupts; duplicate `(sessionId,eventId)` is ignored within a bounded 256-entry presentation cache. Host app remains responsible for durable event deduplication. No score/reward/navigation effects. No callbacks gate answer controls. Missing animation image falls back to static then neutral art. Reduced motion renders static immediately without a transition delay. Idle is opt-in and separated by 25 seconds; offscreen/background playback stops and does not catch up on return.

## Local commands

Use an available Node.js executable. On this host the default asdf `node` has no selected version; the bundled executable is `/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node`.

```sh
node assets/mascots/characters/szarlotka/v02/source/build.mjs --sample
node assets/mascots/characters/szarlotka/v02/source/build.mjs
node assets/mascots/characters/szarlotka/v02/source/verify.mjs
python3 -m http.server 8764 --bind 127.0.0.1 --directory assets/mascots/characters/szarlotka/v02
```

Open `http://127.0.0.1:8764/preview.html`. Sharp is an existing bundled authoring dependency, not added to the repo. Override `SHARP_MODULE` with an existing Sharp installation if running elsewhere.

## Evidence and limits

Visual verdicts in this docs folder record source, avatar, first sample and corrected sample decisions. Export evidence lives under `v02/evidence/`: motion contact sheet, static contact sheet and mechanical validation. Independent evaluator verdict and final status are recorded in handoff. `evidence/celebration-proof.mp4` is a 34-frame, 1.7-second H.264 viewing proof composed from the celebration atlas on a cream background; it is not the alpha-bearing app export.

Physical iPhone integration, app role/namespace acceptance and final user art approval are outstanding. This pack remains candidate and has not been published or merged.
