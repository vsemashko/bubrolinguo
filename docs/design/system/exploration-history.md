# Design system handoff — 2026-09-12

Status: visual direction selection pending; implementation not started.
Worktree: /Users/vsemashko/.codex/worktrees/74d9/bubrolinguo
Version: design-system/0.1.0-proposal (not released).

## Ownership
Write only packages/design-system/**, docs/design/system/**, apps/design-system-preview/**. Original dirty checkout and app/mascot worktrees are read-only. Root manifests, dependencies, learner app, domain, contracts and backend belong to app owner. No publication or integration/merge performed.

## Baseline and boundaries
Accepted MVP snapshots: /Users/vsemashko/repo/bubrolinguo/.omx/coordination/mvp-2026-09-12/{README,brief,acceptance,decisions}.md.
Current app context: /Users/vsemashko/.codex/worktrees/7550/bubrolinguo/apps/learner and packages/content-contracts/CONTRACTS-v0.md (0.1.0). Expo 55.0.31, React 19.2.0, React Native 0.83.10, RN web 0.21.2; existing @expo/vector-icons 15.1.1.
Mascot context: /Users/vsemashko/.codex/worktrees/5931/bubrolinguo/docs/design/mascots/character-production-contract-v02.md; avatars/v1 manifest is draft, not approved branding. Teodor uses teodor-mostowski-v2.png; never the checkerboard draft. Iris changes and body/animation work remain character-owned.

Presentation-only primitives consume values and callbacks; no grading, auth, scheduling, sync, content imports or learning side effects. Explicit fixture labels; preview is never evidence for the accepted 500-word dataset.

## Planned deliverables after selection
Semantic tokens: color, PL/EN/RU typography, spacing, radii, strokes, elevation, motion.
Primitives: Button, Input, Choice, Matching, Feedback, Progress, WordCard, Dialog, MascotStage; full applicable interaction states.
Expo/RN composition gallery: course path, lesson feedback, Words/flashcards, account/offline/error; mobile and desktop.
Minimum 48pt controls, keyboard focus, text scaling and long RU copy, correct PL diacritics, non-color error explanations, reduced-motion equivalents.
MascotStage reserves layout space and accepts static/animated render inputs; presentation events never gate progression. Map review_due to existing art; encourage remains a proposal mapped to try_again/idle until accepted by app owner.

## Evidence and gates
PASS: accepted baseline and app/mascot contracts inspected; source avatars inspected; existing web shell rendered at http://127.0.0.1:8086/ (read-only context; running shell differs from latest CoursePath.tsx, not treated as current compiled revision).
Initial live budget: Codex 37%; Ollama $16.35/$300 = 5.45%, 2026-09-12 around 18:20 UTC. No cloud Ollama payload sent. Stop >=80% or unknown/stale usage before cloud dispatch.
PENDING: three generated design directions and user selection.
BLOCKED pending implementation: component validation, independent native Codex render/component review, browser accessibility checks, actual iOS runtime tests, physical iPhone testing. Mockup images do not prove any of these.

Next: show three comparable visual directions; user selects one as explicitly requested. Then build in owned paths, propose exact root integration diff to app owner via this file, verify web/native independently and record remaining gates.

## Visual options delivered (display order is authoritative)
1. Тёплый маршрут — /Users/vsemashko/.codex/generated_images/01a096d7-39ac-71b1-995b-951ed47f0e20/exec-6ff74afa-be8c-439f-bba4-9038c8a4e237.png
2. Чернила и бумага — /Users/vsemashko/.codex/generated_images/01a096d7-39ac-71b1-995b-951ed47f0e20/exec-1f0c20f9-f1b4-4ce3-adcb-362da1d74c7c.png
3. Светлая мастерская — /Users/vsemashko/.codex/generated_images/01a096d7-39ac-71b1-995b-951ed47f0e20/exec-432b6fce-9459-48b9-8064-5a0d5f2c5df5.png
Generated sequentially with built-in ImageGen; all three displayed exactly once. Each has course, lesson success, Words recall. Both actual beaver-v2 PNG and current served app screenshot attached to each request. These are brainstorming artifacts; selected visual will be copied into owned project docs before code work.

Mockup caveats for implementation: generated screens include decorative frame borders/shadows that are not app chrome requirements; any new mascot pose/scenery is noncanonical and must use lane-approved assets instead. Example lesson counts, completion and navigation states are illustrative, not runtime facts. Resolve duplicate actions/navigation in active sessions against app owner flow. Use explicit fixture labeling, no baked-in UI copy/assets. Constrain mascot stage and allow content height to grow at text scale rather than copying fixed screenshot geometry. Numeric contrast, keyboard, screen reader, offline behavior and iOS tests are NOT proven by images.

User selection remains required by the user's initial scope before system/preview implementation. No runtime code or dependencies modified. Independent Codex review is scheduled for implemented components/render after fresh quota check, not yet performed.
Post-image batch Ollama live check: unchanged $16.35/$300 (5.45%).

## User feedback — iteration 2
User: none of the first three feels compelling; first and second slightly preferred to third. Follow-up answer explicitly selects more playful character: expressive path, satisfying buttons, lively characters. No visual target selected. Keep warm/ink direction as provisional preference, avoid interpreting this as final token approval.
Next bounded exploration: three independent concepts of the same course home screen (logical 390×844), emphasizing the actual winding path, tactile nodes and integrated mascot invitation. Shared familiar course/Words/account navigation; no lives, economy or new mechanics. Full-body/animated asset production stays with mascot lanes; generated mockup poses cannot become canonical production art.
Quota before image batch: Codex 40%; live Ollama 16.35/300 = 5.45%. No implementation or root changes.

User added during iteration 2: likes the idea of an animated book as well. Preserve this alongside the explicit playful-path preference. No direction chosen yet.

Iteration 2 displayed image order (newest set; numeric selection resolves against this list):
1. Тропа знакомств — /Users/vsemashko/.codex/generated_images/01a096d7-39ac-71b1-995b-951ed47f0e20/exec-4dc9ad02-63ec-4a09-bb4d-4da004e1f369.png
2. Живая книга — /Users/vsemashko/.codex/generated_images/01a096d7-39ac-71b1-995b-951ed47f0e20/exec-7393e978-6017-492f-b1ba-e9a2286d28da.png
3. Книга приключений — /Users/vsemashko/.codex/generated_images/01a096d7-39ac-71b1-995b-951ed47f0e20/exec-8efba9c8-b623-4893-ad7b-4dc8590ffcf6.png
Each is one 390×844 logical course screen, generated sequentially with built-in ImageGen using actual avatar-v2 and earlier warm/ink reference board. All displayed inline exactly once. Static concepts only; animation has not been implemented or tested. Brief/prompt provenance is in this task's three ImageGen calls.

Implementation caveats observed: concept 1 omitted current lesson label (must restore Представьтесь); all concepts enlarged mascot beyond requested slot and added unrequested decorative/printed text; use canonical production assets and explicit authored app copy only. Concept 2 literal page edges consume width, so test 320px/text scaling before adopting; chapter count 1/8 is illustration, not a curriculum contract. Concept 3 hero is large and would push course below fold at large type; constrain/collapse decorative stage, never clip text. Icon contrast and target sizes require numerical verification. No usability/implementation PASS is asserted. Parent will obtain bounded independent native Codex component/render review after selected implementation; book transition must honor reduced motion and never delay learning actions.
Post-iteration-2 Codex live usage: 42%. Ollama post-batch UI refresh timed out and reset the browser kernel; last verified pre-batch value 5.45% is now only historical. No Ollama model requests made. Treat current Ollama usage as unknown until a fresh successful check before any further cloud dispatch. Await user selection; no implementation started.
