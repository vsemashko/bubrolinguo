# Avatar draft v1

The user confirmed the concise seven-character personalities in this task and requested avatars. Produce all seven: Teodor Mostowski, Dzejson Kabanos, Profesor Żubrowski, Szarlotka, Bociana, Wydra Karolina and Pan Rudek. The professor's current name is Żubrowski; Antoś is outside this selected seven-character draft.

Warm 2D paper illustration is the announced starting treatment, grounded in the recovered visual references. These new images remain a **first visual draft**, not final user-approved character models or animation rigs.

## Visual choices

| Character | Portrait choices |
| --- | --- |
| Teodor | Thoughtful upward gaze, gentle hesitant smile, black beret, round glasses, tweed waistcoat. Pale blue disk. |
| Dzejson | Raised chin and confident half-smile, short bristles, boar tusks and navy tracksuit. Terracotta disk. |
| Żubrowski | Calm welcoming gaze, broad forehead and horns, round gold glasses, green jacket. Sage disk. |
| Szarlotka | Alert cheerful expression, chestnut floppy ears and ivory face blaze, coral cardigan. Yellow disk. |
| Bociana | Arched brow, lifted beak, theatrical pose, long red stork beak and burgundy scarf. Lavender disk. |
| Karolina | Direct playful expression, red spotted headscarf, striped shirt and cream jacket. Seafoam disk. |
| Pan Rudek | Half-lidded eyes, slight smirk, pointed ears, gold glasses and comfortable layered clothes. Steel-blue disk. |

## Files and inspection

- [Local gallery](../../../assets/mascots/avatars/v1/index.html) shows all seven with 64px and 40px examples. Running local preview: `http://127.0.0.1:8879/`.
- [Manifest](../../../assets/mascots/avatars/v1/manifest.json) is the selected-file list, actual dimensions/bytes/checksums and static duration. Excludes the rejected initial Teodor.
- [Exact prompts](evidence/avatar-prompts-v1.json) record built-in Image Gen generation and Teodor background repair. No new paid API, subscription, reset or dependency.
- Actual images are opaque PNGs with warm ivory outside a coloured disk. Initial requested transparency failed: the generator baked a checkerboard into RGB. The repaired Teodor uses solid ivory and is the style reference for the other six. **Do not use the rejected `teodor-mostowski.png`; use `teodor-mostowski-v2.png`.**
- All seven PNGs have square dimensions and pass chunk CRC verification. Browser gallery renders each at large, 64px and 40px sizes. At 40px surface texture becomes secondary; species/clothes and broad expressions remain the intended recognition cues.
- In the generated result, Bociana's scarf tip extends slightly beyond the coloured disk. A consumer applying its own strict circle mask may clip that tip. No asset is clipped by the current square gallery.

Independent native evaluator `/root/avatar_review_v1` inspected all seven files and actual gallery at large/64/40px: **PASS for static first drafts, 92/100**. Findings: Bociana's scarf overhang and smaller facial expression at 40px; Karolina looks more cheerful than cheeky, Szarlotka's determination is subtle. These are refinement notes for user review, not hidden animation or integration passes. See [verdict](evidence/avatar-review-v1.json).

No animation, native-iPhone integration, transparent cutout, dark-background compatibility, bundle-size optimisation or final art approval is claimed by this avatar deliverable. The broader animation lane continues after user visual alignment. App screens/root dependencies remain unchanged.
