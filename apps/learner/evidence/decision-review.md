# Independent native decision review

**Verdict: PASS to begin bounded feasibility only.** This is an independent specification review and scheduler reproduction, not an MVP, security, pedagogical, provider, browser, Simulator, or physical-device acceptance result. Reviewed 2026-09-12 using native Codex; no subagents, Ollama, purchases, or product-code edits.

## Scope and evidence

Freshly read ADR-001, scheduler-oracles.json, CONTRACTS-v0.md and handshake-v0.json, including corrections made during review. Independently executed the installed `/tmp/bubrolinguo-scheduler-probe/node_modules/ts-fsrs` package with `ASDF_NODEJS_VERSION=24.9.0 node`; actual versions were Node v24.9.0 and ts-fsrs 5.4.2. Passed the entire declared parameter object into `fsrs`, started with `createEmptyCard`, and deep-compared each serialized `next(...).card` against every field of the four frozen oracle cards.

| Case | Independent result |
| --- | --- |
| Initial Good, Sep 12 10:00 UTC | Exact match: Learning, due 10:10 |
| Good, Sep 12 10:10 | Exact match: Review, due Sep 14 10:10, 2 days |
| Overdue Good, Sep 15 10:10 | Exact match: Review, due Sep 29 10:10, 14 days |
| Early Again, Sep 16 10:10 | Exact match: Relearning, due 10:20 |

This verifies pinned numerical behavior, including stability, difficulty, counters and timestamps. It does not verify an application wrapper that has not been built.

## Calibration

- **Rejected deliberately broken 7/10 pass:** a `>=7` candidate passes seven; the specified `>=8` reference rejects seven. Accepted eight correct first answers with implemented, authorized targets. Rejected planned and unauthorized targets.
- **Rejected deliberately broken recognition → Good:** invoking ts-fsrs Good creates a Learning card immediately. The eligible-evidence rule must suppress that invocation. A review-local guard leaves the card absent after 100 recognition successes. This is reference behavior, not a claim that product enforcement exists.
- **Accepted corrected assessment scope:** ten unique reviewed questions from implemented assessed lessons; eight qualifying first answers; unlocks limited to assessed lessons and their immediate successor when implemented. Seven, hints/reveals, fixture questions, planned targets and nonadjacent targets cannot earn the corresponding acceptance. Existing progress survives later failure; passing does not mark lessons completed.

## Findings by boundary

**Assessment — corrected during review.** Initially the contract could not represent exercise review status, lesson implementation status, or assessed scope, and the ADR contradicted the contract's next-lesson unlock. The current artifacts add `Exercise.status`, `Lesson.implementationStatus`, `assessedLessonIds` and `nextLessonId`; both now permit the same bounded successor. The fixture exercise now explicitly has fixture status. These changes resolve the pre-implementation blockers. Interpret immediate successor as the next lesson in course order; a planned next lesson must not be skipped to unlock a later one.

**Normalization — coherent.** The revised rule is directional: missing Polish marks may be tolerated only for a Polish target, while incorrect supplied marked characters fail. Nine review-local executable checks passed, including `czesc` for `cześć`, rejection of `częsć`, `l` for `ł`, rejection of the reverse substitution, non-Polish isolation, and decomposed Unicode. Earlier checks also preserve internal punctuation and reject a wrong phrase. The initial simple fold-both-sides interpretation is superseded and must not be implemented. Compare against authored canonical/accepted variants separately and return canonical spelling feedback.

**Scheduler — coherent with a required domain guard.** Correct choice, matching, letters and hinted exposure cannot graduate recall cards. Explicit self-report remains separately labeled. Early success must retain the entire previous card, while eligible early failure can reschedule. Select the first eligible attempt per key/session by sequence before replay. Regression tests must cover the recognition-failure exception on an existing card and correction retries; raw ts-fsrs cannot enforce these product rules.

**Timezones and allowance — feasible, not concurrency-tested.** Independently checked Warsaw midnight boundaries with Node Intl: the stated September bucket is 24 hours, March 29 is 23, and October 25 is 25. Reservations now appear in the account-bound immutable bundle. The atomic cap, cross-pack deduplication, abandoned allocation and original-day accounting are consistent. During feasibility, define the transition bucket end explicitly: retain the existing start boundary and choose the first new-zone midnight strictly after it; record the actual interval even when a timezone-switch bucket is not 23/24/25 hours. Test a concurrent 7+7 allocation at cap ten and changes in both timezone directions.

**Idempotency and delayed delivery — coherent at specification level.** Account/event and account/session uniqueness, payload conflict rejection, authoritative bundle validation and transactional acknowledgement prevent duplicate completion. `issuedAt` now explicitly supplies the lower timestamp bound. Persist the first acceptance's `receivedAt` and derived effective timestamps; retries must reuse them. Sort eligible immutable events deterministically and rebuild after late arrivals. Pin a deterministic derived ReviewEvent ID and payload canonicalization before writing the replay/acknowledgement implementation. Actual race, rollback and crash tests remain necessary.

**Offline/account isolation — coherent at specification level.** Account namespaces, current-identity checks at sync, cross-tab clearing, retained failed-auth outboxes and no account data in service-worker caches define suitable boundaries. Asset hashes and reopen checks prevent stale offline-ready claims. The sample is an expressly partial engineering fixture, not a complete downloadable session or reviewed media release. Browser storage eviction, account-switch races, native encryption and device behavior are unverified.

## Gate limits

Proceed with bounded validators, domain tests, persistence/provider spikes and platform feasibility. Keep actual provider, offline runtime, browser/device, full-content and human review gates separate. No remaining specification contradiction blocks that scope. The implementation details and tests identified above must be completed before claiming their corresponding behavior works.

Final reviewed input SHA-256 values:

```text
ADR-001.md          8f3a9f71cc5bafffcbd40a96b14204f460fa1bb2337919db58b955b520452e47
scheduler-oracles   e7e64749b52187e88fc19a9407810858b563830ea185cc0d41121a5f74613063
CONTRACTS-v0.md     ee6851fc3fdccb2bf59429874fb7bbe80592f3a6fdf809c4cec5e175ad5c3ca4
handshake-v0.json   69e53657146b792a3dd711cbdba9308c183587a8a503f90aa89bdf0214581b9f
```
