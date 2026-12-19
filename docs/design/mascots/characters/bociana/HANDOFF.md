# Bociana handoff — 2026-09-12

**Result: candidate2 complete; independent visual PASS 92/100. Native acceptance BLOCKED.**

- Worktree: `/Users/vsemashko/.codex/worktrees/3338/bubrolinguo`
- Git: detached HEAD at `b28a9f701d8960e7d4ee6f08ff8fe4400904870b`; no new branch/commit/merge/promotion.
- Version: `bociana-v02-candidate2`; manifest schema is a lane-owned proposal pending app owner reconciliation.
- Exclusive writes: `assets/mascots/characters/bociana/**`, `docs/design/mascots/characters/bociana/**`. Pre-existing `.omx/` left untouched. Visual-verdict records are in the owned evidence folder because the explicit write scope excludes shared `.omx/state`.

## Files

Updated grey-iris avatar, full-body neutral PNG, six editable cutout layers and SVG rig, parent torso joint, numeric keyframes, 14 PNG atlases (532 frames), 14 static/reduced-motion poses, manifest, offline browser preview, exporter, tests, evidence, exact Image Generation prompts. All 12 requested family variants plus welcome and encourage are present.

Primary paths relative to repository:

- `assets/mascots/characters/bociana/manifest.json`
- `assets/mascots/characters/bociana/avatar-v02.png`
- `assets/mascots/characters/bociana/export/neutral.png`
- `assets/mascots/characters/bociana/source/bociana-rig.svg`
- `assets/mascots/characters/bociana/source/rig.json`
- `assets/mascots/characters/bociana/source/motions.json`
- `assets/mascots/characters/bociana/preview/index.html`
- `assets/mascots/characters/bociana/SHA256SUMS` (47 asset/source/preview file hashes)
- `docs/design/mascots/characters/bociana/README.md`
- `docs/design/mascots/characters/bociana/evidence/independent-verdict-v2.json`

Local server: `http://127.0.0.1:8875/preview/`. README has restart and offline reproduction commands. No app dependencies were added. Preview can also open from disk using its relative data.js and media.

## Hashes

| File | SHA-256 |
| --- | --- |
| manifest.json | `2406abfb0e30f13f5035a63c27df735ac1e4554af7d7886c5581d53a6b38a71a` |
| avatar-v02.png | `9dc48935a8940da5a7b0920cde47e08e99cb452b9b991a3ad489446ca9643f3e` |
| source/rig.json | `969a7ca859791f2b432ef5a96273991ef5371e586892055f88767abaf90788ad` |
| source/motions.json | `048fc5fdc3bc24a501423f24b20b0392e2d0774c6359a5b19ed6c24c76dd9c3d` |

## Verification

PASS — 14 variants / 532 frames; 42 manifest file hashes; transparent exported masks; no frame reaches the padded boundary (minimum24px); event durations in contract ranges; static fallbacks; independent multi-part articulation and coherent species/eyes. Three overly similar gestures were revised after independent score86/revise; the same bounded evaluator returned92/pass for candidate2.

PASS — actual Chrome playback, intermediate frame and completion, deduplication and immediate reduced-motion static; 64px portrait, 160px dark / 240px light full-body inspection. Deterministic tests against real player.js pass for interruption, dedupe, visibility/offscreen stop, reduced motion, completion and20-second idle cadence. Node syntax checks pass; `git diff --check` passes.

BLOCKED tooling — repository lint attempted (`npm run lint`) but asdf has no configured Node version in this worktree; typecheck attempted (`tsc --noEmit`) but tsc is unavailable. No node_modules or app dependencies were installed. Owned JS syntax and behavioral tests used the bundled Node runtime successfully; no application TS files changed.

## Remaining boundary / next step

App owner: reconcile proposed media/role namespaces, map encourage through try_again + repeated-difficulty, consume PNG atlas/frame tables through the single shared Expo/web adapter, and run physical iPhone acceptance (retina, interruptions, reduced motion, background/offscreen, decoded memory). Atlas payload is approximately18MB compressed across14 files; largest decoded atlas ~33.8MB. Keep only the active atlas in memory. Browser PASS is not iPhone acceptance. User art approval remains pending; no further art blocker from the evaluator.

Production simplification: one shared raster-atlas format, no runtime dependency per character. Current portrait + generated textures only; no private chat materials or Ollama payloads. Three built-in Image Generation calls; one native evaluator reused for a bounded repair check. No purchases, upgrades, top-ups, resets or publication. Fresh quota before evaluator repair check: Codex44%, Ollama5.45%, below80% stop threshold; see `evidence/budget.json` for final snapshot.
