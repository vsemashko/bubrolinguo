# Independent bounded render and component review

Reviewed 2026-09-12. Read-only inspection of `CoursePath.tsx`, `path-model.ts`, `primitives.tsx`, `tokens.ts`, preview `App.tsx`/entry, and implementation plan. Inspected actual `mobile-revised.png` together with both `references/simple-path.png` and `references/user-path.png`. This is a screenshot/source review, not an independently executed browser or native acceptance run. Parent owns runtime scenarios and verification.

## PASS

- Requested visual direction: the mobile capture shows an uncomplicated, vertically expanded course route, explicit current-node CTA, completed checkmarks, readable Russian headings, and navigation outside the route. Flat fills and small canonical avatar are deliberate simplifications, not fidelity defects. No ornate illustration is required for controls.
- Expanded route model: `pathRows` emits every authored chapter/lesson; `FlatList` virtualizes presentation without collapsed sections. Locked/planned nodes remain represented and `canOpenLesson` prevents activation, including stale current/completed lessons in planned chapters.
- Primary controls have 48px minimum targets, wrapping labels, explicit disabled state, and focus styling. Web dialog uses browser modal focus containment and restores prior focus in cleanup; native behavior is not proven by this source inspection.
- MascotStage reserves/clips a 104px art region separately from wrapping copy, cannot receive pointer input, starts static while checking reduced-motion, and has no progress/completion callback. Caller owns active/offscreen state. Course decoration is suppressed at large text and does not gate lesson activation.

## Initial FAIL findings — both resolved in bounded source recheck

1. **P2 — Evaluated Choice status is absent from the accessible name/value in gallery examples.** `packages/design-system/src/primitives.tsx:195` only provides a status value when optional `statusLabel` is supplied; the status icon at line 221 is hidden from accessibility. `apps/design-system-preview/App.tsx:578` and line 579 supply correct/incorrect without a status label, making both expose only a selected choice. Supply localized status labels in evaluated examples and require them for non-neutral evaluated usage, or provide a reliably accessible equivalent. Visible text alongside the icon would also satisfy the requirement to explain errors through text and shape.

2. **P2 — Native preview lacks a safe-area boundary.** `apps/design-system-preview/App.tsx:127` roots the preview in a plain View, `topbar` starts at zero inset at line 630, and `bottomNav` uses a fixed 12px bottom padding at line 656. `index.ts` adds no safe-area wrapper. On inset-bearing iPhones this does not reserve status/Dynamic Island/home-indicator space for navigation. Add a native safe-area wrapper using the existing runtime, then verify on a device/simulator. This is a source-level omission; an actual native overlap has not been observed.

### Recheck — 2026-09-12

**PASS — both source findings resolved; no unresolved finding from this bounded recheck.** Recheck examined only the two fixes, without launching a browser or changing implementation.

- Choice now includes localized `statusLabel` in its accessible label (`primitives.tsx:193`) and visible caption (`primitives.tsx:219`). Evaluated lesson answers (`App.tsx:199`) and both evaluated gallery examples (`App.tsx:587`, `App.tsx:592`) supply it. `statusLabel` remains optional in the reusable API, so future evaluated callsites must follow the documented requirement; this is an integration obligation, not an unresolved defect in these corrected examples.
- `AppRoot` selects React Native `SafeAreaView` on iOS (`App.tsx:33`) and wraps the preview (`App.tsx:129`), resolving the missing native safe-area boundary without a new dependency. Actual device inset behavior remains unverified.
- Parent reports renewed TypeScript, lint, tests, web export and iOS JS export PASS. Those runs were not independently repeated here. Parent owns final viewport checks. Native runtime remains BLOCKED: separate preview app is not installed in the available simulator, and no physical device is available to this task.

## BLOCKED / not established by this review

- No actual iPhone runtime, VoiceOver, hardware keyboard, OS Dynamic Type, or OS reduced-motion execution. Typecheck and iOS JS export reported by parent do not establish these.
- No independent click/scroll/focus session performed. Parent is executing mobile/narrow/desktop/large-text and dialog scenarios; those results must remain separately attributed.
- No full curriculum/auth/sync acceptance. Preview data are explicitly fixtures.

## Visual verdict

```json
{
  "score": 92,
  "verdict": "pass",
  "category_match": true,
  "differences": [
    "Buttons and chapter banner use flat fills instead of painted gradients, as authorized.",
    "Canonical avatar occupies a smaller reserved area than the illustrative mockup, as authorized.",
    "Connectors are short subtle marks rather than long illustrated strokes."
  ],
  "suggestions": [],
  "reasoning": "The rendered mobile route preserves the requested playful expanded path while using ordinary React Native layout and controls. Visual pass is limited to the supplied mobile capture and does not override the accessibility findings or establish native runtime behavior."
}
```
