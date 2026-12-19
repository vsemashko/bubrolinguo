# v11 — preserve the 2D drawing, add depth to movement

User rejected the rounded3D Teodor because it lost cuteness. Keep the original illustrated face and palette. User also explicitly said to stop looking at Ollama usage; no further quota checks. Earlier Codex percentage cap remains waived. No purchases or resets.

## Result

One revised 2-second jump, with the other two reactions retained. Original head/fur/eye/muzzle/beret geometry verified unchanged. The vector movement uses projected fixed-length3D arm points, an outward far arm, a nearer open palm in front of the chest, a tapered short forearm, and small coherent facial-feature shifts. The original grounded jump remains, with only a restrained airborne approach.

The hands morph a single64-point contour between relaxed and open poses. Do not restore the two-outline opacity crossfade: independent review caught ghosting at028,074,086. The near sleeve uses a closed tapered outline with rounded caps; its intermediate silhouette matters more than the hidden solve.

Assets: `assets/mascots/characters/teodor-mostowski/rive-v11/`. Source: `build-rive-v11.py` in this documentation directory. Compile with official RiveCLI verify + inspect + once. `render-rive-v11.py` and `.mjs` export static vectors/stories; `export-v11-motion-review.py lesson_complete` captures61native frames and a review GIF. Live file remains one-shot, not GIF playback.

## Review and verification

- First independent76: preserved cute2D, but boxing hands and thick loops. Revised open gesture below face + tapered sleeve.
- Second independent87: gesture and sleeve accepted, crossfade caused double contours. Replaced by one morphing contour.
- Final independent91: flagged028,074,086 clean; hands stay joined; cute2D retained. Final complete61-frame capture finished afterward; no claim of user artistic approval.
- Original face source geometry unchanged; correct/try_again animation tracks unchanged; fixed65-unit hidden links verified; nearer paw scale capped at1.202.
- Native verify/inspect clean. Browser normal/slow playback, scrubbing, and reduced-motion held poses checked. Both published routes and local asset references validated, along with manifest hashes.
- Native iPhone/Expo acceptance remains untested. Depth is intentionally subtle and implied, not a real-time3D scene.

## Hosting

Existing private Site only: `https://teodor-three-reactions.vsemashko.chatgpt.site`.
Comparison route `/2d-depth/`; root retains all3performances with the updated jump. Previous v09 Rive file retained for comparison. No rejected3D models, atlases, or private reviewer material in the Site output. 3D experiment remains local only.

Publication in progress at document creation; record terminal result below before claiming live. Only nested Site repository is committed/pushed; parent app and other characters unchanged.

## Published

Private deployment succeeded. Comparison: https://teodor-three-reactions.vsemashko.chatgpt.site/2d-depth/ . Source commit:5f7a5ae4351edc5450c3eae98abb7f995d3e217d. Saved version:appgprj_6aa648c275bc819194a5b0a701b73ae3~appgver_41a10f74e5dc8191a949a7a398e74a6d. Deployment:appgdep_6aa678c28278819189103b8a86876e56. Access verified owner/custom/one user/no external viewers/groups; preserved.
