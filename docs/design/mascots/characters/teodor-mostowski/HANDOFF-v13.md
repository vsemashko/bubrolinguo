# v13 — connected sleeves and fitted boots

User reports weird elbows, misplaced boots and disconnected shoulders. Preserve the acceptedv12 acting and original2D face. No Ollama usage checks; Codex percentage cap remains waived; no purchases or resets.

## Changes

- Both sleeves now use the same smooth, tapered contour construction. Full sleeves sit behind shirt/vest with shoulder roots inside the garment; a distal overlay handles forearms crossing the torso. Its root has no stroke, so there is no artificial joint seam. Removed the hidden shirt outline at the shoulder joins.
- Trouser legs use a soft continuous curve with a tailored flat cuff. The visible cuff is derived from the boot's position and rotation, with5pxoverlap into the opening. Removed internal hip boundaries and tight curves that produced crossing lines.
- Boots redrawn around the ankle origins with rounded toes, a small highlight and sole detail. They sit behind the pant cuffs. Controller tracks retainv12timing.
- Head, expression and root acting unchanged. Geometry applies across the3existing reactions.
- Generated geometry keys reduced with bounded interpolation error; cuff-centre error measured below0.05source pixels. File about1.45MB, larger thanv12. No new dependencies.

## Verification and review

- Official Rive verify/inspect clean; keyed-property targets and references checked.
- `verify-rive-v13.py`: head subtree/acting and shoe controller tracks unchanged; shoulders behind shirt; foreground sleeve root unoutlined; cuff alignment follows boot rotation throughout all reactions.
- Final native Rive samples024,054,070 reviewed independently. Earlier exploratory native samples016/034 are not final acceptance captures.
- Full61-frame review is evaluated RML→SVG→PNG, checked against native key poses; it is NOT61native captures. GIF is240pxwide,2000msmovement+700msreview hold.
- Independent reviewer passes shoulders, elbow consistency, cuff/boot fit and transitions; no mandatory geometry fixes remain. User artistic acceptance is not inferred.
- Actual browser Rive normal and35%slow playback checked separately. All static entrypoints, links, binary copies and manifest hashes pass. Local native bench120frames meanrender0.287ms/p95.758ms; not iPhone performance evidence.
- Native app/iPhone integration remains untested.

## Source and delivery

Assets `assets/mascots/characters/teodor-mostowski/rive-v13/`; builder `build-rive-v13.py`, verification `verify-rive-v13.py`, evaluated-motion exporter `export-v13-motion-review.py` and `rasterize-v13-review.mjs` in this documentation folder. All edits remain within Teodor-owned assets/docs plus temporary files.

Existing private Site only: https://teodor-three-reactions.vsemashko.chatgpt.site/2d-depth/ . This comparesv13withv12. Root keeps all3reactions; earlier native files retained. No3Dexperiment or private reviewer notes uploaded. Only nested Site repo committed/pushed; parent app untouched.

A local server was restarted on127.0.0.1:8791 for validation (session67421); stop it after publishing. The old agent-created Site tab hit a stale connection-error page; use existing local tab9/provider8 as the working final handoff. Do not retry navigation to the error page's dataURL.

Append terminal publication result below.

Private deployment succeeded. Commit12e1ac72e999ab8dd2af276d64308720cd37a5c5; versionappgprj_6aa648c275bc819194a5b0a701b73ae3~appgver_d8a16672066c8191b07c9f82f68e9f6e; deploymentappgdep_6aa6d80b0db4819187047f4876c08043. Same owner-private audience verified and preserved. URL https://teodor-three-reactions.vsemashko.chatgpt.site/2d-depth/ .

Hosted v13 comparison loaded and played in tab9/provider8, marked deliverable. Temporary local server PID77609 stopped after hosting. The stale agent tab13 could not be closed because Browser Use rejects its generated dataURL error page; do not keep retrying that tab. The working output is the hosted comparison in tab9.
