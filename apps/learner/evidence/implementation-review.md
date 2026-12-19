# Independent implementation review

**Verdict: PASS for the bounded E1 source/backend skeleton after corrections. Native runtime acceptance: BLOCKED / not established by this review. Full MVP acceptance: not granted.**

Reviewed 2026-09-12 by an independent native Codex evaluator, on `codex/app-skeleton-mvp`. This evaluates app-owned `apps/learner`, `packages/content-contracts`, `packages/learning-domain`, and `supabase`, against the bounded feasibility decision in `decision-review.md`. It does not reinterpret that decision as finished-product approval. No subagents, Ollama, purchases, root changes, database reset, or service shutdown were performed by this evaluator. Product code remained read-only; this report is the evaluator's only file change.

## Independently executed evidence

Tests ran before source diagnosis. Initial results: domain 7/7; learner TypeScript and ESLint passed; pgTAP 24/24; database lint zero schema issues. Initial sandboxed Supabase invocations could not write CLI telemetry; the permitted Docker/escalated reruns succeeded. This was an environment restriction, not a product failure.

After reported fixes:

| Check | Result |
| --- | --- |
| `ASDF_NODEJS_VERSION=24.9.0 npm run test --workspace @bubrolinguo/learning-domain` | PASS, 7 tests on initial reviewed domain implementation |
| `ASDF_NODEJS_VERSION=24.9.0 npm test --workspace @bubrolinguo/learner` | PASS, 3 new contract regression tests |
| Learner `typecheck` and `lint` | PASS, rerun after client corrections |
| `supabase/scripts/local.sh test` | PASS, final 36 assertions |
| `supabase/scripts/local.sh lint` | PASS, final zero schema issues |
| Real local Auth/REST provider acceptance | PASS, independently reran all 35 assertions |
| Native corrupted-media recovery control flow | PASS using transpiled current implementation and a mock filesystem/fetch; not a device test |

The provider test body was executed in memory with its result-file write omitted. Random disposable `example.invalid` accounts were created in the isolated local Supabase project. It exercised actual signup, confirmation through Mailpit, password login/recovery/replacement, RPC calls, and RLS. Eight simultaneous identical completions returned the same stored acknowledgement and one progress mutation. Concurrent contradictory payloads produced one winner and one conflict. The final SQL rerun independently covers the subsequent backend changes; the 35-check provider run preceded those changes.

## Findings and disposition

**IR-01 — Native repair could never replace an existing corrupt download. RESOLVED in source; device verification pending.** Originally `ensureMedia(media, true)` downloaded only when the target did not exist. A corrupt existing file therefore threw the same error on every repair. An executable control-flow probe reproduced zero fetches and zero writes. The corrected implementation validates the existing bytes, downloads and verifies replacement bytes, writes a staging file, and replaces the corrupt target. An independent mock-filesystem probe now verifies: offline corruption rejects; repair fetches once and replaces bytes; the next offline validation succeeds without another fetch. This does not prove Expo filesystem behavior, interrupted replacement, or physical-device durability.

**IR-02 — Ordinary retries could create an unsynchronizable immutable outbox. RESOLVED for the reproduced boundaries.** The UI accepted unlimited correction attempts while the server rejected more than 100; one earlier response over 1,000 characters also poisoned a later otherwise valid completion. Independent real REST probes returned HTTP 400 `Invalid attempts` for 101 attempts and HTTP 400 `Response too long` for a long earlier answer followed by corrections. Because `start()` resumes an unacknowledged session, these failures also blocked starting a replacement session. The client now rejects oversized input before persistence and caps the text input. Forward migration `20260912000200_preserve_completion_retries.sql` removes the arbitrary attempt-count ceiling without dropping attempt evidence. Final pgTAP checks verify all 101 results, the full unchanged stored event, immutable retry acknowledgement, one progress update, and validation of malformed late attempts. Large-scale payload transport and migration of already malformed development outboxes remain outside this acceptance.

**IR-03 — Malformed bundles passed validation and failed during use. RESOLVED for reproduced defects.** Removing an exercise explanation passed `validateBundle`, then reading its English text threw. Setting `answer.accepted` to `[123]` also passed and caused `s.normalize is not a function` on an incorrect response. The corrected validator rejects these inputs before import, along with invalid kind, status, target language and other tested fields. All three added regression tests passed. This is fixture-contract validation evidence, not exhaustive validation of every future course or media format.

**IR-04 — Client/server trailing-punctuation normalization disagreed. RESOLVED.** For `czesc !` against `cześć`, the client returned correct with spelling feedback, while a direct read-only SQL query returned `czesc ` and false. The server had not trimmed after removing final punctuation. Forward migration `20260912000300_align_trailing_punctuation.sql` aligns this step. The final 36-test SQL run includes the exact reproducer and preserves internal-punctuation rejection.

## Authentication, persistence, and isolation assessment

No confirmed cross-account disclosure or upload defect was found in the reviewed boundaries. Sessions are stored under account IDs in IndexedDB/SQLite, with transactional revision comparison before replacement. A save checks that the bundle account matches the storage namespace. Account changes clear visible session state; generation/identity checks reject stale asynchronous results. Synchronization checks the current authenticated user against the retained bundle and only saves an acknowledgement after a successful matching RPC response. Failed synchronization retains the completion.

Server RLS independently denied B access to A's sessions, completions, progress and settings. RPC tests denied B uploading A's event, including substitution of B's account ID with A's session ID. Anonymous issuance and direct forged progress writes were denied. Database uniqueness, account-scoped advisory locking and immutable-payload comparison support exactly-once acceptance of retries. The final SQL tests confirm transaction failures leave no partial completion.

The service worker is limited to same-origin static shell/media requests; user session records and Auth responses are not written into its caches. Bundle hashing is checked against the canonical payload before import, and media checks use byte counts plus SHA-256. These mechanisms support integrity and offline readiness, but this review did not simulate browser eviction, multi-tab interleavings, disk-full failures, revoked sessions, or every crash boundary. The leader's browser observations are separate evidence, not independent execution claimed here.

## Acceptance limits and changed files

The evaluator changed only `apps/learner/evidence/implementation-review.md`. During review, the implementation owner corrected `App.tsx`, native media recovery, contract validation and tests; the backend owner supplied the two forward migrations and SQL regressions. The principal simplification was removal of an inconsistent retry ceiling while preserving all submitted evidence.

Native Release/Simulator launch, real native audio and offline recovery were still being verified by the implementation owner; a build alone is insufficient for acceptance. External Google OAuth, external email delivery, physical devices, reviewed production content, daily allowance scheduling, integrated scheduler replay, all exercise types, complete A1–B2 delivery and human/pedagogical acceptance remain unproven or explicitly outside E1. Fixture labels and the nonintegrated scheduler boundary must remain visible. This PASS authorizes continuing bounded integration work; it is not a native-platform, production-security, content-quality or finished-MVP sign-off.
