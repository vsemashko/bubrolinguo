# Bociana — production candidate v0.2

Scope: only `assets/mascots/characters/bociana/**` and this documentation folder. The original avatar, application, dependencies and other characters are untouched.

## Deliverables

- `avatar-v02.png`: built-in Image Generation iris recolour; half-lidded shape, eyelids, lashes and expression preserved visually.
- `export/neutral.png`: transparent assembled full-body neutral pose.
- `source/rig.json`: six explicitly ordered raster layers, contour masks, normalized pivots and a parent torso joint; the legs stay independent of torso inclination, and no global character transform is animated.
- `source/bociana-rig.svg`: standalone embedded-texture SVG with editable named groups and contour masks. It is an editable cutout rig, not a fully vector-painted illustration or mesh-deformation rig.
- `source/motions.json`: 14 named, independently authored articulated motions with millisecond keyframes and smoothstep interpolation.
- `export/layers/*.png`: six transparent texture layers for alternate authoring tools.
- `export/*.atlas.png`: 14 PNG sprite atlases, 532 frames total at approximately 24 fps, padded 288×408 frame cells.
- `export/*.static.png`: one representative static pose per variant, also the reduced-motion equivalent.
- `manifest.json`: variant IDs, duration, frame rectangles/timing, canvas, normalized-pivot convention, loop policy, fallback IDs, file sizes/dimensions and SHA-256 checksums.
- `preview/index.html`: self-contained local preview; relative files, no CDN or external runtime. Open directly in a browser or serve this character directory.

## View and reproduce

Current local preview: http://127.0.0.1:8875/preview/

From the repository root:

```sh
python3 -m http.server 8875 --bind 127.0.0.1 --directory assets/mascots/characters/bociana
```

Use an installed Node.js and Sharp for offline production. No new dependency is added to the application. This machine's bundled Node executable is `/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node`. The exporter defaults to the existing bundled Sharp; set `BOCIANA_SHARP` to another installed Sharp module path if needed.

```sh
node assets/mascots/characters/bociana/source/build.mjs
node docs/design/mascots/characters/bociana/validate.mjs
node docs/design/mascots/characters/bociana/player.test.mjs
```

`--sample` exports only correct.01 and replaces the manifest with a one-variant sample. Run the exporter without that flag to restore the complete candidate manifest. Contours and keyframes are the authoring source; the baked layer PNGs and atlases are generated. The underpainting texture contains unwanted generated background pixels outside the torso: it must only be used through its explicit contour mask. Unmasked source textures are never app media.

`--only=id1,id2` regenerates selected variants and refreshes the full manifest from existing exports. Use only when every other atlas/static already exists and its corresponding rig and motion are unchanged. Candidate 2 revises correct.03 with a torso bow, encourage.01 with an inward wing gesture, and lesson_complete.03 with a far-leg step and torso counterbalance after independent evaluation found those three gestures too similar.

## Reaction mapping and integration boundary

Reconciled against `packages/content-contracts/CONTRACTS-v0.md` and `src/index.ts` in app worktree `7550` on 2026-09-12. Its native animation candidate is a raster atlas with frame timing, and its reaction union is welcome/correct/try_again/lesson_complete/review_due/idle.

| Art family | Count | App reaction |
| --- | ---: | --- |
| correct | 3 | correct |
| try_again | 3 | try_again |
| lesson_complete | 3 | lesson_complete |
| idle | 3 | idle |
| welcome | 1 | welcome; reusable for review_due |
| encourage | 1 | try_again + presentationContext repeated-difficulty |

The IDs are a lane-owned proposal, not a frozen shared Media schema or approved canonical characterRoleId. `sample-event.json` illustrates the envelope; the app owner must reconcile role/media namespaces and the atlas frame extension. Do not add encourage to the app event union implicitly.

For Expo/iPhone, the PNG files and numeric frame table require no new animation format library. A shared host adapter can clip an Image to one frame cell and position the atlas using the supplied frame rectangle; preserve aspect ratio and derive elapsed time from a monotonic clock. Use only the active atlas in memory. Render the static equivalent immediately for OS reduced motion or missing/unsupported animation. If the static resource also fails, use neutral art and keep answer controls operable. This is a format feasibility proposal, not a tested iPhone adapter.

Host semantics: latest event interrupts; deduplicate sessionId+eventId; stop when offscreen or backgrounded; one-shot playback; idle has at least 20 seconds still time after the prior animation finishes. Reduced motion never waits for the nominal duration. No grades, rewards, dialogue generation, navigation or completion callbacks are tied to animation. The local player exercises these semantics without app integration.

## Evidence and limits

`evidence/export-validation.json` verifies 42 hashed files and every frame's padding, alpha silhouette, duration, changing pixels and valid atlas rectangles. `player.test.mjs` checks the actual preview player policies with a deterministic clock; this complements real Chrome playback, not substitutes for it. Browser playback was observed at an intermediate frame and after completion; duplicate suppression and static try_again were also observed. Full body was inspected at 160 and 240 CSS px on light/dark stages, portrait at 64px.

The style intentionally uses gentle, restrained cutout articulation; the far wing is naturally occluded and remains fixed. Iris colour is most legible in the 64px avatar; fine feather texture and small rotations naturally compress at 160px. Image Generation can subtly resynthesize surrounding texture; this is visual identity preservation, not a byte-identical edit outside an iris mask.

PASS: authored assets, complete count, export checks and tested web behaviour. BLOCKED: app integration, canonical media handshake, physical iPhone/retina/performance acceptance and final user approval. No publication, merge, promotion or purchase was performed.
