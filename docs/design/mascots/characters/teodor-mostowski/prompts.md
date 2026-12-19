# Image Generation provenance

Built-in image_gen only. Three calls, no CLI/API fallback, no Ollama generation.

1. Edit current avatar: change ONLY the two brown iris rings to muted grey-blue #648CA4, retaining black pupils, catchlights, shading and texture. Preserve eye shapes, eyelids, upward gaze, eyebrows, spectacles, muzzle, fur, teeth, beret, clothes, framing and background. Result: avatar-v03.png.
2. Identity-preserving full body from revised avatar: one sturdy adult beaver architect, slight three-quarter pose; exact head identity, asymmetrical eyes and lids, grey-blue irises, glasses, orange-brown fur, pale muzzle, teeth, black beret. Brown plaid waistcoat, cream shirt, burgundy neckerchief, brown trousers/shoes. One wide flat paddle tail, arms down slightly away from body, empty paws. Painted storybook texture, genuinely transparent alpha, 12% padding, no checkerboard/text/scene. Result: source/full-body-candidate-v01.png. Rejected opaque checkerboard.
3. Background extraction edit of candidate 01: remove ALL baked checkerboard and replace with genuinely fully transparent alpha RGBA PNG; preserve character exactly and add 10% padding. Result: source/full-body-candidate-v02.png. Also rejected opaque checkerboard.

These are normalized production prompt records; full tool-call text is retained in the task history. Source paths/hashes are in manifest.json. No historical private chat material used.
