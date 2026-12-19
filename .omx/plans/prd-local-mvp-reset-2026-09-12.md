# Bubrolinguo: local launch and MVP reset plan

Historical discovery proposal. Its product/architecture recommendations are superseded by `prd-expo-mvp-2026-09-12.md` and the user decisions in `product-alignment-interview-2026-09-12.md`. Keep the repository findings as evidence; do not use the earlier rehabilitation, Safari-only, or five-lesson proposals as current requirements.

Date: 2026-09-12. Status: proposal for product review, not implementation authorization.
Repository baseline: `b28a9f7` plus the existing dirty working tree. Findings below describe that working tree, not a clean checkout or the remote's current state.

## Recommendation and requirements

Preserve the idea: practical Polish learning for Russian and English speakers, with structured progression toward advanced proficiency, vocabulary repetition, and the beaver identity. The original vision is in `docs/prd-overview.md:11` and `docs/prd-vision-scope.md:11`. Treat C1, AI conversations, and certification as the long-term direction, not as promises fulfilled by the first release.

Recommend selective rehabilitation of the existing web/API stack, starting with one complete learning loop. Do not begin with a wholesale rewrite or promote the dirty tree directly to `main`.

User requirements: plan first; launch locally in a simulator; reproducible environment; independent evaluators and a repair loop; establish a trustworthy main branch; prevent incomplete features from becoming accepted MVP behavior.

Open product decision: “simulator” may mean Safari in iPhone Simulator or a native iPhone app. This plan provisionally uses Safari in iPhone Simulator. A native requirement changes the client plan before implementation; it is not satisfied by browser emulation. The old PRD intended iOS in the MVP (`docs/prd-overview.md:29`), while a later roadmap explicitly deferred mobile (`docs/prd-roadmap.md:703`). Resolve this conflicting guidance through product alignment.

## Observed baseline

| Finding | Evidence | Implication |
|---|---|---|
| Actual applications are Next.js/React web and Express API; native mobile is only described as coming soon | `apps/web/package.json:1`, `apps/api/package.json:1`, `README.md:25` | There is no native app to launch today. |
| Substantial existing local edits | `git status --short`, `git diff --stat`: 63 tracked files changed plus untracked files/directories | Preserve and classify existing work before selecting a baseline. |
| No local main branch or cached origin/main | `git branch -avv`: current branch is `claude/bubrolinguo-app-plan-01XUAw5Rg6MfEjosoxBdQESD`; cached origin HEAD points there | Remote refs were not refreshed; inspect remote/default branch before changing them. |
| Root lint fails before linting | `npm run lint`: Turbo 2.9.6 reports missing `packageManager` | Root dev/build/test use the same runner; repair workspace metadata first (`package.json:12`). |
| Workspace unit tests pass but web type checking fails | API: 2 suites/11 tests; web: 8 suites/118 tests. `tsc` API passes; web reports incompatible mock/real result shapes and a utility test type error | Passing Jest alone does not prove the app is coherent. |
| Workspace lint exits 0 with warnings | Both workspace lint commands completed; web reports 122 warnings | Capture a warning baseline; do not confuse exit 0 with zero findings. |
| Runtime selection is partly floating | `.mise.toml:5`, `package.json`, Docker image tags in `docker-compose.yml:8` | Pin validated Node/npm and service image versions; use the lockfile. |
| Setup uses npm install, does not wait for readiness, and seeds twice | `.mise.toml:59`, `apps/api/src/db/scripts/init-db.ts:24` | Replace with one tested bootstrap path using npm ci and dependency readiness. |
| Migration command runs only schema.sql; seed expects exam tables from a separate file | `apps/api/src/db/migrate.ts:14`, `apps/api/src/db/scripts/seed.ts:114`, `apps/api/src/db/migrations/009_create_exam_prep_tables.sql:5` | Fresh setup is structurally incomplete; exact first SQL failure has not been reproduced. |
| Exam migration also uses INTEGER user references against UUID users | `apps/api/src/db/migrations/009_create_exam_prep_tables.sql:79`, `apps/api/src/db/schema.sql:11` | Simply adding this migration to the runner is insufficient; reconcile types if retaining exams, otherwise exclude their seed dependency from MVP. |
| Re-running schema is not a migration strategy; partial seed state can be skipped | `apps/api/src/db/schema.sql:10`, `apps/api/src/db/scripts/seed.ts:67` | Add migration history and deterministic, transactional fixture loading; test recovery. |
| Environment loading occurs after DB module import; DB scripts do not load dotenv themselves | `apps/api/src/index.ts:1`, `apps/api/src/index.ts:20`, `apps/api/src/db/connection.ts:5`, `apps/api/src/db/migrate.ts:10` | Make configuration initialization explicit before pool creation in every entry point. |
| Health and smoke can report success without working data | `apps/api/src/index.ts:44`, `apps/api/src/index.ts:80`, `scripts/local-smoke.mjs:1` | Separate liveness/readiness and test a persisted user journey. |
| CI API test expects an already running server, but CI does not start one | `.github/workflows/ci.yml:85`, `apps/api/src/test-api.ts:8` | CI must own server start, readiness, logs, and teardown. |
| API smoke checks the wrong health path and counts some missing-data skips as passes | `apps/api/src/test-api.ts:38`, `apps/api/src/test-api.ts:109`, `apps/api/src/index.ts:44` | Missing mandatory fixtures must fail acceptance tests. |
| Lesson completion trusts client score/XP and adds totals on every submission | `apps/api/src/controllers/lessons.controller.ts:154`, `apps/api/src/controllers/lessons.controller.ts:178`, `apps/api/src/routes/lessons.routes.ts:18` | Define server grading, validation, attempt identity, and retry behavior before cleanup. |
| Mock and real result contracts diverge | `apps/web/services/lessons.service.ts:102`, `apps/web/services/lessons.service.ts:129` | One typed boundary and fixture shape; no casts or disabled checks to conceal disagreement. |
| Settings report success without persistence; advertised TTS fallback is a stub | `apps/web/app/(app)/settings/page.tsx:33`, `apps/web/lib/audio.ts:67` | Remove unsupported actions from MVP navigation or implement and evaluate them. |

Machine checks: Node 24.9.0 and npm 11.6.0 are available through asdf. `mise` was not found on PATH. Docker CLI exists but its daemon socket was unavailable. Xcode 26.2 (17C52) exists at `/Applications/Xcode.app`; active developer directory is CommandLineTools. An unsandboxed read with `DEVELOPER_DIR` found only available tvOS devices, no iPhone devices. An iOS runtime/device must be verified or installed before the iPhone launch.

Not verified: npm ci in a fresh checkout; production builds; migration/seed execution; live API integration; browser UX; simulator learning flow; dependency vulnerability status; Polish content quality. No source fixes, database resets, branches, commits, or remote changes were made in this planning pass.

## Proposed product cut

Primary first user: a beginner learning practical Polish for daily life in Poland. Preserve English/Russian support in the data model; require consistent selected-language instructions across the accepted path.

First technical slice: create account → choose a lesson → answer questions → get useful feedback → persist completion → see updated progress → review introduced vocabulary → return after reload/login.

MVP candidate: one curated A1 unit of five lessons with 5–8 exercises each and 30–50 unique vocabulary items. These counts are proposed scope bounds, not claims about current seed quality. Start with multiple choice, fill blank, and matching; expand exercise types only after their own acceptance tests. Include simple progress and basic XP only when server-authoritative. For the first learning release, use reviewed local audio assets for vocabulary pronunciation; avoid a cloud-key requirement. A technical launch may precede audio, but a promised audio feature may not be a silent stub.

Defer from the first accepted surface: broad B1–C1 curriculum, exams, AI chat, speech grading, subscriptions, social leaderboard, elaborate achievements, notifications, and offline sync. Keep the beaver identity without building a character platform. Archived code/content remains reference material, not an implied supported feature.

Product success probe, separate from engineering gates: ask three intended learners to finish the unit's first lesson without help; record completion, navigation failures, and their explanation of what they learned. This is an initial usability probe, not statistical validation of efficacy. Content needs review by a competent Polish speaker/teacher before external learner release.

## Architecture decision

Principles: observable user behavior; reproducibility from a clean checkout; narrow accepted scope; independent evaluation; no speculative infrastructure.

| Option | Benefits | Costs / decision |
|---|---|---|
| Selectively rehabilitate web + API + PostgreSQL | Reuses existing working components and data; fastest route to test the learning loop | Requires explicit contract and DB repair. Recommended unless native-first is confirmed. |
| New native client against a reviewed API | Matches a native iPhone product and tests native interactions | Additional client, toolchain, navigation, storage, and device evaluation work. Choose only for a confirmed native requirement; no framework/dependency selected yet. |
| Rewrite every layer | Maximum freedom to reduce accidental complexity | Discards useful work without solving weak evaluation. Reconsider only if the first vertical slice proves existing boundaries more costly than replacement. |

Keep Next.js, Express, PostgreSQL provisionally. Redis has a package/config presence but no runtime use found by `rg 'redis|createClient' apps/api/src`; make it optional unless an accepted feature demonstrates need. Avoid framework upgrades, new state libraries, microservices, and shared packages without a concrete boundary requirement. Before refactoring each retained area: document the smell and intended simplification, add behavior tests where missing, then change one boundary at a time.

## Sequenced work and acceptance gates

### P0 — Agree on the product and preserve the current state

Finalize simulator target, initial learner/source language priority, and the five-lesson scope. Inventory tracked and untracked edits; preserve a named recovery snapshot including relevant untracked work while excluding secrets, dependencies, generated caches, and unrelated files. Use a separate checkout/branch for implementation. Do not blanket-stage the workspace.

Output: accepted feature/non-feature list, approved platform decision, recoverable snapshot, candidate branch with an explicit origin. Every old completion claim is evidence-unverified until retested. Map current changes to keep / repair / defer with reasons.

### P1 — Build a reproducible local foundation

Targets: `package.json`, `.mise.toml`, `docker-compose.yml`, environment examples, `apps/api/src/db/connection.ts`, `apps/api/src/db/migrate.ts`, seed scripts, `QUICK_START.md`, and `scripts/`.

Pin a tested Node patch and npm version (`packageManager` included), keep npm workspaces, validate npm ci, and align CI/runtime docs. Standardize Docker Compose invocation and pin service images by digest with explicit update policy. Bind local database ports to loopback; use per-run Compose project names, scoped volumes, and configurable ports rather than fixed container names. Do not erase existing local data.

Proposed command contract (not present yet): `local:doctor`, `local:bootstrap`, `local:up`, `local:down`, `local:reset -- --fixture mvp`, `verify`, and `eval:e2e`. Bootstrap preserves existing env files, generates only local secrets, validates required keys, waits for PostgreSQL, runs versioned migrations, seeds deterministic fixtures once, and fails with actionable output. Reset refuses non-local/non-disposable targets; normal bootstrap never resets data.

Use one ordered migration path, record applied versions, and load minimal fixtures transactionally with stable IDs and checksums. Separate demo fixtures from curriculum content. After first install/cache population, the core local loop must work without paid services or external content generation.

For an existing database without the new migration history, bootstrap refuses to mutate it and points to a preservation/export-and-migrate runbook. Do not guess that the current schema matches the baseline or auto-adopt it. Validate any legacy import in a disposable database first.

Gate: two fresh isolated databases produce the same curriculum checksum; rerunning bootstrap changes neither curriculum nor learner progress; clean install resolves without lockfile modifications; readiness fails when DB/schema is unavailable. Record host architecture, tool versions, image digests, commands, and fixture hash.

### P2 — Install the feedback loop before changing product behavior

Targets: CI workflow, `scripts/local-smoke.mjs`, `apps/api/src/test-api.ts`, new versioned acceptance contracts/evaluator instructions, and the companion test specification.

Add explicit typecheck scripts; fix current mock/real contract disagreements; run unit tests independently of builds. CI must install, lint, typecheck, test, build, start isolated services, wait for readiness, exercise the app, and clean up. Standardize one local/CI verification entry point. Record audit results and resolve relevant high/critical risks before release without unreviewed dependency churn.

Gate: a separate evaluator can reproduce a deliberate API-down failure and a deliberately duplicated lesson completion failure; missing fixtures and skipped mandatory cases cannot produce PASS. No empty “all tests passed” report qualifies as evidence. Any new browser-test dependency is an explicit implementation decision; this plan installs none.

### P3 — Repair one vertical learning slice

Targets: lesson routes/controller, `apps/web/services/lessons.service.ts`, lesson player/page, auth, vocabulary service/controller, dashboard, and fixture content.

Define request/response schemas and one attempt/grade vocabulary. Server validates answer IDs and computes score/XP; completion and review retries cannot double-credit. Refresh/login proves persisted state; user A cannot read or mutate user B's private progress. Define below-threshold results, repeat attempts, timezone/day boundaries, empty lessons, and unsupported exercise types explicitly. Add due-review enrollment for words introduced in the completed lesson.

Gate: learning-loop, persistence, authorization, retry, validation, and network-failure contracts in the test spec pass against a real database with mocks disabled. Successful completion is shown only after acknowledged persistence; recovery does not require starting the unit over.

### P4 — Run the accepted flow in iPhone Simulator

Prerequisite: P1–P3 and confirmed web-in-Safari target. Use Xcode's installed developer directory; verify/install an iOS runtime and create/select a recorded iPhone device. Apple documents Safari web development in Simulator: https://developer.apple.com/documentation/safari-developer-tools/installing-xcode-and-simulators.

Runbook shape after readiness: export `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer`; list devices; boot the selected UDID; wait for boot; open `http://localhost:3000` with `xcrun simctl openurl <UDID>`. Record actual runtime/device rather than hardcoding an uninstalled model. Validate Safari can reach both web and API with the intended CORS origin. Do not treat this outline as a verified current launch script.

Gate: independently execute register/login → lesson → completion → review → reload in Simulator. Capture screenshots and app/API logs; check keyboard, touch targets, scrolling, diacritics, safe areas, and audio. Browser CI with mobile WebKit emulation supplements this gate; it does not establish iOS Simulator correctness. Playwright's device emulation is documented at https://playwright.dev/docs/emulation.

If native-first is selected, replace P4 with a separate client architecture plan and runnable native shell before expanding UI work; retain backend, fixture, and evaluator contracts.

### P5 — Expand to the curated unit and promote a baseline to main

Add the remaining lessons only through the same behavior/content checks. Remove or gate unsupported navigation and false-success settings handlers. Retain the original roadmap as historical context with a link to the accepted MVP contract; replace misleading current-status claims.

Gate: all mandatory contracts pass at the same candidate revision, independent evaluation is accepted, content review is recorded, and the simulator evidence names that revision and fixture. Then create `main` at the validated candidate, set remote/default branch and protections deliberately, and require verification/evaluation for subsequent PRs. No force-push, history deletion, or orphan branch is needed. Use `codex/` branches for small follow-up slices. Keep a recovery reference to pre-reset history and reconcile existing PR targets before changing the default branch.

## Feedback harness

Source: [Anthropic, Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps), March 24, 2026.

The article separates planning, generation, and evaluation, uses structured handoffs, and calibrates evaluators against concrete criteria. It also simplifies orchestration as capabilities improve. Apply those lessons with a small loop rather than copying every sprint mechanism.

Our proposed implementation:

1. Planner owns versioned scope, acceptance IDs, and expected behavior before implementation.
2. Builder works on one accepted slice and supplies revision, startup commands, changed files, known gaps, and its own test evidence. Builder cannot approve its work.
3. Functional evaluator starts in a fresh context and separate disposable checkout/database, receives the contract and candidate artifact, and runs the real app. Code inspection may follow observed failures. It can write reports/tests, but cannot fix product code while grading it.
4. Product/content evaluator independently checks the learner path, selected-language consistency, audio, and lesson correctness. Human language review remains necessary where model judgment cannot establish quality.
5. Each finding records contract ID, severity, reproduction steps, expected/actual result, evidence path, revision, and environment fingerprint. Verdict is PASS / FAIL / BLOCKED; untested is never PASS.
6. Builder repairs reported failures. Evaluator retests failures plus affected regressions. Any contract change requires planner review and reevaluation; do not weaken tests to match broken behavior.
7. Stop a slice after three unsuccessful repair rounds to reassess scope/root cause. Keep handoff state and failed traces; do not silently accept residual mandatory failures. Measure escaped bugs and evaluator misses and adjust the rubric using known passing/failing examples.

Suggested durable artifacts: versioned `docs/mvp/` PRD/decisions/feature-contracts and evaluator rubric; machine-readable feature status; per-run evidence outside source directories; a concise handoff with current revision, dirty-state note, fixture, last verified command, unresolved findings, and next action. Commit reviewed contracts; ignore large transient traces. `.omx/plans/` is the initial planning location, not the only future source of truth.

Independence means separate ownership/context and reproducible evidence, not a claim that two instances of the same model have independent blind spots. Required deterministic tests and human content checks counter shared failure modes. Use native subagents for bounded evaluators; a new orchestration service is not justified yet.

## Risks and mitigations

| Risk | Mitigation / decision trigger |
|---|---|
| Product expectation is native iOS | Resolve platform before client implementation; preserve this as an explicit open decision. |
| Old working-tree repairs get lost or accepted wholesale | Recovery snapshot, file-level classification, separate candidate branch, narrow diffs. |
| Green tests still hide fake behavior | Real DB, mocks-off runtime, persisted-state assertions, intentional failure calibration. |
| Seed repairs consume the MVP | Isolate five reviewed lessons; version data; defer unused exam dependency rather than repairing the entire content catalog. |
| Evaluation adds more machinery than value | Three roles, bounded repair rounds, retained traces; expand only for observed misses. |
| Simulator/network/audio varies by host | Version fingerprint, explicit runtime/device, local audio fixtures, separate Safari gate. |
| Rewriting recreates current integration defects | Decide replacement at a failed boundary using measured repair cost, not repository size or warning count. |

## Completion of this planning pass

Deliverables: this proposal and `test-spec-local-mvp-reset-2026-09-12.md`; independent plan review requested. Implementation remains a follow-up after product discussion. Next decision is the simulator/client target, followed by initial curriculum scope. No estimate is reliable until the bootstrap and first vertical-slice gates expose the actual integration cost.

Independent plan review completed on 2026-09-12: APPROVE for product discussion and staged handoff, with no critical fixes. The reviewer spot-checked repository claims but did not rerun discovery tests. Incorporated its two clarifications: phase-to-acceptance mapping and safe refusal of legacy databases without migration history. This approval evaluates the plan, not the application or unresolved product choices.
