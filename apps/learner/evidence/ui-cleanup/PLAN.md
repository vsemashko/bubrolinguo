# Learner UI cleanup — 2026-09-12

Scope: apps/learner/App.tsx, src/copy.ts, and UI-only helpers if reused. The user's attached screenshots show defects, not a target to reproduce. Preserve learning, auth, per-account storage, pinned bundles, outbox and backend behavior. No changes to other lanes or new dependencies.

Behavior lock before edits: learner:check (typecheck +7 learning-domain tests), learner3 import tests PASS. Existing runtime evidence covers session/retry/offline/account isolation. Repeat tests plus actual rendered navigation, language settings, lesson entry and narrow-screen fit after changes.

1. Dead/redundant presentation: delete tagline, duplicate motivational headings/subtitles, decorative brand dot, repeated fixture paragraphs. Keep a compact Preview identifier and one honest scope explanation in Account/sign-in. Remove unused copy keys.
2. Navigation boundary: keep Course/Words/Account tabs outside scrolling content, pinned at bottom and inside native safe area. Provide selected and accessible tab states including session origin. Language selection belongs in Account and initial sign-in only; use existing persisted preference action.
3. Fit/hierarchy: compact brand/header, smaller readable page headings, consistent16px mobile gutters, shrinkable text columns in all path rows, relaxed wrapping for Russian. Fixed-size path nodes cannot steal text space. Keep full labels, scroll long content vertically, no horizontal clipping. Accommodate the native keyboard without obscuring fields.
4. Remove repetition: one section title, one active lesson action, concise planned labels; use existing primitives. Keep download repair/refresh accessible but visually subordinate to the exercise.
5. Verify: typecheck/lint/domain/import tests, exported web, real web/native screenshots and interaction. Compare against user's requested changes in a persisted visual verdict before another visual edit. Record actual viewport and residual gates rather than infer them. Update the local preview and Simulator artifact; no shared hub write or publishing authorization inferred.
