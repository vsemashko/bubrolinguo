# Local fixture API (E1 feasibility only)

Supabase JS v2; URL `http://127.0.0.1:55431`. Read local anon key from `supabase status`; never ship service-role keys. Email signup/login/recovery use Supabase Auth (`signUp`, `signInWithPassword`, `resetPasswordForEmail`, recovery `updateUser`). Confirmation and recovery emails appear in local inbox `http://127.0.0.1:55434`. Redirect allowlist includes localhost/127.0.0.1:8081. Confirm email before login. RLS requires a current authenticated user.

```ts
supabase.rpc('schema_readiness')
// {ready:true,schemaVersion:'fixture-e1-v1',fixtureOnly:true,schedulerIntegrated:false}
supabase.rpc('begin_session', {p_source_language:'en', p_timezone:'Europe/Warsaw', p_kind:'lesson'})
// ActiveSessionBundle (CONTRACTS-v0), only fixture.lesson.01. Immutable server copy.
// sourceLanguage en|ru, timezone validated IANA, empty newWordReservations.
supabase.rpc('list_practice_mistakes')
// [{mistakeId:string, exerciseId:string, contentVersion:string,
//   sourceSessionId:UUID, lastWrongAt:ISO UTC, exercise:Exercise}]
supabase.rpc('begin_practice_session', {p_source_language:'en', p_timezone:'Europe/Warsaw', p_limit:10})
// Canonical ActiveSessionBundle, kind:'practice', lessonId:null,
// contentVersion:'practice-v1', 1..20 actual previously missed exercises,
// practiceSources:[{exerciseId:string, mistakeId:string}].
supabase.rpc('complete_session', {p_event: completionEvent})
// {eventId,sessionId,bundleId,accountId,receivedAt,score,total:3,
//   lessonId:'fixture.lesson.01',nextLessonId:'fixture.lesson.02',fixtureOnly:true,
//   results:[{attemptId,exerciseId,correct,canonical, effectiveOccurredAt}]}
supabase.from('lesson_progress').select('*')
// account_id, lesson_id, completed_at, completion_count (fixture only), best_score
supabase.from('completions').select('event_id,session_id,acknowledgement')
```

CompletionEvent exactly: `{eventId:UUID,accountId:UUID,sessionId:UUID,bundleId:UUID,contentVersion:'fixture-e1-v1',kind:'completion',attempts:[{attemptId:UUID,exerciseId,sequence:1..N,response:string,occurredAt:ISO UTC,hintUsed:boolean,revealed:boolean}],completedAt:ISO UTC}`. Each required exercise must appear; corrections allowed, first attempt per exercise scores. No client score/correctness fields accepted. Listening response requires `playbackConfirmed:true` on that attempt, set only after actual media playback ends; backend can enforce assertion only, browser/device evidence remains a separate gate. No selfRating in this fixture.

Exactly three exercises: `fixture.typed.greeting` (typed cześć), `fixture.choice.house` (choice option `house`), `fixture.listening.tone` (listening/choice option `tone`). Bundle carries full answers, bilingual prompts/explanations/options and synthetic WAV media (playback test only, not Polish pronunciation). UI must use received bundle contents rather than duplicate this fixture.

An identical JSON payload retry returns the stored acknowledgement. Object-key order is irrelevant; array order and values are significant. Changed payload for an accepted event or session errors `23505`. Concurrent submissions serialize per authenticated account. Forged account, unavailable bundle/exercise, missing exercises, noncontiguous sequence, duplicate attempt IDs, wrong response shape, unknown option IDs, unconfirmed listening, and unrecognized fields reject atomically. RPC errors preserve outbox data. Direct writes to sessions/completions/progress are forbidden; reads are account-scoped. Bundle extension `bundleCanonical` is the exact PostgreSQL JSONB text before `bundleSha256` and `bundleCanonical` are added, identified by `bundleHashEncoding:'postgres-jsonb-v1'`. Client verifies SHA256(bundleCanonical), parses it, then uses that parsed payload with the verified hash. Generic JSON.stringify hashing is not equivalent.

The second lesson is a planned fixture shell identified in the acknowledgement; it has no importable exercises and cannot start. No reviewed lesson, word reservation, scheduler, quota, or assessment acceptance is implemented. E1 runtime/device/auth gates remain BLOCKED until executed with recorded evidence.

`p_kind` defaults to `lesson`; `words` returns the same three engineering playback/answer fixtures as a word-session persistence shell with `kind:words`, null lessonId, empty reservations and no course credit/nextLessonId on completion. It introduces no real words and performs no scheduling or budget allocation.

`update_preferences({p_source_language:'en'|'ru',p_new_words_per_day:0..50,p_timezone:IANA})` returns the account_settings row. p_timezone defaults UTC and only initializes a previously absent row; existing timezone is preserved. Pass device timezone on initial settings save. Source language and limit are persisted; the limit has no allocator in this fixture. Active bundles retain their pinned language. Direct settings writes forbidden.

Correction retries have no artificial per-session attempt-count ceiling. Every required exercise must appear, every attempt is validated, each response remains limited to 1,000 characters, and the first answer per exercise determines score. All accepted attempts are retained. Infrastructure still has finite request-size and execution-time limits; those ceilings have not been qualified for E1, so this is not an unlimited-payload claim. Chunked upload/reassembly is outside E1. On transport failure, preserve the same immutable outbox event for retry.

Practice uses server-graded wrong attempts from completed `lesson` and `words` sessions only. A wrong answer followed by a correction in the original session remains pending. For each `(contentVersion, exerciseId)`, the most recent wrong attempt is selected by server completion receipt time, attempt array position, session ID, and attempt ID before reviewed tokens are removed; old misses cannot reappear after clearing a newer miss. `mistakeId` is an opaque token identifying the source session and wrong attempt. `lastWrongAt` is the server receipt time, not the client clock. No pending mistakes returns `[]`; beginning practice then errors `22023` with `No pending mistakes`. Limit must be an integer from 1 through 20 (default 10).

Practice bundles copy exercises and media from their immutable source sessions. Exercise IDs are namespaced runtime IDs (`practice.` plus a token digest), so equal original IDs from different content versions remain distinct. `practiceSources` maps these runtime IDs to the exact reviewed source tokens. Media IDs are namespaced and exercise references remapped; original local URIs, bytes, hashes, and source content versions remain pinned. Equal-URI media are deduplicated only when byte length and hash agree; conflicting source URIs reject explicitly. Practice accepts the same completion event and returns the same acknowledgement shape with `kind:'practice'`, null lesson/nextLesson IDs, and no course progress credit. Only the last submitted, server-graded answer for each practice exercise can acknowledge its source token: wrong then correct resolves it; correct then wrong does not. An old practice bundle cannot clear a newer original mistake. Identical completion retries preserve the acknowledgement and create no duplicate review. Review acknowledgements allow account-scoped reads through RLS and deny all direct client writes.
