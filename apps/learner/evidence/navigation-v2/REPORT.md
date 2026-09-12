# Navigation refinement verification

Reference: Duolingo's official guide https://blog.duolingo.com/how-to-review-lessons-on-duolingo/ and its linked2026 path screenshot, opened and inspected in CUA. Existing learner Course, Words and lesson navigation were captured in this run before and after the change. No reference artwork was copied into product assets.

## Changes
- Replaced record-list course navigation with a staggered path of raised, tappable lesson nodes. Available/review/continue and unavailable states remain tied to existing fixture state.
- Added a functional unit-header disclosure showing the current sample unit and planned levels; no fake navigation to missing content.
- Kept Course/Words/Account bottom navigation, using recognizable Ionicons and a bordered active icon state. Reused existing pinned Expo icon/font libraries; promoted the same versions to direct dependencies and pinned font55.0.8 to prevent npm selecting an SDK57 peer.
- Removed handmade icon geometry and extracted CoursePath UI from App.tsx.
- Gave lessons fixed close/progress controls and hid global tabs while learning. Back returns to the correct origin and preserves persisted session/feedback.
- Clarified Words' action when an unfinished course lesson exists. Existing one-active-session behavior is unchanged, pending the user's separate-sessions preference.
- Kept language controls in Account/sign-in and preserved original branding, no-hearts policy and content boundaries.

## Executed checks
PASS: typecheck, ESLint,7 learning-domain tests,3 import tests, web export and Release ARM iPhone Simulator build.
PASS: web unit overview expands/collapses; locked nodes are disabled; active node starts/resumes a real local fixture session. Submitted czesc, received cześć spelling feedback, exited to path, resumed and verified the same answer/feedback. Global tabs absent inside lesson and restored on the path.
PASS: actual Words action now says Continue saved lesson when the one-session constraint applies; no misleading promise of starting word practice.
PASS: iPhone17 Pro/iOS26.3 captures of English/Russian course path, navigation and focused lesson; native icon fonts loaded. No horizontal label clipping observed. Account language control works; future content remains unavailable. Native back returns to Continue state.
PASS: decorative font glyphs hidden from web/native accessibility tree, named buttons preserved. Small banner text contrast raised from3.51:1 to5.24:1 and inactive tab text from3.12:1 to5.03:1.
Web shell now includes the icon font in its generated precache manifest (~1.2MB complete shell). Existing server bundle/answers/outbox behavior was not changed.

## Limits and open decision
Physical-device and broad browser/accessibility matrices were not rerun. Shared source/backend acceptance, final content and provider gates remain separate. The user was asked whether to permit separate saved Course and Words sessions; no answer had arrived during this navigation pass, so the existing persistence model was preserved. Screenshots were inspected inline through CUA, not claimed as a separate exported audit report.
