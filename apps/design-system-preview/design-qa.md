# Design QA

final result: passed

Scope: simplified React Native web presentation candidate and tested responsive states. This is not native/product acceptance.

Source visual truth: ../../docs/design/system/references/user-path.png (user warm palette reference with explicit expanded-path/simplification override); references/simple-path.png (revised generated direction). Source simple-path853×1844, logical390×844 aspect; implementation mobile-final390×844. Relative density normalized in inspection; no device chrome. Actual source/reference and implementation were supplied together to the independent reviewer. No pixel-exact claim for intentional simplification.

State: default course fixture, current third node, expanded planned course; RU/mobile. Render evidence ../../docs/design/system/evidence/mobile-revised.png and mobile-final.png. Small viewport makes component details directly readable; focused findings use narrow-text2-final.png, lesson-error.png and DOM state checks, rather than artificially cropping identical views.

Five fidelity surfaces: system sans preserves strong heading/body rhythm and PL/EN/RU copy; final spacing brings four nodes into the mobile view; flat semantic palette approximates warm reference while removing gradients; unchanged canonical draft portrait replaces unapproved generated pose; fixture copy is explicit and all authored labels remain real text. Tiny avatar backdrop and reduced illustration scale are accepted source-asset constraints, not claims of final brand approval.

Iteration history:
1. mobile-initial showed only three nodes: header/row spacing reduced, no smaller-than64px nodes. Post-fix mobile-revised; independent visual92/PASS.
2. narrow-text2 revealed crowded bottom labels and broken large chapter word: reflow nav to full-width rows at narrow large text, compact heading variant. Post-fix narrow-text2-final shows readable layout.
3. Independent P2 status labels and native safe-area source omissions fixed and rechecked. Actual DOM further exposed missing legacy selected/checked mapping: explicit ARIA attributes added and verified true/false, invalid/busy/value states.

Primary interactions checked: full-route scrolling to planned topic; current-node dialog, focus containment/Escape/return; scripted lesson feedback/back; independent Words empty search/reveal/self-rating; account presentation; gallery states and text scale2. Final desktop console error/warn query: empty.

No unresolved P0/P1/P2 in tested web scope. P3: final mascot thumb optimization and storybook transitions belong to later canonical asset integration. Native runtime/VoiceOver/OS scaling and Safari/Firefox are BLOCKED/unverified, not waived by this visual pass. See verification.md for precise scope and commands.
