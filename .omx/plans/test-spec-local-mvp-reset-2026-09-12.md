# Local MVP acceptance and evaluator contract

Historical test proposal. The active Expo/iPhone/500-word scope is covered by `test-spec-expo-mvp-2026-09-12.md`; do not treat this older plan's platform/content assumptions as accepted requirements.

Status: proposed; no acceptance case below is claimed to pass yet. Companion: `prd-local-mvp-reset-2026-09-12.md`.

## Environment and evidence contract

Every evaluated candidate has a revision/tree fingerprint, lockfile hash, Node/npm versions, OS/architecture, PostgreSQL image digest, schema versions, fixture hash, mock-mode value, browser version, and (for simulator runs) Xcode/runtime/device/UDID. Use isolated test databases and per-run account identifiers. Record UTC timestamps; inject a test clock for due-date/day-boundary cases rather than waiting overnight. Test-clock control must not be exposed in production.

Store stdout/stderr, exit codes, API/server logs, screenshots/traces for UI cases, and narrow database assertions under an identifiable run directory. Redact passwords/tokens and personal data. A failed required prerequisite makes dependent tests BLOCKED, never skipped-as-passed. Static checks, runtime behavior, and language review are distinct evidence categories.

## Mandatory contracts

| ID | Setup/action | Pass criterion | Evaluator |
|---|---|---|---|
| ENV-01 | Fresh checkout and empty isolated local DB; run documented bootstrap | Installs from lockfile without changing it; migrated schema and declared fixture hash exist; web/API ready | Functional |
| ENV-02 | Run bootstrap again after creating learner progress | No duplicate curriculum rows, no erased/modified progress, no migration reapply errors | Functional |
| ENV-03 | Bootstrap second isolated DB | Same schema and curriculum checksum as first; no dependence on developer's DB/env | Functional |
| ENV-04 | Stop DB, then probe readiness and navigate to lessons | Readiness fails; UI offers a recoverable error and no fake data/success | Functional |
| ENV-05 | Intentionally incomplete fixture import | Import rolls back or repair deterministically restores exact fixture; partial content is never accepted as ready | Functional |
| ENV-06 | Point reset at non-local or unmarked DB | Reset refuses before any mutation; normal bootstrap never drops data | Functional |
| ENV-07 | Point bootstrap at a pre-existing DB without migration history | Refuses before mutation and provides preservation/migration guidance; existing data stays unchanged | Functional |
| CI-01 | Run one documented verification command from candidate checkout | Lint/typecheck/unit/integration/build/E2E all run and report separate results; no ignored failures | Functional |
| CI-02 | Remove required fixture or fail a mandatory assertion in disposable copy | Verification exits nonzero and names the failed contract | Functional |
| AUTH-01 | Register, log out, log in, reload | Same account/progress; invalid credentials rejected; no auth secret in public bundle | Functional |
| AUTH-02 | Two users attempt private progress access/mutation | Cross-user access rejected; target user's state unchanged | Functional |
| LEARN-01 | Complete a seeded lesson with known right/wrong answers | Server result matches fixture oracle; feedback and stored state agree; meaningful error explanations shown | Functional + content |
| LEARN-02 | Forge score/XP, unknown exercise IDs, malformed answers | Rejected or graded from valid server-owned data; no inflated totals or partial progress write | Functional |
| LEARN-03 | Duplicate completion via double tap, retry, and concurrent requests | One credit per attempt; exact expected totals; a deliberate new attempt follows the documented repeat-reward policy | Functional |
| LEARN-04 | Interrupt completion response, reconnect, retry, reload | UI does not claim unsaved success; attempt reconciles without duplicate credit | Functional |
| LEARN-05 | Empty lesson, missing lesson, unsupported exercise type | Clear recoverable state; no crash/division by zero/dead-end accepted lesson | Functional |
| LEARN-06 | Finish lesson; log out/in or restart API; open dashboard | Completion, score, and next action persist and agree with DB | Functional |
| REVIEW-01 | Complete lesson introducing fixture vocabulary | Exactly the eligible introduced words enroll once in user's review set | Functional |
| REVIEW-02 | Review fixed set with known ratings; repeat submission | Schedule and XP match declared oracle; retries do not change totals twice | Functional |
| REVIEW-03 | Advance test clock across due date and local-day boundary | Correct due words and daily progress for selected timezone; no accidental UTC/local mismatch | Functional |
| UI-01 | Run learning loop in Chromium and mobile WebKit profile | Real API calls; no mandatory mocks, uncaught app errors, clipped primary controls, or inaccessible main actions | Functional |
| IOS-01 | Run same loop in actual iPhone Simulator Safari | Complete auth/lesson/review/reload; record screenshot evidence, runtime/device and matching candidate revision | Independent product evaluator |
| IOS-02 | Use keyboard, Polish characters, scrolling, audio and orientation | Controls usable, text entry correct, no obscured submit action; audio plays on explicit tap and failure is visible | Independent product evaluator |
| CONTENT-01 | Review every included lesson in selected source languages | Expected answers, accepted variants, explanations, translations and audio approved; zero unresolved correctness findings | Content evaluator + qualified human |
| SCOPE-01 | Inspect every visible MVP navigation/action | Each works and persists as specified; no fake-success settings, unavailable exam/AI paths, or misleading C1-complete claims | Product evaluator |

## Rule decisions to freeze before implementing their tests

Define passing-score/completion semantics, repeat-attempt rewards, review scheduling algorithm, day timezone, lesson-to-vocabulary enrollment, permitted answer normalization/variants, and selected-language coverage. Keep fixed expected examples as test oracles. Builder may propose rules but must not invent them while grading a failure. Simulator device/runtime is selected from actual installed availability and written to the environment manifest.

## Phase-to-contract mapping

- P0: platform, initial scope, and rule decisions recorded; recovery snapshot verified. No application acceptance implied.
- P1: ENV-01 through ENV-07. Real DB readiness and reproducible fixtures are mandatory before product repair.
- P2: CI-02 and CI-01's install/lint/typecheck/unit/build/infrastructure checks. Behavioral cases are implemented as failing or explicitly pending contracts; CI reports the phase and cannot label the entire MVP PASS yet.
- P3: AUTH-01/02, LEARN-01 through LEARN-06, REVIEW-01 through REVIEW-03, and UI-01 for the first lesson; CI-01 includes that slice's integration/E2E tests.
- P4: IOS-01/02 for the first slice, with required audio behavior implemented for IOS-02; no silent waiver for missing audio.
- P5: all contracts, all five lessons and vocabulary fixtures, CONTENT-01 and SCOPE-01; full CI-01 and simulator rerun on the exact promotion candidate.

Once a contract is accepted at an earlier phase it remains a regression gate. Future-phase pending cases are visibly pending, not passes; no such pending mandatory cases are allowed at main promotion.

## Verification commands observed during discovery

- `npm run lint`: failed at Turbo workspace resolution (missing packageManager).
- `npm run lint --workspace @bubrolinguo/api` and web equivalent: exit 0 with warnings.
- `npm run test --workspace @bubrolinguo/api -- --runInBand`: 11 passed, 2 suites.
- Web equivalent: 118 passed, 8 suites.
- `./node_modules/.bin/tsc -p apps/api/tsconfig.json --noEmit`: passed.
- Web equivalent with `--incremental false`: failed in service response types in tests and utility test typing.
- `docker info`: daemon unavailable.
- `xcode-select -p`: CommandLineTools; Xcode 26.2 confirmed with DEVELOPER_DIR override.
- `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xcrun simctl list devices available`: outside sandbox, only tvOS devices listed.

An initial root test invocation had incorrect Turbo argument forwarding; workspace invocations above corrected it. Discovery tests used already installed dependencies. No fresh install, build, live integration, content certification, or visual evaluation was performed.

## Independent review protocol and merge gate

Use fresh evaluator context, candidate checkout, isolated DB, and acceptance contract. Builder reports are hints, not proof. Functional evaluator exercises behavior; product evaluator walks the app and examines screenshots before judging UX. Findings must be reproducible and point to evidence. Product code stays read-only during evaluation.

Report shape: candidate revision; environment fingerprint; evaluated contract IDs; PASS/FAIL/BLOCKED per ID; steps; expected/actual; evidence paths; severity; remaining gaps. No self-approval. No mandatory case may be waived by the builder. Visual scores cannot compensate for data loss, fake success, failed authorization, or an unusable core journey.

Retest repaired cases plus affected regression paths on the updated candidate. Promote to main only with all mandatory cases passing, zero unresolved critical/high defects, no known failing required checks, content approval, and simulator evidence on that candidate. Improvements to optional/deferred features cannot be prerequisites silently added during evaluation.
