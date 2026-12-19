# Teodor Mostowski — v0.3 bounded batch BLOCKED

Worktree: `/Users/vsemashko/.codex/worktrees/0719/bubrolinguo`
Git: detached HEAD `b28a9f701d8960e7d4ee6f08ff8fe4400904870b`; no commit, branch promotion or merge performed.
Owned changes only: `assets/mascots/characters/teodor-mostowski/**` and this documentation folder. Existing `.omx/` left untouched. Visual Verdict JSON is stored here to respect exclusive write scope.

## Delivered

- `avatar-v03.png`: grey-blue iris revision; independent visual PASS 95/100; eye shape, lids and recognizable expression preserved.
- `source/avatar-original-v02.png`: current supplied reference only.
- `source/full-body-candidate-v01.png`, `source/full-body-candidate-v02.png`: coherent full-body design, but both rejected for opaque baked checkerboard. NOT production cutouts or rig sources.
- `manifest.json`: all four image dimensions/bytes/SHA-256; all 14 requested variants remain explicit BLOCKED records with planned durations. No fictional animation URIs, measured timings or fallback assets.
- `preview.html`: local review with 64px avatar and 160/240px full body; enlarged candidates; honest status table.
- This folder: builder, prompts, self verdicts, independent evaluation and verification evidence.

## Evidence and blocker

Image Gen was used for all image editing. The first full-body request and one targeted background-extraction retry both returned PNG color_type 2 (RGB), no alpha or tRNS. Independent native evaluator inspected all images and confirmed the defect. Head/body anatomy and clothing are suitable; production readiness is not.

STOP at the agreed bounded-batch quality gate: no acceptable transparent layer source, no articulated animation or static pose equivalence, no rig export proof. 0/14 animations delivered; all 14 remain required. Full set must not be claimed complete.

The built-in route has failed the alpha prerequisite twice. Do not spend on a blind bulk generation. Next bounded step: obtain one real RGBA cutout on white and dark backgrounds, then separately paint hidden joint surfaces and assemble editable head/torso/upper-arm/forearm/paw/tail layers. Prove correct.01 (900ms) using independent joint transforms plus static fallback. After passing visual and export checks, produce remaining variants. Image generation alone does not create this rig.

## Contract reconciliation

Read v0.2 production contract and actual `packages/content-contracts/src/index.ts` from supplied coordinator paths. Existing reaction union does not include encourage: manifest maps that requested presentation to try_again and records additive proposal. `review_due` may reuse welcome art. Media namespace/version pending app owner. Proposed export: data-only layered rig and PNG sprite atlas/frame timing with static PNG; no dependency added. No runtime added or app changed.

## Verification

PNG structure and checksums verified locally. Review page loaded in actual in-app browser at `http://127.0.0.1:8791/preview.html`; portrait compared at 240/64px, full-body views at 240/160px. No animation playback exists to test; iPhone acceptance BLOCKED. No claim of native validation from browser.

No app code changed; app lint/typecheck/test suites are not claimed. Builder syntax, JSON parsing, manifest counts/durations/checksums and local HTML asset references checked. Existing packages/dependencies untouched.

Local viewer can also be opened directly as `assets/mascots/characters/teodor-mostowski/preview.html`; it needs no JS/runtime package. Rebuild metadata with `python3 docs/design/mascots/characters/teodor-mostowski/build-review.py`.

## Budget

Before generation: live Codex 36%; live Ollama $16.35/$300 = 5.45%.
After image batch / before single independent evaluator: Codex 37%; refreshed Ollama unchanged 5.45%.
No purchases, upgrades, top-ups, resets, Ollama requests, teams or child user tasks. Single bounded native evaluator used current inherited model. Final snapshot recorded in verification.json.
