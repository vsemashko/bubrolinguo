# Verification — warm path 0.1.0 candidate

2026-09-12, local isolated design-system worktree 74d9. All preview data are fixtures. Candidate hashes: candidate-files.json. Runtime: Node24.9.0, Expo55.0.31, React19.2.0, RN0.83.10, RNweb0.21.2, TypeScript5.9.3. Existing dependencies reused without installation; no root/learner/mascot source edited.

## PASS — deterministic/local compilation
- TypeScript strict, all package components and preview App: exit0.
- ESLint recommended + TypeScript recommended, owned source: exit0. Metro static image require has one explicit justified lint exception.
- Node tests:5/5. Enabled semantic text >=4.5:1, focus>=3:1; all chapters/lessons flatten in order; locked/planned guard including stale current item in planned chapter; empty input yields empty route.
- Expo web export and iOS Hermes JS export: exit0; export-final.log. Direct Ionicons import removed unused font families; web JS about541KB before gzip. Draft source portrait1.9MB is unchanged and intentionally not optimized by this lane.

## PASS — actual browser UI, main agent
Codex in-app browser; screenshots are actual Expo RN-web renders, not ImageGen images. Main path capture390×844; narrow320×740; large text stress320×740 scale2; desktop1280×900 EN. See PNGs in this folder.

- Single scrollable course path: four full/partial nodes above fold depending width; scroll reached second planned topic and final planned lessons with no expand action. `path-scrolled.png`.
- Planned and locked nodes expose disabled and do not open through presentation guard. Current node opens a dialog; start opens a scripted choice exercise; return preserves fixture path.
- Keyboard Tab moves within web modal; Escape closes and returns focus to the course node. Visible focus ring captured in lesson/account state.
- Scripted wrong answer shows textual correction and shape/icon, not red alone. `lesson-error.png` predates added visible status caption; final gallery DOM verified labels Dziękuję. Верно / Proszę. Нужен другой ответ.
- Words independently opens from nav, search zzzz gives explicit empty state; reveal card initially hides dom then exposes it; self-rating Good/Хорошо selection sets actual aria-checked=true. `words-recall.png`.
- Account offline presentation explicitly labels itself a demonstration, keeps saved-local text separate from sync. `account-offline.png`. No actual storage/network operation asserted.
- Gallery error field sets actual aria-invalid=true, busy button sets aria-busy=true; selected tab actual aria-selected true/false; progress numeric attributes present. Legacy accessibilityState did not map correctly on installed RNweb and was repaired with explicit standard ARIA aliases.
- 320px normal document.scrollWidth=320; visible course button hit regions78×78; nav targets≈97×66; demo settings≈53×48. `narrow-normal.png`.
- 320px scale2: reflowed full-width nav rows304px, no text collisions; chapter typography uses compact variant, route remains scrollable. `narrow-text2-final.png` replaces failed narrow-text2.png. This is preview scale stress, NOT OS Dynamic Type proof.
- English desktop layout renders sidebar/path/right supporting area, no overlap. `desktop-en.png`.
- Reduced-motion checkbox toggles; current supplied art is static. Actual animated-media fallback/playback is not demonstrated because no canonical animation is integrated.
- Final desktop browser console error/warn query returned [].

## Independent Codex review
Independent-render-review evaluated source + source/mock/render images: visual92/PASS, route/model and presentation boundary PASS. Initial P2 missing status labels and native safe-area wrapper were corrected and independently rechecked in source. Detailed limitations in independent-review.md. This review did not independently run browser interactions; above browser evidence belongs to main agent.

## BLOCKED / remaining integration gates
- Native app runtime, iPhone/physical device, VoiceOver, actual Dynamic Type, native modal focus and real OS reduced-motion are NOT verified. iOS bundle success is compilation only.
- Simulator is available (iPhone17Pro/iOS26.3) but contains app-owner learner.dev only; this preview has no separately installed native host. No replacement/alteration of app-owner app performed.
- Canonical full-body/animated mascot export from separate lanes, actual native/web animation adapter and interruption tests remain integration work. Current portrait is a draft.
- Full learner auth/grading/offline/sync and accepted500-word/course data are outside this presentation package and not certified.
- Cross-engine Safari/Firefox acceptance and physical-device performance are not established by one Chromium in-app browser run. No frame-rate or production performance claim.
