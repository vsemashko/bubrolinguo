# Built-in Image Generation provenance

Only the current Bociana avatar and its generated derivatives were supplied. No private chat archive or historical conversation was read or transferred. Three built-in calls; no CLI/API-key fallback, Ollama dispatch or paid purchase.

## 1 — avatar-v02.png (edit target: source/avatar-original.png)

Use case: precise-object-edit. Edit target: provided Bociana avatar. Change ONLY both brown irises to cool slate grey, target #82979F, preserving shaded depth, black pupils and white catchlights. Keep the exact existing eye shapes, half-closed lids, pink eyelids, eyelashes, eyebrows, facial expression, feather shapes, beak, burgundy scarf, lavender round background, cream border, framing and painted texture unchanged. This is an iris recolour only, not a redraw. No text. Return the edited square avatar.

## 2 — source/full-body-v02.png (reference: avatar-v02.png)

Use case: identity-preserve, character full body production reference. Input is Bociana's approved-direction portrait, preserve this exact character and illustration style. Draw ONE full-body elegant female white stork, three-quarter looking right. Exact same swept white head feathers, half-closed pink eyelids, long black lashes, arched eyebrows, cool slate grey irises #82979F, knowing theatrical smile and very long straight red pointed beak. Burgundy scarf. White natural bird torso, real feathered wings with black primary flight feathers folded at sides (NO human arms or hands), two long slender red stork legs with bird toes. Elegant, poised, subtly theatrical stance. Head about one fourth total figure height, graceful long neck, oval bird body, visible leg lengths. Keep limbs and wing outlines clear for layered cutout animation. Whole bird fully visible with generous padding all sides, feet inside image, no props. Painted cream feather highlights, subtle brush texture and fine dark contours exactly matching portrait. Transparent background with real alpha, no circle, no ground, no checkerboard, no text, no cast shadow. Portrait canvas, character centered.

“Approved-direction” in this production prompt means the supplied brief's direction; it does not represent final user approval of the generated candidate.

## 3 — source/body-underpaint.png (edit target: source/full-body-v02.png)

Use case: precise-object-edit. This is an animation underpainting texture, NOT a replacement character. Keep input canvas 1024x1536, exact pose, location, scale, silhouette and transparent background. Remove ONLY the large near-side folded wing on the viewer left (white shoulder feathers and black flight feathers spanning roughly x240-570 y490-1060), and paint the hidden cream-white feathered oval bird torso underneath that wing, consistent with the visible chest. Keep rear lower white tail, long red legs, scarf, entire head/neck/face/beak pixel-positionally unchanged. Also remove ONLY the loose burgundy scarf tail flying to viewer right at x695-944 y475-695, leaving the main neck scarf knot and long chest scarf intact; the area outside the body there is transparent. No new wing, no arm, no hand, no clothes, no text, no shadow, no glow. Real transparent alpha.

This third output's background was not accepted as transparency. Only the interior torso texture inside the explicit SVG contour is used. Alpha, articulation, sprite export and playback were authored and verified separately from image generation.
