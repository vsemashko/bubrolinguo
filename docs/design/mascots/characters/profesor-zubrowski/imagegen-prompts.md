# Image Generation provenance

Mode: built-in image_gen (not CLI/API fallback). No Ollama generation. Only the current approved avatar and its direct derivatives were supplied. No historical private chats were read or included.

## 1. Avatar edit

Input: current profesor-zubrowski.png avatar in coordinator worktree 5931.
Output: `avatar-v02.png`.

> Use case: precise-object-edit. Edit target: supplied square avatar of Profesor Żubrowski. Change ONLY the brown iris pigment of both eyes to natural muted olive green #7A8050 with the existing shaded texture. Preserve pupils and highlights, exactly preserve eye shapes, eyelids, gaze, expression, glasses, horns, fur, clothes, framing, texture and background. Every other part must remain visually identical. Deliver one square revised avatar, no labels, no text.

## 2. Full-body candidate

Input: revised avatar.
Output: `source/full-body-candidate-v02.png`. Rejected for runtime use: checkerboard was baked into RGB.

> Use case: identity-preserve. Image 1 is the definitive character reference, preserve his exact face, eye shape/eyelids, round gold spectacles, olive irises #7A8050, muzzle and fur silhouette. Create one full-body neutral standing character illustration of this same Profesor Żubrowski, a large imposing European bison. Same beautifully textured storybook illustration, warm brown fur, short curved ivory horns, broad head, mane and beard, dark forest green tweed jacket, cream buttoned waistcoat, white/cream collar and burgundy tie. Broad rounded substantial body, sturdy short legs in brown trousers and dark cloven hooves. Relaxed friendly professor slightly pompous but warm, not stern. Both furry hands visible relaxed alongside body, arms slightly separated from torso, no props. Front three-quarter stance facing slightly viewer right, face looks toward viewer, feet planted. Whole body including horns and hooves visible, generous transparent padding. Single subject only. Actual transparent alpha background, no background disk, no ground shadow, no checkerboard, no labels or text. Portrait canvas.

## 3. Cutout texture source

Input: full-body candidate.
Output: `source/rig-sheet-v02.png`. Useful separated joint-complete components; RGB sheet itself is excluded from runtime usage. SVG contour source and RGBA texture exports were authored locally after inspection.

> Use case: background-extraction and identity-preserve. Edit this exact character into an animation cutout source sheet. Preserve textured illustration style and exact face with olive irises, gold glasses, relaxed eyelids and smile. Output six DISCONNECTED body parts with generous empty space in a strict 3 columns by 2 rows grid. Row 1 col 1: entire head including horns ears mane beard, no jacket. Row 1 col 2: jacket torso with cream waistcoat and burgundy tie, without head arms legs. Row 1 col 3: viewer-left entire arm from rounded green jacket shoulder down to furry hand, straight relaxed pose, hand connected to sleeve. Row 2 col 1: viewer-right entire arm from rounded green shoulder down to furry hand, straight relaxed pose. Row 2 col 2: viewer-left brown trouser leg from rounded hip to dark cloven hoof. Row 2 col 3: viewer-right brown trouser leg from rounded hip to dark cloven hoof. Paint concealed rounded joint caps fully, no holes; isolated parts do not overlap or touch. All parts must fit completely inside their own grid cell with padding, no borders and no labels. Actual transparent alpha background; remove the reference's fake checkerboard entirely. If alpha is not supported use pure flat white #FFFFFF instead; absolutely no checkerboard, gradient or shadow. This is an editable puppet asset layout, not an assembled standing character. Portrait or square sheet with consistent illustration proportions.
