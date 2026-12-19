# Practice and account navigation

User direction: Account moves to top-right; third bottom tab becomes Practice for repeating mistakes. Preserve Course/Words destinations and current styling.

Implement real mistake review: derive pending mistakes from authenticated, server-graded completed lesson/word sessions; reuse pinned exercises/media in a practice bundle. Correct Practice answers resolve only the source mistake, never award course completion. Wrong-then-correct during the original lesson still provides a later practice opportunity. A newer mistake cannot be cleared by an older review.

Keep a separate local Practice slot so learning data/outbox cannot be overwritten. Existing learning storage keys remain unchanged; new slot is account-bound. Sync both queues idempotently. Empty/loading/error states must not pretend a zero count on fetch failure. Unfinished/unsynced session mistakes appear once completed and synced; state that scope in the UI.

Ownership: root apps/learner and packages/content-contracts; bounded native helper owns supabase forward migration/tests. No DB reset, global publication, dependencies or external AI calls. Budget before dispatch: Codex45%, refreshed Ollama5.45%.

Verification: baseline typecheck+7domain+3import tests; slot migration/isolation guards; server latest-mistake, correct/incorrect/retry/dedup/stale-review/RLS/no-course-credit tests; web and Simulator profile/tab/Practice/back/resume flow; preserve current lesson while completing Practice.
