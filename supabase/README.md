# Disposable Supabase E1 fixture

A bounded real-provider backend for lesson and word-session persistence feasibility. Project ID is **bubrolinguo-learner-7550**. It is separate from legacy or remote projects. No custom microservice, cloud deployment, scheduler integration, actual word allocation, or reviewed learning content is included.

## Setup and repeatable verification

Requires Docker engine, Node 24.24.0, Python 3 and the repository's pinned Supabase CLI **2.117.0**. Run from the repository:

```sh
supabase/scripts/local.sh start
supabase/scripts/local.sh reset
supabase/scripts/local.sh test
supabase/scripts/local.sh lint
python3 supabase/scripts/provider-test.py
```

`reset` destroys data only in this disposable local database. The wrapper rejects another project ID, a remote link marker, unpinned CLI versions, extra arguments and unknown commands. It never forwards a remote project/ref/database URL. Do not use unscoped legacy scripts. Docker/socket and loopback access may require execution permission in a sandbox.

Ports checked unused before first startup: API 55431, database 55432, Studio 55433, Mailpit 55434; shadow database 55430 is reserved for this project. Obtain the **anon/publishable** key via `supabase/scripts/local.sh status`; never copy its secret/service-role key into the application or evidence. Mail stays in the local Mailpit inbox. Real external delivery/SMTP is not validated.

`fixture.json` is the shared deterministic seed source. `generate-seed.py` checks its tone's byte count/SHA256 and produces `seed.sql`. `generate-fixture.py` can intentionally reconstruct the original engineering fixture and the 0.3 second 440 Hz WAV. Copy `fixture-tone.wav` into the app's public `/media/fixture-tone.wav`; the app must verify the manifest hash and observe completed audio playback. The tone is explicitly not a pronunciation recording.

The app should use [API.md](API.md), initialize email Auth with the anon key, confirm local email before login, and send the immutable persisted completion event to the RPC. The server independently authenticates account ownership, validates all exercises, grades pinned answers and commits acknowledgement/progress atomically. Canonical bundle extension supports exact SHA256 verification without reimplementing PostgreSQL JSONB serialization. User tokens/answers never belong in shared public caches.

## Acceptance evidence and limits

- `tests/fixture_e1.sql`: rollback-only pgTAP assertions for directional Polish grading, permission denial, malformed/forged attempts, required exercises, atomic rejection, score, idempotency, conflicting payloads and cross-account isolation.
- `scripts/provider-test.py`: actual local Auth signups, Mailpit confirmations, password login/recovery/change; REST and RLS; eight concurrent identical completions; two conflicting concurrent completions; authoritative score, schema/bundle hash; preferences limits/timezone preservation; word-session completion without course credit. Uses no service-role auth, prints no credentials, and saves its check names to `tests/provider-result.json`. Its playback confirmation is an explicit test assertion, not evidence of a browser playing sound.
- All attempts are retained in the immutable completion payload and acknowledgement; first attempt per exercise scores. The fixture has no reviews projection or FSRS scheduling. Word-session shell introduces no actual words and allocates no daily budget. Preference limits are stored only.
- Backend persistence is real. Local web/native offline outbox, crash recovery, quota/eviction, cross-tab identity switching, microphone/audio-device behavior, physical iPhone, external SMTP, OAuth credentials, production content and human/pedagogical review are separate E1 gates. These cannot be inferred from these SQL/provider tests.
- The next fixture shell is labeled planned and has no runnable exercises; its acknowledgement identifier is not acceptance of an implemented next lesson.

Configuration and privileged function boundaries follow the official [Supabase CLI configuration](https://supabase.com/docs/guides/local-development/cli/config) and [database function documentation](https://supabase.com/docs/guides/database/functions), inspected 2026-09-12.
