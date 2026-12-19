# Design-system handoff — 2026-09-12

Version: @bubrolinguo/design-system0.1.0 candidate. Worktree /Users/vsemashko/.codex/worktrees/74d9/bubrolinguo. No commit, merge, public deployment or root/learner/mascot edits. Candidate hashes: evidence/candidate-files.json.

User direction: warm initial screenshot, familiar Duolingo-like continuous expanded route, fewer decorative layers. All short lesson blocks visible by scrolling; questions inside sessions. Book idea retained for future stories/chapter transitions. No new user selection needed for this explicitly requested implementation; final style remains open to feedback. Earlier concepts and preferences: exploration-history.md.

## Output
- packages/design-system/src: semantic tokens, AppText/DSProvider, Button/Field/Choice/Matching/Feedback/Progress/WordCard/Dialog/MascotStage, CoursePath and view-model guard.
- apps/design-system-preview: actual Expo/RN gallery, course/lesson/Words/account states, RU/EN and text-scale tools. Local URL http://127.0.0.1:8094/; Демо opens gallery.
- docs/design/system/tokens-and-usage.md and primitives-api.md: tokens/API/state matrix, mascot boundary.
- integration-proposal.diff: exact additive learner dependency proposal, unapplied. Root wildcards already cover new packages/apps; no registration change needed. App owner updates its lockfile after integration, not this lane.

## Evidence
PASS: strict TS, ESLint,5/5 tests, actual web interaction/responsive checks at390/320/desktop, scale2, keyboard dialog/return, semantic DOM attrs, independent visual92/PASS and both source fixes rechecked. Web and iOS Hermes bundle exports pass.
BLOCKED/unverified: installed native preview/physical iPhone, VoiceOver/OS scaling, native animation playback, Safari/Firefox. Browser preview and iOS bundle are not native acceptance. Actual simulator contains only app-owner learner app; it was preserved.
Detailed checks/screenshots: evidence/verification.md, evidence/independent-review.md and apps/design-system-preview/design-qa.md. Local asset is unchanged Teodor v2 opaque draft, not final brand/art approval. No fixture claims of500-word integration.

Final live usage check: Codex 55%, Ollama $16.35/$300 (5.45%). No Ollama payloads, purchases or reset credits used. Initial pre-existing .omx remains untouched. Source code is uncommitted in this isolated worktree.

## App-owner integration
Consume package through dependency proposal and map real content contracts0.1.0 to PathChapter/PathLesson. Supply completion/unlock state and callbacks; do not copy fixture answer branches/history. Preserve planned-chapter guard. Native host owns safe areas and domain/account lifecycle; preview demonstrates an iOS SafeAreaView boundary. Keep explicit ARIA aliases for installed RNweb. Choice evaluated states require localized statusLabel. Mascot caller owns event deduplication/interruption/visibility and canonical format adapter, passes active=false offscreen/background and static fallback; completion never gates progress. Encourage remains unaccepted reaction extension; use original contract reactions.

## Next
Review the runnable simplified path; integrate approved view models/assets through app owner, then install a separate native preview or test integrated learner on simulator and physical iPhone. No root runtime additions proposed beyond this local package. No communications sent to other user tasks.
