# Practice implementation evidence

## Result and scope
Account moved from the bottom bar to an accessible44px top-right shortcut. Bottom navigation is Course / Words / Practice. The Account shortcut preserves the previous main destination and toggles back to it. Practice repeats actual missed exercises from completed, server-synced lesson/word sessions.

Changed: learner App, shared Button, PracticeOverview, account-bound session-slots/storage adapters, copy, content Bundle extension, migration004 and its SQL/API tests. No dependency or paid-service addition; no reset or original-checkout write.

## Executed verification
- PASS: typecheck, scoped learner ESLint,7 domain tests +7 learner tests.
- PASS:83 SQL tests, schema lint and existing35 real local provider checks (builder and independent evaluator evidence in supabase/tests and INDEPENDENT-REVIEW.md).
- PASS:5 independent simulated source-function probes for bidirectional navigation during download, both outbox acknowledgements, one-slot failure isolation, and stale acknowledgement rejection. These are control-flow/CAS simulations, not device tests.
- PASS: actual web flow loaded1 historical wrong exercise, started Practice while a Course session stayed saved, submitted a wrong Practice answer, returned to Course and confirmed its original correct answer was unchanged. Browser reload preserved both slots. Practice resumed its own wrong answer, accepted correction and synced; queue became empty. No course advancement is awarded by the Practice RPC.
- PASS: top-right Account and Practice tab rendered on web and iPhone17 Pro Simulator/iOS26.3; English/Russian copy and Account-return behavior inspected. Native Practice downloaded a real canonical one-exercise bundle and persisted a corrected answer with spelling feedback.
- PASS: native app terminated and relaunched. Read-only SQLite inspection showed two separate records for the same account: learning revision19 with0 answers, Practice revision2 with1 answer and pending feedback. See native-storage.json; no raw credentials or answers recorded there.
- BLOCKED: final native UI reinspection after restart because the Mac locked. User was asked to unlock. Do not equate the SQLite proof with a completed post-restart visual check or native Practice completion/sync test.
- PASS: Release ARM Simulator build and web export. Existing vendor/Node module-type warnings remain; root-wide Turbo lint has a pre-existing packageManager configuration blocker (scoped learner lint passes).

## Review corrections
Independent reviewer found two reproducible races: download followed by navigation could show the wrong slot, and delayed sync could overwrite a newer session. Navigation revision guards preserve the chosen destination; every persist now uses the initiating snapshot's expected revision. UI generation guards also prevent old account/session feedback updates. Independent recheck PASS.

## Limits
Mistakes from unfinished/unsynced original sessions appear after completion/sync. Practice holds up to10 source exercises per session (backend limit20). Shared word scheduling, full curriculum/media review, real Google/physical-iPhone gates and production-scale history performance remain separate. Practice data is real local Supabase data; current exercise content remains labeled engineering samples.
