# Bubrolinguo product alignment interview

Status: interview complete; user confirmed the assembled planning baseline and disclosed defaults in Q44. A subsequent user instruction authorized four tasks to build the dictionary, course curriculum/content, mascots/animations, and app skeleton. The Expo architecture candidate remains subject to feasibility verification. Decisions below supersede conflicting assumptions in the earlier local MVP reset proposal.

## Working approach

The existing repository is a raw prototype of an idea, not a previously working product. Starting from scratch is acceptable. Do not privilege rehabilitation or the current web/API stack when choosing the architecture. Preserve existing files/history during planning; accepting a rewrite does not require deleting history.

Use the user-requested grill-me/grilling interview workflow: resolve product decisions in rounds through the questions tool, investigate repository/environment facts directly, and revisit dependent decisions as answers arrive. Keep the turn open while question cards are pending: immediately ending turns caused the cards to disappear for the user; keeping the turn open allowed the answers to arrive.

Skill source: https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md

## Confirmed requirements

- Polish learning for Russian- and English-speaking learners.
- Target proficiency B2, with potential expansion to C1.
- Begin with basic material. Q36 clarified that skipping ahead requires passing a short assessment; do not implement unrestricted jumps between unearned course lessons.
- Mobile-first web experience plus an installable iOS application; design for eventual Android portability. Android launch timing beyond that remains to be detailed.
- Q31 narrows initial native coverage to iPhone; responsive web covers phones, tablets, and desktops. Android portability remains required, but a native Android release is outside the first milestone. Native iPad-specific layouts are not an initial requirement.
- First iOS version must run in iPhone Simulator and on the user's physical iPhone, without an App Store release.
- Course structure can draw inspiration from Duolingo's progression and varied lesson types; this is not a request to clone its assets or exact design.
- Subsequent implementation direction: the user is generally happy with Duolingo's approach/usability and wants to extend it primarily with deeper Polish support and substantially better standalone word learning. Preserve familiar learning patterns rather than reinventing the product paradigm; use original assets/content.
- Standalone vocabulary learning and a word catalogue with illustrations representing the words, word forms, and example sentences/questions.
- Recurring mascots with authored dialogue and reactions; characters recur in stories to support learning and memory. Animated companions cheer, reward, and react to incorrect answers during lessons. Interactive AI conversation is not part of this agreed mascot behavior.
- Q39: shared Expo/React Native + TypeScript is the accepted client candidate, subject to a web/iPhone feasibility gate before broad implementation.
- Download the active lesson's necessary resources when it starts so that it can be completed offline.
- Preserve the active downloaded lesson, answers, and unsynced completion through app closure/restart; synchronize when connectivity returns.
- No broader offline course or catalogue download requirement. Do not silently expand offline scope.
- First runnable milestone: B2 course outline plus one complete unit and an illustrated vocabulary catalogue containing 500 frequently used words. The user reduced the original 3,000-word launch requirement in Q28; enrichment requirements remain unchanged. Expand toward 3,000 and beyond after validation.
- Account required before learning; progress synchronizes between devices.
- Initial account methods: email/password with password recovery plus Google sign-in. Q43 explicitly deferred Apple sign-in to preserve the zero-additional-cost MVP target.
- Started, bounded vocabulary/flashcard sessions have the same offline download, resume, and delayed synchronization behavior as course lessons. Entire offline packs/catalogue remain out of scope.
- Reviewed, pre-authored content and mistake explanations; no live AI required during learning initially.
- Initial audience: the user first, followed by an invited group.
- Reproducible environment and independent evaluators with a concrete feedback loop remain required, informed by the Anthropic harness article.

## Settled question rounds

### Platform and delivery

- First content scope: B2 outline + one complete unit + illustrated catalogue.
- iOS validation: Simulator and physical iPhone.
- Offline recovery: yes, retain active lesson and unsynced progress across restarts.
- Access: user first, then invited group.

## Current unanswered round

- Q29 is answered: the 80%-used ceiling applies to both Codex and Ollama; pause cloud delegation when current usage cannot be verified.
- Q30 is answered: email/password with recovery, Google sign-in, and Apple sign-in are required initially.
- Q31 is answered: native iPhone plus responsive web, Android-native later.
- Q32 answered: use a course progress path inspired by Duolingo as the primary experience, rather than the proposed Today checklist. Standalone vocabulary remains required. Exact unlocking, branching, and path layout remain to be specified; do not assume every Duolingo mechanic is requested.
- Q33: lessons take approximately 2–5 minutes.
- Q34: correction, optional mistake explanation, and retry missed material; no lives/hearts system.
- Q35: approximately 8–10 lessons per topic, then another topic, with increasing complexity along the course. The initial runnable unit is one such topic; the exact first topic was not selected.
- Q36: skipping ahead requires a short assessment.
- Q37: otherwise correct typed answers with missing Polish diacritics are accepted; highlight the proper spelling. This case does not count as an incorrect answer requiring a retry.
- Q38: serve due word reviews first, then a configurable daily number of new words; specific-pack extra practice remains available.
- Q39 accepted: shared Expo client, validated on web and iPhone first.
- Q40 accepted: managed backend with reproducible local development; Supabase is the proposed provider to evaluate.
- Q41: aim for zero additional costs for MVP; show concrete costs before any paid setup. This does not authorize purchases.
- Q42: the user does not have a paid Apple Developer Program membership.
- Q43: defer Apple sign-in for the private MVP; retain native iPhone, email/password/recovery and Google sign-in. Target zero additional costs.
- Independent native Codex review completed: APPROVE after clarifying assessment oracles, auth provider scope, zero-cost feasibility, offline account-switch behavior, and ownership of engineering defaults.
- Q44 answered: “Yes—finalize this planning baseline; no application implementation yet.” The assembled brief and disclosed defaults are accepted. No interview questions remain pending; engineering details and external prerequisites have named future decision/verification gates in the brief.

## Architecture candidates under discussion

Accepted client candidate: TypeScript + Expo/React Native for shared native iPhone and responsive web. Accepted backend approach: managed authentication/database/media with reproducible local development; Supabase is the proposed provider. Retain platform-specific implementations for storage, auth, and media where necessary. Validate a small login/audio/offline-resume/sync slice on web and physical iPhone before course implementation. Aim for zero additional MVP costs and present concrete paid prerequisites before any purchase.

Primary references inspected: https://docs.expo.dev/workflow/web/, https://docs.expo.dev/guides/authentication/, https://docs.expo.dev/versions/latest/sdk/sqlite/, https://supabase.com/docs/guides/local-development, https://supabase.com/docs/guides/auth/social-login/auth-apple.

Constraints to resolve in the architecture plan: browser offline shell/asset caching and persistent state; native storage; local Apple/Google OAuth callbacks; physical-device signing; provider credentials; real-account integration checks separate from deterministic local auth fixtures. Do not assume native storage APIs behave identically on web or that Expo Go alone covers all requested authentication/device behavior.

## Tooling and budget decisions (Q25–Q28 and follow-up)

- Use Codex plus delegation to Ollama agents to utilize the existing Ollama subscription.
- Match model size/effort to the task; avoid overkill. Prove delegation works before depending on it for implementation/content production.
- Q29 confirmed: stop at 80% used on either Codex or Ollama in a reported active subscription allowance; pause cloud dispatch when current usage cannot be verified. This is a subscription allowance limit, not an authorization to purchase additional credits or consume usage-reset credits.
- User suggested latest GLM Flash, Muse Spark, and DeepSeek Flash as candidate task-appropriate models. Model choice must use current availability and bounded evaluations.
- Authorized upfront work: inspect services and usage, set up a small delegation probe, and validate its output. This does not authorize application implementation before the requirements interview is complete.
- First-run discovery: Ollama 0.33.2 is running and signed in; model catalogue initially empty locally. Codex reported 10%, later 11%, in its available weekly window. Signed-in Ollama UI reported $16.35/$300 monthly included usage (5.45%).
- Probe candidates verified in Ollama's current catalogue: GLM-5.3-Flash worker and DeepSeek-V4.1-Flash evaluator. Muse Spark was not listed; do not assume subscription access.
- Upfront probe completed: four successful requests proved one read-only tool call, exact deduplication, rejection of a seeded incorrect queue, and acceptance of a correct queue. Evidence and scope limits: `.omx/experiments/ollama-delegation/README.md`. This is not yet qualification for coding, Polish content, visual evaluation, or unattended budget enforcement.
- A later attempt to send the full private product/test drafts to Ollama for review was rejected by automatic approval review: general delegation was not accepted as payload-specific authorization for those private documents. No documents were sent. Use an independent native Codex reviewer for this plan; do not retry that transfer without resolving the specific authorization boundary. Synthetic fixture delegation remains the only completed Ollama probe.
- Q41: aim for zero additional hosting/email/media-production spending; present concrete costs before any paid setup. Do not assume these are covered by Codex/Ollama or purchase services without an explicit decision.

## Content completeness decisions (Q21–Q24)

- Every initial entry requires Russian and English meanings, part of speech, key forms, a Polish example with translations, and a meaningful illustration. Abstract concepts may be represented by an illustrated situation.
- Standalone recall tests the dictionary form. Other forms are shown as reference; inflections are taught/practiced in course sentences.
- Every word has playable Polish pronunciation audio. Listening exercises have audio; audio for every catalogue example sentence is not required initially.
- Content acceptance uses automated checks plus an independent language evaluator. A human reviews flagged entries and a sample before inviting learners. The human reviewer's identity and sampling protocol remain to be established.

## Vocabulary decisions (Q17–Q20)

- One shared word-learning history across overlapping packs; pack selection does not create duplicate reviews or reset familiarity.
- Translation-only recall cards offer both typing and mental recall/reveal/self-rating on the same card.
- Successful recall lengthens review intervals; subsequent mistakes bring reviews forward. No permanent learned/retired state was requested.
- Q20 originally required at least 3,000 initial words; Q28 explicitly reduced the first release to 500 frequently used words, still organized into overlapping topic packs. Retain 3,000+ as the expansion direction.
- Enrichment depth was confirmed in Q21/Q23 and still applies to all 500 initial entries; see the content completeness decisions above.

## Learning experience decisions (Q13–Q16)

- Teach mainly through doing, with optional explanations for mistakes. Do not require a grammar lecture before each exercise.
- First unit supports text exercises and listening; speaking assessment comes later.
- Vocabulary has mixed exercises AND a separate flashcard experience, both involving spaced repetition. Vocabulary must not be limited to words with authored course exercises or sentences.
- Organize words into selectable packs/batches, including topics such as holidays and hospital, plus a collection of 3,000 commonly used words.
- One word can belong to multiple packs. Users select which packs to add to their learning.
- Word exercises include typing, reconstructing a word from shuffled letters, and choosing the correct word from four options.
- After repeated exposure, show the translation without the Polish answer and ask for recall. This is intended as a marker of remembrance; exact evidence and scheduling semantics are being clarified in Q18/Q19.
- Mascots are authored recurring guides, story characters, and animated companions that respond to correct/incorrect answers and progress.

## Later decision areas

Recompute these as answers settle; do not treat this list as assumed requirements.

- Curriculum organization, unit size, assessment/progression rules, choosing an entry point.
- Catalogue discovery/filtering, form depth, examples, personal word selection, illustration coverage.
- Content authorship, Polish-language review, audio/illustration provenance and production approach.
- Runtime AI versus authored content, and any external service cost constraints.
- Account model, cross-device progress, synchronization conflicts and offline completion behavior.
- Supported browsers, minimum OS versions, actual iPhone model/OS, accessibility, tablet expectations.
- Local iOS installation workflow and later invited testing distribution.
- Backend hosting for physical devices, reproducible development/CI setup, and platform-specific test evidence.
- Independent functional, UX, and content evaluation; completion criteria and user review checkpoints.
- Stack and rewrite/reuse decision, after product constraints are established.
- Final shared-understanding confirmation before implementation.

## Related earlier work

The repository assessment in `prd-local-mvp-reset-2026-09-12.md` remains useful discovery evidence, but its suggested rehabilitation strategy, Safari-only launch assumption, and exact five-lesson content scope are not accepted requirements. The companion test specification is a candidate source of cases to revise once this interview completes.
