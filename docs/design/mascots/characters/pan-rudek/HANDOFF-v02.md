# Pan Rudek handoff — 2026-09-12

**Status: BLOCKED_QUALITY; bounded sample exists, requested full set is not complete.**

- Worktree: `/Users/vsemashko/.codex/worktrees/6f1f/bubrolinguo`
- Branch: detached HEAD at `b28a9f701d8960e7d4ee6f08ff8fe4400904870b`; no commit/merge/push performed.
- Version: `0.2.0-candidate`, failed sample explicitly marked `FAIL_SAMPLE_NOT_FOR_APP` in manifest.
- Writes only in `assets/mascots/characters/pan-rudek/**` and `docs/design/mascots/characters/pan-rudek/**`. Existing `.omx/` was not changed by this work.

## Deliverables and decision

Green-iris avatar candidate visually PASS: `assets/mascots/characters/pan-rudek/avatar-v02.png`, SHA-256 `7282d79be5e43124f850423a91b487bc2810671c6f33555ec3640dced645b8fc`. Existing eyelids/eye shape, glasses and expression retained; not final user approval.

Fullbody painterly source exists but two built-in Image Generation calls returned RGB with baked checkerboard, including a targeted alpha retry. Attempted editable SVG cutout rig yields genuine-alpha PNG atlas but visible checker wedges and open seams remain. Rig visual FAIL. `correct.01` has independent head, forearm, hand and tail tracks, 1000ms / 25 frames at320×480, plus equivalent static pose at440ms and immediate reduced motion. This is an export proof, **not shipping artwork**.

- Local preview: `http://127.0.0.1:8793/preview/index.html` while server running.
- Standalone preview: `assets/mascots/characters/pan-rudek/preview/index.html` (embedded assets; no network needed).
- Atlas hash: `d4d9d5130a92575b0b6b3bc827024bb16422dc1d7d89e70719b6b4bfb1708419`, 1,512,301 bytes, 2560×1920 RGBA.
- Static hash: `1e7dfb1965d757095acd9cc8b4bfc4e4ca599dd4a0176afeea90d73cc996fcab`, 124,290 bytes, 320×480 RGBA.
- Complete file inventory/hashes: `evidence/file-inventory.json`.
- Source/prompt/export instructions: `README.md`, `generation-prompts.json`; editable JS/SVG/rig JSON under asset directory.
- All14 IDs, intended gestures and durations remain in `production-plan.json`. Remaining13 were not bulk-produced after first sample failed.

## Evidence

`evidence/technical-verification.json`: 10 isolated checks PASS (dimensions/RGBA/checksums, advancing timeline, dedup, interruption, reduced motion, visibility stop, one-shot finish, missing fallback, multiple articulated tracks).

`evidence/browser-playback.json`: real browser playback, reduced-motion switch and duplicate-event behavior observed. `evidence/frame-bounds.json`: all25 frames fit padded stage, gesture frame differs.

`evidence/*-verdict.json`: avatar96/pass; raw fullbody78/revise and76/revise; cutout rig58/fail. Independent native evaluator completed one pass on the inherited current model: avatar96/PASS, articulated visual quality55/FAIL, browser playback/reduced motion PASS, remaining13/native iPhone BLOCKED. Full result: `evidence/independent-evaluation.json`. No recursive agents or user tasks created.

Native iPhone: BLOCKED/not tested. No browser imitation claimed as iPhone acceptance. PNG atlas/timing follows current app recommendation; media namespace still pending. `encourage` maps to presentation of `try_again`, not an independent new app event enum.

## Budget and next step

Fresh snapshots before generation: Codex37%, Ollama5.45% ($16.35/$300). Before independent evaluator: Codex40%, Ollama5.45%. Final fresh snapshots after evaluator: Codex41%, Ollama5.45% ($16.35/$300). No Ollama dispatch, private data transfer, purchases, upgrades, top-ups or reset credits. Three built-in image-generation calls total; no CLI/API fallback used.

Next: create clean, separated painted layers with overlapping joints and a clean silhouette, preserving passing avatar identity. Rebuild one `correct.01`, pass real 64px/160–240px visual checks, then expand to all14 variants. Do not promote this failed fullbody/atlas to production or shrink the requested scope.
