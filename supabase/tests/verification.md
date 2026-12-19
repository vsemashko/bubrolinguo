# Backend verification — 2026-09-12

Project `bubrolinguo-learner-7550`, Supabase CLI 2.117.0, Docker engine 29.3.1, PostgreSQL image 17.6.1.167. No remote project or external SMTP used.

| Check | Actual result |
| --- | --- |
| Fresh local schema creation and deterministic fixture seed | PASS |
| Final pgTAP rerun (`local.sh test`) | PASS — 36 assertions, entire fixture transaction rolled back |
| Real provider acceptance (`provider-test.py`) | PASS — 35 assertions, see provider-result.json |
| Identical REST payload concurrency | PASS — eight clients received same stored acknowledgement, progress incremented once |
| Contradictory payload concurrency | PASS — one 200, one 409, progress incremented once |
| Local Auth signup, email confirmation, login, recovery, password replacement | PASS — local Mailpit messages and real Auth endpoints; old password denied |
| Owner RLS and forged account/session/progress denial | PASS |
| Persisted preferences, valid range, fixed initial timezone | PASS |
| Word fixture shell completion without course credit | PASS |
| Final database lint (`local.sh lint`) | PASS — zero issues at warning threshold |
| Python script compilation, bash syntax, diff whitespace | PASS |

The initial lint found an unnecessary loop variable and implicit initializer casts. These were corrected in the migration and running functions, then database lint and all 24 SQL assertions were rerun successfully. No data reset followed the final provider test. The ordered migration chain includes the same corrected definitions.

**BLOCKED / not proven here:** real browser/native audio playback, offline cache/outbox recovery and account-switch races, storage eviction, revoked-session synchronization, physical device and Simulator, external email delivery, OAuth credentials, reviewed content, word-budget concurrency, scheduler/review replay, and human/pedagogical acceptance. Listening test payloads assert playback completion; this is server validation coverage, not audio-device evidence. The word session contains the same labeled engineering fixtures and no new word allocator or scheduler.

## Forward corrections after independent evaluation

Applied `20260912000200_preserve_completion_retries.sql` and `20260912000300_align_trailing_punctuation.sql` using **`supabase db push --local`**, without resetting the database or altering stored user progress. The former removes the artificial 100-attempt ceiling; the latter trims residual whitespace after sentence-punctuation removal (`czesc !` → correct for `cześć`).

Final SQL run: **36/36 PASS**. New assertions verify 101 attempts receive 101 results and are stored unchanged; the first wrong answer still scores wrong after 98 subsequent correct retries; identical re-delivery returns the same acknowledgement and does not increment progress twice; malformed response length, sequence and fields at attempt 101 reject the entire event atomically. Existing account isolation and forged/missing-response checks remain in the suite. Final database lint: **zero issues**. The 35 real-provider assertions above are the earlier recorded baseline and were not rerun for these bounded SQL corrections.

No unbounded-upload claim: finite infrastructure payload/time ceilings remain unqualified, and chunked upload/reassembly is outside E1.
