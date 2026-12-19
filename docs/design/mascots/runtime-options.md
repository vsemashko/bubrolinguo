# Export/runtime feasibility — preliminary

Inspected official documentation on 2026-09-12. No runtime has been installed or selected. Art direction selection precedes production proof.

| Path | Native iPhone / web | Authoring/export and cost question | Current assessment |
| --- | --- | --- | --- |
| Layered PNG assets + declarative keyframes | Native `Animated.Image`/`Animated.View`; browser image transforms with the same timeline | Original layers must actually be authored/exported; no paid animation service inherently required. Transparent layers and joint coverage need a proof sample. | Strong low-dependency candidate, especially for shaded artwork. Whole-image bouncing alone will not satisfy expressive character animation. |
| Editable SVG/vector rig + shared keyframes | `react-native-svg` on native; SVG in browser | Needs accurate authored vector shapes and pivots; no paid editor inherently required. A vector reconstruction must be compared against the chosen art, not silently substitute a different style. | Candidate for flat/cut-paper art. App owner must approve any new dependency. |
| Lottie JSON | Native/web player dependencies to assess with pinned app versions | Requires an actual supported export; do not assume generated concept PNGs can become editable Lottie rigs. | Unverified; do not choose from familiarity alone. |
| Rive | Official Expo guide requires a development build because the package includes custom native code | Editable `.riv` authoring/export entitlement and availability remain unverified. Open-source runtime does not by itself prove zero-cost export. | Defer until export/cost is proven and app owner agrees. |
| Pre-rendered frame sequence | Can be displayed as images; native memory and browser loading must be measured | Can preserve sculpted appearance; needs a real authored rig and reproducible render. Larger offline payload, no runtime joints. | Feasible fallback hypothesis, not verified. |

React Native documents built-in granular `Animated` controls and animatable images/views. These make layered-image motion plausible without a separate animation engine, but do not prove our future implementation. [React Native animations](https://reactnative.dev/docs/animations).

Expo lists `react-native-svg` for iOS and web and includes it in Expo Go. Use the app's selected SDK-compatible version rather than copying a version from latest documentation. [Expo SVG](https://docs.expo.dev/versions/latest/sdk/svg/).

Rive's Expo integration requires a development build. [Official Rive Expo guide](https://rive.app/docs/runtimes/react-native/adding-rive-to-expo).

Use native `AccessibilityInfo.isReduceMotionEnabled()` and `reduceMotionChanged` with a browser `prefers-reduced-motion` adapter. Static feedback cannot depend on an animation callback. [React Native AccessibilityInfo](https://reactnative.dev/docs/accessibilityinfo).

Next proof after selection: one character, greeting plus supportive retry, static equivalents, interruption mid-reaction, reserved lesson slot, export hashes/bytes, actual browser playback, and independent visual comparison. Extend only after that sample is accepted. Simulator/physical-device evidence is a separate app integration gate.

## Installed tooling preflight

Read-only probe on 2026-09-12: `/Applications/Blender.app/Contents/MacOS/Blender --version` exits 0 and reports Blender 5.0.1 (build a3db93c5b259). Startup emits `ARCH_CACHE_LINE_SIZE != Arch_ObtainCacheLineSize()`; retain this warning for a subsequent render smoke test. `/opt/homebrew/bin/ffmpeg` is available. No installation or scene creation performed. This establishes available local tools, not successful animation authoring/rendering/export or device playback.
