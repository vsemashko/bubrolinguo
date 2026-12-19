# Independent Practice evaluation

2026-09-12. Scope: Practice mistake review, top-right Account navigation, account-bound session storage, and outbox isolation. Product files were inspected read-only; evaluator writes are limited to this report and temporary probes. No browser/Simulator controls, dependencies, database reset, or service changes were used.

**Verdict: PASS for the reviewed code/backend scope.** Both actionable concurrency defects found during evaluation are repaired and independently rechecked; no unresolved feature defect remains in this lane. Device/UI evidence belongs to the leader's separate CUA lane.

## Independently executed evidence

- `ASDF_NODEJS_VERSION=24.9.0 npm run learner:check`: PASS, learner TypeScript plus 7 learning-domain tests.
- `ASDF_NODEJS_VERSION=24.9.0 npm run test --workspace @bubrolinguo/learner`: PASS, 7 tests covering contracts and storage-slot identities.
- `ASDF_NODEJS_VERSION=24.9.0 npm run lint --workspace @bubrolinguo/learner`: PASS.
- `ASDF_NODEJS_VERSION=24.9.0 node_modules/.bin/supabase test db supabase/tests`: PASS, 3 files / 83 tests (36 baseline + 35 Practice + 12 historical-version tests). Initial sandbox CLI launch crashed; the exact command passed under authorized local escalation. SQL fixtures roll back their transactions.
- `ASDF_NODEJS_VERSION=24.9.0 node_modules/.bin/supabase db lint --local --level warning --fail-on warning`: PASS, no schema errors.
- Root `npm run lint`: BLOCKED by existing Turbo configuration, `Missing packageManager field in package.json`. Scoped learner lint succeeded; this is not a Practice defect.
- Temporary source-extracted control-flow probe: `ASDF_NODEJS_VERSION=24.9.0 node /tmp/bubrolinguo-practice-independent.cjs`. Actual current App `startPractice`, `persist`, and `sync` functions are extracted using the installed TypeScript parser and executed with simulated RPC/storage boundaries. This is simulated control-flow coverage, not browser, IndexedDB, SQLite, or device integration evidence.

## Findings

### P1 — A late sync acknowledgement could overwrite a newer local learning session: FIXED

Reproduction: begin syncing learning session A at revision 3. While `complete_session` awaits, another tab finishes A, starts B, and an auth-triggered `reload` in the original tab loads B at revision 5. The outstanding A response calls `persist({...state.value, acknowledgement})`; `persist` reads the *current* revision 5 while writing captured session A. The save succeeds at revision 6 and replaces unfinished B. The temporary probe reproduces this by advancing the slot inside the deferred RPC boundary; its final state is A/revision 6 instead of B/revision 5.

Relevant code: `apps/learner/App.tsx`, `sync` acknowledgement persistence and `persist` revision selection. The underlying stale-snapshot pattern predates Practice but affected the changed two-outbox path. The fix requires an explicit captured revision at every persistence callsite: sync uses its captured state revision; starts capture before the RPC; submit/next use the rendered stored revision; media repair uses its captured state revision. Storage compare-and-swap now rejects the obsolete write. The recheck injects a concurrent revision change at the same RPC boundary, observes the expected revision conflict, and confirms B/revision 5 is retained. Typecheck, 7 domain tests, 7 learner tests, and scoped learner lint were rerun after this repair.

### P2 — Download completion could enter the wrong slot: FIXED

Original reproduction: start Practice, navigate to Course while its download RPC waits, then resolve the RPC. Practice was saved separately, but `setPage('session')` displayed the learning slot, or a blank session when learning was absent. The fix captures `navigationRevision`, preserves subsequent navigation, and selects the intended slot only when entering the downloaded session. Both learning and Practice paths also recheck account generation after persistence. Source-extracted probes now confirm Course remains selected while Practice is saved separately, and the inverse learning-download/Practice-navigation scenario preserves Practice. Submit/next also guard late transient feedback by account generation and navigation revision.

## Semantics inspected and verified

Mistakes derive from immutable, server-graded results of completed lesson/word sessions. Original wrong-then-correct attempts still create a review opportunity. Ranking chooses the latest wrong source per content version/exercise before filtering reviewed tokens, so older misses do not resurface. Final Practice attempt order determines resolution; stale Practice tokens cannot clear a newer miss. SQL tests exercise both attempt orders, retries, idempotency, stale tokens, multiple historical versions, and overlapping bundles.

Practice copies source exercises and required media, remaps runtime IDs, preserves bytes/hash/URI provenance, and rejects conflicting bytes behind one URI. It has no course progression branch or word reservations. Authenticated RPCs bind account ownership; RLS restricts review reads and forbids direct review writes. The learner calls the documented Supabase RPC API directly; Express APIs are not the runtime path for this feature.

Learning retains its original account storage key and Practice uses an independent validated account key. Both storage implementations reject account/slot mismatch and use transactional revision checks. The simulated normal two-outbox probe acknowledges each slot independently; an injected learning upload failure retains that outbox while Practice still synchronizes. An additional simulated concurrent-reload probe confirms obsolete acknowledgements fail compare-and-swap and preserve newer learning progress. Storage-device behavior itself was not executed in this lane.

Resume handlers clear transient answer state and restore pending feedback only from the selected stored session. `reload` rejects late disk/media results after slot revision changes. Mistake fetches use account generation plus request sequence, preventing old/out-of-order responses from replacing newer state. Practice renders a distinct load failure with retry and only reports an empty bank after a successful empty response.

## Limits

No independent visual/device claim is made. Provider-result files were inspected as builder evidence, not counted as independently rerun provider checks. Root-wide lint remains blocked by baseline workspace configuration. Queue-ranking performance at production history sizes and browser multitab stress remain unqualified.
