# Bubrolinguo MVP — aligned product brief and execution proposal

Status: confirmed planning baseline, accepted by the user in Q44 on 2026-09-12. A subsequent user instruction authorized four implementation tasks: dictionary, course curriculum/content, mascot alignment/creation/animation, and app skeleton. Preserve the feasibility, cost, evaluation, and review gates below. This supersedes the rehabilitation/Safari assumptions in the earlier repo-reset proposal. Source of decisions: `product-alignment-interview-2026-09-12.md` (through Q44 plus implementation-task handoff).

Independent native Codex plan review: APPROVE after revision. Clarifications added: explicit assessment oracle, Google-only initial social auth, conditional zero-cost gate, offline account-switch/revocation tests, and ownership/defaults for the pre-implementation decision record. This is approval of the planning artifacts, not evidence that the application is implemented or working. The user confirmed shared understanding and the disclosed defaults in Q44.

## Purpose

Help Russian- and English-speaking learners study Polish from the basics toward B2, with C1 as a later extension. The current repository is a raw prototype; a fresh implementation is acceptable. Select code for its fitness to the agreed product, not its existence in the old prototype.

User's implementation direction: broadly retain Duolingo-like usability, course progression, short varied practice, and engagement. Extend that familiar approach with deeper Polish coverage and a strong standalone vocabulary system. Do not redesign the learning paradigm simply to be different. Use original content, branding, illustrations, and mascots; do not copy proprietary assets. This is product direction, not a verified comparative claim about Duolingo's current curriculum.

## First runnable product

- Shared Expo/React Native and TypeScript app: native iPhone plus mobile-first responsive web on phones, tablets, and desktop. Keep Android portability; native Android and native iPad-specific releases come later.
- Validate on iPhone Simulator and the user's physical iPhone. No App Store release in this milestone. The user tries it first, then an invited group.
- Main screen is a visible course progression path inspired by Duolingo. Build an outline through B2 and one complete topic containing approximately 8–10 lessons of 2–5 minutes each. Future topics increase in complexity and change subject matter.
- First topic: greetings, introductions, and a short everyday exchange; accepted with the assembled defaults in Q44.
- Begin with basics; skipping ahead requires a short assessment. For the initial one-topic version, assessment/unlocking must operate only on implemented material. Outline-only B2 topics are visibly planned and cannot masquerade as complete lessons. Broader placement follows content expansion.
- Teach mostly through practice. Include choice, matching, fill-blank, typed answers, and listening. Correct mistakes, offer optional explanations, and revisit missed material; no lives/hearts. Accept otherwise-correct answers with missing Polish marks and highlight the correct spelling.
- Separate Words area: catalogue of **500 frequently used words**, each with Russian/English meanings, part of speech, key forms, a Polish example and translations, meaningful illustration, and playable Polish word audio. Listening exercises also have audio. Expand to 3,000+ words after the initial evaluation.
- Words belong to multiple selectable topic packs but have one shared learning history. Catalogue browsing and word practice are independent of course progression.
- Word practice includes mixed exercises, separate flashcards, typing, shuffled-letter reconstruction, and four-option selection. Translation-only recall cards offer both typing and mental recall/reveal/self-rating. Due reviews come first, then a configurable daily number of new words; support extra practice of a chosen pack. Successful recall lengthens review intervals; mistakes shorten them.
- Recurring original mascots provide authored dialogue, appear in stories, and animate encouragement/rewards/reactions. No live conversational AI in the initial product.
- Account required before learning. Initial sign-in requirements: email/password with recovery and Google. Q43 explicitly defers Apple sign-in because the user has no paid developer membership and prioritizes zero additional MVP cost. Progress synchronizes across devices.
- Download all required resources for the active course lesson or bounded word-practice session before declaring it offline-ready. Preserve its answers and unsynced completion across app restart. Sync when online. Offline support does not include downloading future lessons or browsing the whole catalogue.

## Acceptance rules that must shape the implementation

Completion is a user-observable outcome, not a screen count. A learner must be able to sign in, complete a lesson, receive feedback, continue on the path, select overlapping word packs, practice and recall words, reconnect after offline work, and find the same progress on another device.

An on-device completed session may show “saved on this device / waiting to sync.” It must not claim server synchronization while disconnected. A failed upload is retried idempotently; it must not double-credit progress or erase the local session. Treat revoked/expired credentials as a synchronization problem requiring sign-in, not permission to delete queued work.

A session pins content/version and answer rules when downloaded. Later content edits cannot silently change its answers mid-session. Use server-side validation when accepting completion and review events. Review progress uses a stable word/meaning identity across packs and immutable event IDs to deduplicate retries.

Do not equate a correct four-option guess with unaided recall. Store exercise type and recall evidence separately from a generic correct/incorrect field. The exact scheduling implementation is an engineering proposal to test against fixed examples; it does not require custom machine learning.

Both source languages need a consistent supported path. The user can change the interface/explanation language without losing the shared Polish learning history. Content counts refer to complete accepted entries; placeholder illustrations, empty forms, broken audio, and unreviewed guessed translations do not count toward the 500.

## Architecture and feasibility gate

Accepted candidate: Expo/React Native + TypeScript, sharing course logic, question grading rules, content schemas, and most UI. Use platform-specific modules where browser/native behavior differs. Evaluate Supabase for managed Auth, PostgreSQL, and media storage, with a reproducible local stack.

Proposed boundaries:

- Universal learner app with course path, lesson/session player, word catalogue/practice, and account settings.
- Small pure learning-domain module for answer normalization, session state transitions, scheduling inputs, and event contracts. Only extract shared modules that have actual multiple consumers.
- Native persistence and browser persistence implement the same session/outbox contract. Prefer native SQLite and browser IndexedDB/Cache Storage candidates, verified in the feasibility slice; do not assume identical database APIs work everywhere.
- Browser service worker caches the app shell and active-session assets needed to reopen offline. Native uses local files plus persisted session state. Download completion, quota errors, eviction behavior, cancellation, and content checksums are explicit.
- Backend validates events, enforces per-user access, stores progress and content versions, and serves catalogue/media. Use transactional operations where completion changes multiple records. Avoid speculative microservices, Redis, or live AI endpoints.
- Versioned content pipeline produces reviewed JSON/data and media manifests, validates links/identities, and loads reproducibly into local and hosted environments. App runtime does not call the content-generation models.

Gate before broad implementation: real Google/email sign-in, one audio asset, an offline session surviving restart, and exactly-once synchronization must pass on browser and iPhone. Auth provider setup/signing are external prerequisites; local fixtures may test error paths but do not prove real OAuth works. Apple sign-in is explicitly deferred. A fallback architecture is considered only if a required behavior fails this gate and targeted fixes cannot resolve it within a bounded spike.

Primary references:

- [Expo web support](https://docs.expo.dev/workflow/web/)
- [Expo OAuth and development builds](https://docs.expo.dev/guides/authentication/)
- [Supabase local development](https://supabase.com/docs/guides/local-development)
- [Supabase Google sign-in](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Supabase Apple sign-in](https://supabase.com/docs/guides/auth/social-login/auth-apple)

## Reproducible development and evaluation

Pin compatible tool versions, lockfile, local service images, schema migrations, fixture versions, and media checksums after the feasibility spike selects a compatible release set. Do not copy the old project's version numbers blindly.

One documented setup path must validate prerequisites, preserve existing env files, start isolated dependencies, wait for readiness, apply ordered migrations, load deterministic fixtures, and launch the app. Re-running it preserves learner state. Reset is a separate operation constrained to explicitly disposable local data. Existing legacy databases are not auto-adopted or reset.

Each evaluator run records revision/tree hash, tool versions, platform/runtime, fixture/media hashes, mock/real provider mode, commands, exit status, and evidence. Deterministic local tests and provider/device integration tests are separate gates. Use a controlled clock for scheduling/date cases; test clock controls are unavailable in production.

## Independent feedback loop and model allocation

Use the user-requested planner → builder → independent evaluator loop with written acceptance contracts and durable handoffs. The builder cannot waive a failed contract or approve its own output. Evaluators receive a fresh context, the contract, and the candidate revision, and exercise the app or artifact independently. Read source to diagnose failures after establishing observed behavior. Product code is read-only while grading it.

Use Codex for planning/integration and task-appropriate implementation/review. GLM-5.3-Flash and DeepSeek-V4.1-Flash passed a bounded Ollama delegation probe: the worker used a read-only fixture tool and deduplicated IDs; a separate evaluator rejected a bad queue and accepted a good one. This establishes plumbing only. Qualify coding, Polish-language, and visual roles with small role-specific tests before assigning batches. Use modest models/effort first; escalate on observed inability, not by default.

Functional tests remain deterministic whenever possible. A language evaluator checks source-language translations, Polish forms/examples, answer variants, and illustration alignment; a human reviews flagged entries and a sample before invited testing. Visual evaluation checks actual rendered screens and animations, not source-code claims. Human review ownership and sampling are prerequisites for invitations, not proof already obtained.

Per finding: contract ID, severity, candidate version, steps, expected/actual result, evidence, and proposed scope of repair. Verdicts: PASS, FAIL, BLOCKED. Untested is not PASS. Retest failures and affected regressions after repairs; after three unsuccessful repair rounds, reassess the boundary/root cause rather than accumulating patches.

Source approach: [Anthropic harness design article](https://www.anthropic.com/engineering/harness-design-long-running-apps). Keep the orchestration small; do not add a framework merely to run a few independent roles.

## Budget and cost boundary

Target: zero additional cost for MVP, not a verified cost outcome. Content scale-up and invited testing are blocked until free/existing email, hosting, and image/audio production capabilities and usage limits are verified. If they cannot meet the agreed scope, present the concrete scope/cost tradeoff to the user; do not reduce the 500-entry requirement or pay for a service unilaterally. Existing Codex/Ollama subscriptions may be used, with work paused at 80% used on either subscription and cloud delegation paused when current usage cannot be verified. Check before dispatch and after bounded batches; account-wide activity can change usage independently. No credit purchases, subscription upgrades, automatic top-ups, or usage resets are authorized.

The current probe checks recent external usage receipts; it is not an unattended account-meter integration. Reliable budget observation, per-task output/request/time limits, and a stop/handoff path are prerequisites for unattended batches. Stop safely with saved progress and an explicit reason.

| Item | Current cost basis | Plan boundary |
|---|---|---|
| Local app/backend development | No new hosted service purchase proposed | Reuse installed tools; select reproducible versions and inspect any unmet prerequisite before installation. |
| Managed Supabase pilot | Free plan $0/month; 500 MB database and 1 GB file storage; 5 GB uncached plus 5 GB cached egress | Measure optimized media and pilot usage; do not upgrade automatically. Free projects can pause after inactivity. |
| iPhone personal-device testing | Personal Team provisioning route exists | Verify actual account/device capabilities and reprovisioning requirements in the spike. |
| Apple Developer Program | $99/year, regional prices can differ | User has no membership and chose to defer Apple sign-in; no membership purchase in MVP. Verify free personal-device signing and its limitations in the spike. |
| Registration/recovery email | Default Supabase SMTP is restricted to project-team addresses | Local mail capture for deterministic tests; assess an existing/free SMTP option for invitees. Do not add learners as infrastructure team members to bypass mail restrictions. |
| Illustration/audio creation | Aim to use existing entitlements or validated local/free tools | Confirm the actual generation/export capability, rights, quality, and usage meter before batching 500 assets. Codex/Ollama text access does not itself establish image/TTS entitlement. |
| Web hosting/domain | Prefer an existing/free deployment and provider subdomain | Choose and cost before publication; no new domain or paid hosting purchase assumed. |

Sources verified 2026-09-12: [Supabase pricing](https://supabase.com/pricing), [Apple membership](https://developer.apple.com/programs/enroll/), [Apple personal-device testing](https://developer.apple.com/help/account/basics/about-your-developer-account), [Supabase SMTP restrictions](https://supabase.com/docs/guides/auth/auth-smtp).

## Delivery sequence

1. Finalize shared understanding and resolve paid prerequisite conflicts. The lead planner owns a decision record for the bounded defaults below; an independent evaluator verifies the example oracles before application implementation starts. Preserve the raw prototype/history; create an isolated candidate checkout after implementation is authorized. Classify reusable content only after validating it.
2. Establish budget-aware tooling and role qualification. Retain the completed Ollama smoke evidence; add small coding/content/visual qualification cases before relying on those roles.
3. Prove the cross-platform feasibility slice and local bootstrap. Verify signing/auth prerequisites, active-session downloads, audio, restart recovery, and sync on web/iPhone. Stop or revise architecture on material failure.
4. Build the complete course/word/session skeleton with a small deterministic fixture. These fixtures are temporary engineering evidence, not completion of the 500-word deliverable.
5. Validate a small finished content/illustration/audio sample and original mascot style. Establish language checks, human-review queue, asset size targets, and repeatable production process before scaling.
6. Produce and accept all 500 enriched entries, overlapping packs, B2 outline, and one 8–10-lesson topic with story/mascot integration. Every batch passes the same contracts.
7. Run full independent functional, device, accessibility/UX, and content evaluation. The user tests repeated sessions; address failed contracts. Then prepare invited access with working email and backup/recovery procedures.
8. Promote only a verified baseline to `main`, preserving a recovery reference to the prototype. Require passing checks and independent evidence on subsequent changes; no force-push or deletion of history is necessary.

## Defaults accepted with the final brief

The user accepted these disclosed defaults in Q44: first topic is greetings/introductions; keep the Bubrolinguo name and beaver-led original mascot cast; use a friendly illustrated style; support keyboard/screen-reader access and reduced-motion behavior; test current stable Safari, Chromium, and Firefox engines with mobile/desktop layouts; pin the actual supported iOS/browser minimums after verifying the Expo release and user's device. Use simple completion/learning-progress feedback initially; monetization, competitive leaderboards, push notifications, elaborate reward economies, speech assessment, and runtime AI are later work.

Accepted behavior defaults: a skip assessment has 10 reviewed questions and passes at 8/10; failure retains the current unlock boundary and permits another attempt without losing earned progress. Passing unlocks only the assessed implemented segment. Start with 10 new vocabulary words/day, user-configurable. Initialize the learner's day timezone from their device and persist it in the account; a timezone change must not permit duplicate daily credit. Human content review covers every flagged entry plus a stratified 50-entry sample of the initial 500, covering word classes, frequency ranges, topic packs and both source languages; a systematic error expands review to the affected batch before publication. Changes to accepted behavior must be explicit and reflected in its test oracles.

Engineering decision gate: the lead planner proposes the exact maintained scheduling implementation/version, default parameters, recall-grade mapping, clock examples, and event-ordering rules; an independent functional evaluator checks fixed expected sequences and a content reviewer checks the pedagogical interpretation. The record must be complete before application implementation begins. No implicit scheduling parameters, automatic graduation from repeated recognition alone, or invented proficiency claims are allowed. The same gate names the human reviewer before invitations and pins platform minimums before the device acceptance run.

Learning content is not a certification claim: a B2 outline plus a beginner unit does not demonstrate B2-level teaching coverage or learner proficiency. The final release notes must describe the actual content boundary.

## Remaining explicit decisions / gates

- Q42/Q43 resolved: no paid Apple membership; Apple sign-in deferred. Verify the remaining native iPhone flow can use free personal-device provisioning; do not replace the required physical-device test with a simulator-only claim.
- Q44 confirmed the assembled brief and defaults. The subsequent four-task request authorizes bounded implementation in those lanes; publishing, spending, and promotion to main still follow the stated gates.
- Feasibility work: exact tool/platform versions, real auth credentials/signing access, free email/hosting availability, local/media generation capability, reviewer availability, and measured asset cost/size. These remain implementation prerequisites to verify, not invented facts or reasons to call the product complete.
