# Image Generation provenance

Built-in `image_gen.imagegen` was used (no API/CLI fallback, no Ollama). All generated source artifacts were copied into this character's asset directory. The user explicitly allowed continuation without regular quota checks after the initial blocked turn. Final artwork remains a candidate for user refinement.

## Final avatar: avatar-v2.png

Reference/edit target: avatar-source-v1.png. Prompt:

> Precise-object-edit. This image is the edit target for Dzejson Kabanos. Change only the visible iris colour in both eyes to dark brown, reference #4A3024 (less orange than original), preserving shading and white catchlights. Preserve existing eye contours, eyelids, asymmetric eyebrows, pupils, facial expression, smile, snout and tusks exactly. Keep every other part of image including fur texture, navy tracksuit, cream stripes, framing, terracotta circle and cream background unchanged. Output one revised portrait, same square format. No text or extra objects.

## Full-body direction: full-body-v2.png

Reference: avatar-v2.png. Requested the same textured boar in full body with stocky broad chest, short sturdy legs, navy/cream tracksuit and trainers, relaxed assured three-quarter stance and separated arms, no props or text. Transparent background was requested, but output contained an RGB checkerboard. This source is a rejected export, retained only as artwork direction. It is not runtime media.

## Layer generation: rig-sheet-v2.png

Reference: full-body-v2.png. Prompt:

> Create an editable 2D cutout puppet ARTWORK SPRITE SHEET from this same boar character. Maintain the exact textured illustration style, character face, eye shapes, dark brown irises #4A3024, eyebrows, smile, snout, tusks and navy/cream tracksuit. This is an animation production sheet, NOT another assembled character. Put precisely EIGHT disconnected fully drawn pieces on a uniform SOLID PURE MAGENTA #FF00FF background, with wide empty margins between pieces and no labels. Use a 4-column by 2-row grid of equal rectangular cells. TOP ROW from left to right: (1) entire boar head including both ears, snout, tusks and neck fur, facing three-quarter right, no clothing; (2) broad stocky navy tracksuit TORSO alone, neck collar and hip hem complete, no head arms or legs; (3) character's screen-left ARM complete from round shoulder through elbow to relaxed furry hoof hand, navy sleeve with cream stripes; (4) screen-right ARM complete from rounded shoulder through elbow to relaxed furry hoof hand, same clothes. BOTTOM ROW: (1) screen-left trouser LEG with complete rounded hip at top and attached navy cream sneaker, (2) screen-right trouser LEG with complete rounded hip and attached sneaker; (3) separate screen-left bent FOREARM with open friendly furry hoof palm, rounded elbow at top and navy cream cuff; (4) separate screen-right bent FOREARM with open friendly furry hoof palm, rounded elbow at top and navy cream cuff. Every part is a separate isolated cutout, never touching any other, entire outlines in frame. Full painted hidden overlap portions at shoulder, neck and hips for rotating the pieces. No background shadows, no outlines around cells, no text, no assembled figure. Solid #FF00FF background for deterministic chroma-key during animation export. One landscape sprite sheet.

## Final layer source: rig-sheet-v3.png

Reference/edit target: rig-sheet-v2.png. Prompt:

> Precise production correction to this sprite sheet. Keep exactly the same eight pieces in exactly the same positions, same dimensions, same magenta background, head/eyes identity and all clothing textures. ONLY change the dark hollow oval openings at the connection ends of pieces: fill in the torso's empty armhole at its left shoulder with a continuous solid navy fabric panel; round and close the shoulder ends of both detached arms with solid navy cloth, removing black rim outlines and hollow sockets; close the hip openings at tops of both legs with solid navy fabric; close the elbow openings of the two bottom-right forearms with solid navy fabric. These are flat overlapping 2D puppet layers, not hollow clothes. Their attachment ends must be rounded solid illustrated cloth so overlap looks seamless. Preserve every external contour and all other pixels, especially head and eyes. No text. Keep uniform pure magenta #FF00FF background for chroma export.

The rig, overlap masks, normalized pivots, articulated keyframes, sprite atlases, statics and SVG source were subsequently authored/exported locally. Image generation itself did not produce the animation rig. Animation exporter and verifier are included in source/.

## Final shoulder repair: rig-sheet-v4.png

Reference: rig-sheet-v3.png. Only the torso cell is used from this output; all other layers still come from v3 to preserve face/limbs exactly. Prompt:

> Precise surgical edit to ONLY the isolated TORSO in the second top-row cell. Keep all other seven pieces, especially entire head/eyes, pixel-identical. The torso has an unwanted oval cap at its left edge that looks like an extra sleeve when animated. REMOVE that oval sleeve/shoulder patch entirely, including its outline and bulging external contour. Replace the removed protruding area with the existing pure #FF00FF magenta background. The torso should be an ARMLESS jacket body, with a smooth natural side edge directly following the chest from the shoulder down to waist. No oval armholes, no armhole outlines, no capped tube, no attached upper arm, no loose sleeve stub at either side. Also remove any analogous right-edge sleeve bulge. Keep navy fabric texture, zipper, collar, pockets and bottom hem. Top shoulders should taper naturally outward from the collar into a simple sleeveless body silhouette; independent arm sprites will overlap the body to provide the shoulders. Keep torso roughly in its existing bounding box/scale and all other artwork positions unchanged. Flat solid magenta background, no text.
