# v0.9 — articulated legs and grounded jump

User explicitly authorized continuing despite Codex percentage usage: "proceed anyway, ignore codex limits". Do not reapply the old80%Codex cap. Other constraints remain: no purchases/reset credits; no private-material transfer to Ollama; Ollama allowance checked live5.45%before independent reviews.

User asks iterative improvement toward more natural, playful animation and allows model changes. v0.9 keeps the accepted face/eyes and continuous sleeves, but rebuilds the lower body with a separate hip section and two37.5-unit links per leg. Neutral stance was refined after an initial too-short/bow-legged draft. Explicit curves keep native and SVG hip contours consistent.

Main performance changes:
-23px hip drop before takeoff through bent knees, with planted feet; no whole-model squash.
-550ms parabolic flight, takeoff400ms,landing950ms,height60source units. Replaces previous980ms float.
-Slight asymmetrical leg tuck/foot rotation in air; feet restore before touchdown.
-Contact first, then20px landing compression and one calm recovery. Head lags separately; happy eyes reopen near landing.
-Small grounded hip shifts also support the success and thinking gestures.

Assets/source: `assets/mascots/characters/teodor-mostowski/rive-v09/`. Still exactly3performances. Jump selected by default in the updated preview. No3Dconversion or app-wide runtime change.

Validation:
-Rive verify/inspect clean; fixed-ground-contact assertions and global scale1 pass.
-Dense native captures37/40/61frames and review GIFs in `rive-v09-motion-review/`.
-Independent reviewer PASS92/100 after inspecting preparation014–020,flight026–046,landing054–068 and recovery. No sliding/sinking,shoe tears,extra bounce or sleeve breakup found. Angular trouser folds remain a non-blocking stylistic note; user artistic approval not assumed.
-Actual browser normal runs13/14/21sampled changed pixel states, slow jump56states, native frame stepping and matching reduced-motion SVG verified.
-iPhone/Expo device acceptance NOT TESTED.

Site update (owner-private, audience checked/preserved): project appgprj_6aa648c275bc819194a5b0a701b73ae3; source commit5d1f2f18f337b9bae89c071bf54c36551821b731; version appgprj_6aa648c275bc819194a5b0a701b73ae3~appgver_aa4dfdfbc2cc8191b2348346850a75ea; deployment appgdep_6aa668d43cbc819198e8d9ad3a986aa4. Check terminal deployment result before claiming live.

URL remains https://teodor-three-reactions.vsemashko.chatgpt.site . Private Site source is the isolated nested `site/`repo; parent app/other characters unchanged. No purchases,resets,public access change or unrelated file upload.

Rebuild uses build-rive-v09.py → official RiveCLI verify/inspect/--once → render-rive-v09.py/.mjs → export-v09-motion-review.py → verify-rive-v09.py. Independent reviewer is `bounded_evaluator` (current inherited native model), review-only and never Site owner.

Deployment terminal status:succeeded. Hosted v09 page shows the new jump selected by default; actual hosted playback PASS with21sampled image states. Live Ollama remained5.45%. Codex percentage cap was explicitly waived by user; no resets or purchases used. Local Site preview server is stopped after successful handoff; main old character preview server remains separate.
