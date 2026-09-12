# Local fixture API (E1 feasibility only)

Supabase JS v2; URL `http://127.0.0.1:55431`. Read local anon key from `supabase status`; never ship service-role keys. Email signup/login/recovery use Supabase Auth (`signUp`, `signInWithPassword`, `resetPasswordForEmail`, recovery `updateUser`). Confirmation and recovery emails appear in local inbox `http://127.0.0.1:55434`. Redirect allowlist includes localhost/127.0.0.1:8081. Confirm email before login. RLS requires a current authenticated user.

```ts
supabase.rpc('schema_readiness')
// {ready:true,schemaVersion:'fixture-e1-v1',fixtureOnly:true,schedulerIntegrated:false}
supabase.rpc('begin_session', {p_source_language:'en', p_timezone:'Europe/Warsaw', p_kind:'lesson'})
// ActiveSessionBundle (CONTRACTS-v0), only fixture.lesson.01. Immutable server copy.
// sourceLanguage en|ru, timezone validated IANA, empty newWordReservations.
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
