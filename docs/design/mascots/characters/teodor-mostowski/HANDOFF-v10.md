## Direction rejected by user

User says 3D loses cuteness. Preserve original 2D drawing style and create 3D-like motion instead. No 3D Site publication happened. Local Blender prototype retained as experiment only.

# Teodor v10 — actual 3D direction

User requested more natural arms and motion with real depth. This is one 2-second turn/reach/jump prototype, retaining the previous three 2D reactions for comparison. It is not artistic approval or native app acceptance.

## Source and delivery

- Model: `assets/mascots/characters/teodor-mostowski/three-d-v10/teodor-prototype.blend`.
- Rebuild: `build-teodor-3d.py`, followed by `render-teodor-3d-motion.py`, then `package-teodor-3d.py` in this documentation folder. Blender 5.0.1 CPU Cycles, original procedural meshes/curves. No external assets or new app dependencies.
- 61 RGBA frames at 30fps, 320×400; three texture pages. Actual perspective camera, head/torso yaw, asymmetrical forward reach, bounded translucent contact shadow whose scale/opacity follow height.
- Arms use two fixed .32-unit links with an elbow pole; a continuous rounded curve covers the solve, with embedded shoulder volumes and fused paws. No elbow disks. Paws align to the forearm direction.
- Eyeballs stay rigid. Animated curved upper/lower eyelids cover them; a keyed closure crease clarifies the blink. Eyebrows and gaze also move.
- Runtime delivery is prerendered canvas sprites; the editable source is real 3D. No real-time 3D engine or production armature/skin rig was integrated.
- Compare route: `three-d-v10/compare.html` locally and `/3d/` on the existing private Site. Root 2D route stays intact.

## Review cycle

Independent bounded evaluator rejected the initial 3D model at 68 (stretching arms/shoulders/eye protrusion). Fixed arm lengths and shoulders plus revised face reached 84; blink scaling was rejected. Physical lids reached 88; closure crease requested and implemented. Final independent review PASS91: crease fixes blinking; late047–061 return without new gaps or jumps. Browser review additionally replaced the infinite shadow catcher with a bounded translucent ground plane.

Root browser check covers both players, normal playback and synchronized scrubbing, reduced-motion static poses, loading/error states. Lighting adjusted to contain shadow spill.

## Limits

New toy-like 3D interpretation; not a one-to-one reproduction of the 2D face. One performance only. Materials and smile are simple. Transparent atlases are substantially larger than the native Rive file. Native iPhone/Expo performance and visual acceptance are untested. User waived earlier Codex quota stop; no credits purchased/reset. No Ollama inference used.

## Scope

Only Teodor-owned assets/docs and the nested Site repository changed. No parent commit, app dependencies, unrelated characters, historical private chats, or audience changes.
