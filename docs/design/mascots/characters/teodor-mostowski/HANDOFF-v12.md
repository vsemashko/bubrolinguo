# v12 — expressive celebration, original2D character

User says v11 is a little better but asks for much more refinement and aliveness, closer to Duolingo mascots. Keep the original cute2D style. No Ollama usage checks; Codex percentage cap previously waived. No purchases/reset credits.

## Acting change

One revised celebration, with the other2reactions retained. Recognition through gaze/brows precedes a compact24px crouch. Takeoff320ms,66px ballistic arc, touchdown820ms,500ms flight. Arms open into an asymmetric silhouette outside the torso; the near palm retains restrained perspective. A single mouth contour opens into a laugh with the original beaver teeth and a clipped tongue. Head, beret and scarf tip follow the body at different times, then settle by about1540ms.

Source: `build-rive-v12.py` reuses the reviewed v11 silhouette/palm builder and layers authored acting. Assets: `assets/mascots/characters/teodor-mostowski/rive-v12/`. No new runtime dependencies, raster model, or real-time3D engine.

## Critical repairs and verification

- Duplicate names for ankle path vertices and shoe controllers originally misdirected new foot transforms. Resolve the shoe as a typed `Node`, never by the broad name map. `verify-rive-v12.py` checks actual keyed shoe transforms against the new contact timing at all121frames, plus keyed-property target types. Native verify/inspect alone did not catch this error.
- Far palm moved outward12px to clear the cheek at landing.
- GIF durations now use cumulative centisecond rounding. Final review GIF totals2700ms: actual2-second motion plus700msreview hold. Previous review GIFs rounded33ms to30ms and played faster than native. Native playback is authoritative.
- Original fur silhouette, eye geometry, cheeks, teeth and beret verified unchanged; the other2reaction tracks unchanged. New tongue is inside the mouth and invisible outside this performance.
- Independent reviewer: key poses and full acting/rhythm improved versusv11; final contact/clearance samples050,054,060 pass. No Duolingo-level parity claim. Recognition remains subtle; happy eye closure uses pose replacement rather than a fully animated lid.
-61final native frames captured. Normal browser playback/scrub tested, inherited slow/reduced-motion controls retained. Static routes, asset paths, animation copies and manifest hashes validated.
- Local native bench120frames: mean advance0.018ms; mean render0.307ms, p95render0.724ms, max2.934ms. These are Mac measurements, not iPhone/Expo acceptance.

## References

See `v12-references.md`: official Duolingo accounts of character-specific acting, blocking/key poses, facial state machines and repeated artistic iteration. Used as principles; no Duolingo artwork copied into the Site.

## Publication

Existing owner-private Site only. Same `/2d-depth/` route now comparesv12 withv11. Root includes all3reactions and uses the updated celebration. Prior files retained. No3D experiment or reviewer notes included in public output. Parent app and other characters unchanged; only nested Site repository committed.

Deployment status to append after terminal success.

Private deployment succeeded: https://teodor-three-reactions.vsemashko.chatgpt.site/2d-depth/ . Commit3e61b9c0e66d5ebd69358b414032b979cf1a0d9f. Versionappgprj_6aa648c275bc819194a5b0a701b73ae3~appgver_da218dc275308191ad0fadf2d7e3eec7. Deploymentappgdep_6aa688bfa7888191ba3804c8e5e61cc2. Audience verified owner/custom/one user/no groups or external viewers; preserved.
