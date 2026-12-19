# v0.6 — expanded native Rive reactions and SVG avatar

User accepted the v0.5 motion after the browser playback fix, then asked for more animations and an improved SVG avatar. The accepted vector style and open-eye contours are preserved. This expands to the originally requested14reactions; v0.5 and the older cutout prototype remain available.

Worktree: `/Users/vsemashko/.codex/worktrees/0719/bubrolinguo`; detached HEAD `b28a9f701d8960e7d4ee6f08ff8fe4400904870b`. No commit, merge, push or publication. Writes remain restricted to this character's asset/docs folders. Shared app dependencies, screens, original checkout and other characters unchanged.

## Preview and files

Open http://127.0.0.1:8791/rive-v06/preview.html . The existing local server serves the character asset directory on8791.

Everything delivered is under `assets/mascots/characters/teodor-mostowski/rive-v06/`:

- `teodor-v06.riv`: one native Rive file,301697bytes,14one-shot animations and14named state machines.
- `scene.rml`: editable vector contours and keyframes; no raster body parts or embedded scripts.
- `clips.json`: stable variant IDs, labels, state-machine names, durations and static timing.
- `avatar.svg`:512px circular portrait with transparent outer corners; actual vector paths, no embedded PNG. Soft muzzle/beret shading, cleaner outlines, glasses highlights and subtle smile accents. Eye colour stays#648CA4; accepted v0.5 eye-white path geometry is unchanged.
- `avatar.png`, `avatar-128.png`, `avatar-64.png`: transparent PNG exports. `avatar-before.svg/png` shows the previous vector drawing in the same portrait crop.
- `neutral.svg/png`: full-body source/static.
- `static/*.svg` and `.png`:14matching reduced-motion/static poses.
- `preview.html`, `preview.js`: native Rive playback, reaction picker, close-up, static mode, reduced motion, optional idle with≥20seconds rest, backdrop choices, avatar/download comparison.
- `manifest.json`: dimensions, timings, identifiers, checksums and acceptance boundaries.

Families:3correct,3try_again,3lesson_complete,3idle,1welcome,1encourage. Reactions use local eyelid/gaze/brow/cheek changes plus small head/beret motion. Selected gestures bend sleeve contours continuously with stable shoulders, rather than rigid piece rotations. Each timeline returns to neutral.

## Integration boundary

`encourage` remains a presentation mapping to `try_again`; no new shared app event enum introduced. The preview has no grading/navigation effects. Rive is the selected prototype format; app-wide runtime adoption and media-ID reconciliation remain with app owner. Reuses already isolated @rive-app/canvas2.42.1 at `../rive-v05/vendor/`; no package.json changes, purchases, accounts or cloud publish.

Replay explicitly does `reset(paused)`, redraw and `play(stateMachine)`; the v0.5 stationary-canvas bug is not reintroduced. Each run samples actual canvas head-region pixel hashes, with a visible error if nothing changes. New selections interrupt; reduced motion immediately displays the selected SVG static. Offscreen/background stops movement. Optional idle rests≥20seconds after stop/completion.

## Evidence

- Official local RiveCLI1.0.2 verify:0errors/warnings; resolved inspect:problems[].
- `rive-v06-validation.json`:14correct family counts, allowed durations, all IDs/references/tracks valid, first/last keys neutral, pureSVG/no raster inserts, matching binary checksum and manifest hashes.
- `rive-v06-native/`:actual native GPU renders for every reaction, matching selected fallback time to60fps.
- `rive-v06-svg-native-comparison.json`:native vs SVG mean absolute channel error0.216–1.023out of255; edges/timing are checked visually as well.
- Real browser full-run pixel states, in clips.json order:10,10,10,11,12,11,16,16,14,20,22,21,10,13. All14completed successfully; no browser errors.
- Independent native evaluator confirmed14animations/state machines,42hashes, preserved v0.5 eye outlines, readable64px avatar, friendly poses and no obvious anatomy breaks. It found one static blink sliver in lesson_complete-01. Corrected fallback time to756ms, a clean closed phase. `rive-v06-eye-crop-proof.png` and `rive-v06-eyes-check.json` compare the eye area specifically:0bright eye pixels in both SVG/PNG fallback and native capture.
- Browser reduced-motion check selected correct-02.svg immediately with `data-running=false`. Avatar visually reviewed at40/64px and against previous vector design.

iPhone/Expo device acceptance remains BLOCKED/not tested. User accepted the v0.5 direction; final artistic approval of the expanded v0.6 set is not assumed.

## Reproduction

Use bundled Node `/Users/vsemashko/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node`, bundled sharp (no installation), and official CLI `/tmp/teodor-rive-tools/bin/rive`.

1. Python `build-rive-v06.py` in this docs directory (reads accepted v0.5 RML).
2. Rive verify, inspect and --once on the rive-v06 asset directory. Copy `build/teodor-v06.riv` to `teodor-v06.riv`.
3. Python `export-rive-v06-svg.py`; Node `render-rive-v06.mjs`.
4. Python `native-qa-rive-v06.py` (GPU access required; optional state-machine name filters one clip).
5. Node `compare-rive-v06-exports.mjs`, Node `check-v06-eyes.mjs`, Python `verify-rive-v06.py`.

Keep the eye-area check: global image error alone previously missed a tiny blink defect. Preserve matched eye geometry and shape references when editing iris clipping.

## Budget and review

Before work: Codex59%. Before independent evaluator: live Codex61%, Ollama$16.35/$300=5.45%. Chrome extension disappeared; a read-only native Chrome quota check recovered the live value. No private chats accessed, no Ollama requests, no purchases/top-ups/resets, no new user tasks or teams. The single existing native evaluator was reused for a bounded read-only review.

Final checks: corrected celebration static verified in browser, warm greeting replay completed, Rive verify/inspect clean. Final Codex62%; latest observed Ollama5.45% from the live pre-evaluator check. Delivery remains local and all original prototypes preserved.
