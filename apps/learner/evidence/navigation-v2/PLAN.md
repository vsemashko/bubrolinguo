# Navigation refinement

Target: existing learner web/iPhone app, inspired by Duolingo's documented path and unit-header pattern. Preserve original branding and Course/Words/Account destinations; no copied mascot artwork, invented currencies/streaks, extra unfinished feature tabs or new lesson content.

Current-screen review (captured in CUA this turn): Course is a vertical record list with detached CTA; sparse diagram-like navigation does not emphasize the active lesson. Bottom tabs work but handmade icons are weak. Global tabs remain during questions and invite accidental context switching.

Implement: prominent unit banner with inline course overview; staggered tappable lesson nodes, explicit current/locked states; recognizable existing Expo icon-library assets; stronger bottom-tab selection; dedicated lesson back control and no global tabs during lessons. Back/resume must retain submitted answers and outbox. Language stays in Account/sign-in. Revisit Words entry to feel like a first-class practice destination without pretending the final catalogue exists.

Baseline: typecheck +7 domain +3 import tests PASS. Scope App.tsx/copy.ts and a bounded navigation UI component/helper if useful. The icon library already exists in the pinned Expo dependency tree; declare that same version directly instead of adding a new library or importing through a private nested node_modules path.

Verify: web and native screenshots; tab and inline overview interactions; locked-node behavior; question -> back -> resume retains answer; narrow Russian layout; lint/typecheck/tests/export/iOS build. Full reference screenshot is Duolingo's public unit/path example, used for navigation patterns only: https://blog.duolingo.com/how-to-review-lessons-on-duolingo/ .
