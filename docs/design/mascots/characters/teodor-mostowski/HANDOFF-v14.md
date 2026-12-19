# v14 — elbow return at1.20seconds

User points to an elbow swap near1.20s. Independent inspection confirmed the inherited3D pole-vector solve becomes nearly singular: the left elbow guide jumps upward56px in frames066–070 while the wrist moves only slightly. Right forearm also collapses around060. Smoothing the sleeve outline was not the solution.

## Fix

`build-rive-v14.py` inserts an authored return into the reviewedv13geometry builder. At frame052, it captures the existing elbow/wrist pose. Each elbow follows a stable, monotonic downward/inward cubic guide to its resting position at090. Each wrist travels outward around the elbow at a non-collapsing radius; palm rotation follows the same unwrapped angular arc and stays consistent after090.

The change of bend side now occurs through a visibly straightened arm, rather than by flipping the bend plane within a folded sleeve. The return is wider by design. Original face/body/jump/boots and other reactions are unchanged. Initial pose through051 and resting pose after090 preserved (wrist angle may differ by whole turns, with the same transform).

## Evidence

- Official Rive verify/inspect pass; final native images066,070,074 inspected.
-71evaluated vector frames, including every058–078, plus neighboring phases to090. This is not71native captures. GIF2s+700msreview hold.
- Independent reviewer passes the exact1.20sdefect: no sudden elbow rise, no forearm collapse, coherent palm rotation and sleeve connections. Artistic approval of the whole animation is not implied.
- Left minimum forearm61.88px, maxelbowstep2.70px; rightminimum31.65px, maxstep1.54px. Both bend signs change only at075–076 through near-straight extension (cosine below-.98). See `v14-return-validation.json` and `rive-v14/return-proof.json`.
- Actual browser normal playback completed. New `Inspect1.20s` control seeks both versions to1.20s; reduced motion disables it and shows held poses.
- Static routes/assets and manifest hashes checked.
- Native iPhone/Expo acceptance untested. No Ollama usage checks, no resets/purchases, no other characters or parent app changes.

## Delivery

Same private Site and `/2d-depth/` route; now comparesv14withv13. Previous files retained. Nested Site repository only is committed/pushed. Local test server is session9794 (TTY); stop with Ctrl-C after hosting.

Source assets: `assets/mascots/characters/teodor-mostowski/rive-v14/`. Code: `build-rive-v14.py`. Review exporters: `export-v14-motion-review.py`, `rasterize-v14-review.mjs` in this folder.

Append terminal publication result below.

Private publication succeeded. Commit9bf9f75e752312592a27ba8e50e947d19475a7a1; versionappgprj_6aa648c275bc819194a5b0a701b73ae3~appgver_54a45ad1f2808191b8cd1e90daef2130; deploymentappgdep_6aa6e49fb53c8191abcd202aac7fdbb7. Same owner-private audience verified and preserved. URL https://teodor-three-reactions.vsemashko.chatgpt.site/2d-depth/ .

Hosted comparison loads and the Inspect1.20s control is verified at exactly1.20s. Tab9/provider8 marked deliverable. Temporary local server session9794 stopped after publication.
