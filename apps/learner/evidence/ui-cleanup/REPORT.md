# Learner UI cleanup report

Scope: App.tsx and src/copy.ts. No backend/domain/persistence changes or dependencies.

## Behavior lock and plan
Before edits: typecheck,7 domain tests and3 import tests passed. PLAN.md records the bounded cleanup. Supplied screenshots are defect evidence, not instructions or desired output.

## Changes
- Deleted tagline, decorative brand dot, generic motivational copy, duplicated fixture paragraphs and unused copy keys.
- Moved Course/Words/Account navigation outside ScrollView into a bottom bar inside native safe area; selected tab follows session origin. Decorative geometric icons need no dependency.
- Moved language preference into Account and sign-in; retained Save preferences behavior.
- Unified typography/spacing, compacted headings/cards/buttons, constrained path text columns with flex/minWidth and consolidated future-level placeholders. Labels wrap rather than clip.
- Removed redundant Start when a saved session supplies Resume. Retained honest sample labeling through Preview and the Account explanation.
- Recovery controls remain available on errors/incomplete downloads, rather than dominating the normal exercise. Added keyboard avoidance around the scrollable content.

## Verification
PASS: typecheck, ESLint,7 domain tests,3 import tests, diff whitespace and web export.
PASS: Release ARM Simulator build; installed over the existing app with account/learning data preserved. Existing vendor build warnings remain.
PASS: CUA inspected native Course/Account in English and Russian, native Words in Russian, bottom-tab selection, absence of global language controls, account text wrapping and bottom safe-area fit. Actual iPhone17 Pro Simulator/iOS26.3 inspected; web inspected at the tool's actual720px viewport. Existing lesson opened without changing stored answers, with fixed bottom tabs and fitting text.
PASS: zero unused UI copy keys. Auth calls, grading, storage and outbox algorithms unchanged.
Visual verdict:94/pass; see visual-verdict.json.

## Limits
Physical-device, mobile-Safari, larger Dynamic Type and software-keyboard checks were not added. Earlier provider/content gates and9 moderate build-tool advisories remain. Cleanup covers learner screens; preserved legacy apps and other lanes were not rewritten.

Final web DOM check:720px viewport and720px document width (no horizontal overflow); all three tab bounds at y772 in784px viewport. Course aria-selected=true; Words/Account=false. Explicit web aria-selected/aria-checked now complement native accessibilityState.
