# Polish course

The [first iteration](iteration-01/README.md) defines the learning path for Polish
with Russian or English support. [Cichy koncert](iteration-01/lessons.md) is a
worked example for intermediate learners. Its nine mini-units revisit three
topics in different situations. The [format map](iteration-01/formats.md)
distinguishes lessons, individual exercises, reviews and optional challenges.
The [playable pilot](../../apps/learner/src/concert/) runs separately from
the learner's server-graded sample session.

## Earlier A1 course candidate v1.0.0 — reviewable, release BLOCKED

This lane provides an original EN/RU Polish beginner topic and a proposed path through B2. It does **not** provide full B2 instruction or an accepted playable app import yet.

| Deliverable | Current evidence |
|---|---|
| B2 outline with C1 future extension | 32 proposed A1–B2 topics; only first topic has authored questions. Independent textual review PASS. |
| Initial greetings/introduction topic | 9 lessons × 8 questions = 72, with EN/RU support, prompts, correction explanations and finite Polish answer variants. Independent text PASS after repairs. |
| Five exercise types | Choice, matching, fill-blank, typed and listening scripts; authoring validation PASS. Runtime interactions not tested here. |
| Skip assessment | 10 reviewed questions; 8/10 grants access through lesson 07 of this topic only. Content oracle passes all 1,024 binary score sequences. App/server conformance BLOCKED. |
| Recurring stories | Three authored dialogues, 20 turns, temporary role references. Canonical character binding pending mascot lane. |
| Listening media | Ten actual AAC clips of ten required, 85,142 bytes. File integrity checks PASS; auditory and device checks BLOCKED. Zero accepted recordings. |
| Complete accepted lessons | **0/9** while required media, canonical app import and human gates remain open. Scope remains all nine lessons; no reduced delivery is declared complete. |

Start with [lesson plan](lesson-plan.md), [full review copy](drafts/review-copy.md), [outline](outline.md), and [source register](sources.md). Original editable text lives in [authored.py](../../tools/content/course/authored.py). The [v1 findings](evidence/language-review-v1.md) and [v2 repair verdict](evidence/language-review-v2.md) preserve the independent feedback loop and exact source hashes.

## Validation

Run from the repository root using installed Python 3 (tested 3.14):

```sh
python3 tools/content/course/validate.py --review-copy
python3 -m unittest discover -s tools/content/course -p 'test_*.py' -v
python3 tools/content/course/media_manifest.py --write
python3 tools/content/course/media_manifest.py --require-complete
python3 -m compileall -q tools/content/course
```

The first checks validate all authored items and known answer/error cases. Twenty-four regression tests include every assessment point mask, all-or-nothing matching, missing Polish marks, malformed IDs/types/duplicates, wrong case/negation, finite variants, missing locales and broken transcript/translation references. They are course-content test oracles, not proof of backend enforcement. The strict media check intentionally exits nonzero with `BLOCKED`; it cannot pass on absent or unreviewed recordings. No root manifests, application code or dependencies were changed. Independent [tool review v1](evidence/tool-review-v1.md) found empty matching text and truncated WAV acceptance; both were repaired and [v2 retest](evidence/tool-review-v2.md) passed, including malformed-input reporting. Strict media checks use exit 1 for FAIL and exit 2 for BLOCKED.

## Audio production and remaining work

All ten recordings were exported in Chrome from the free browser-local Piper engine at [Quick TTS](https://quick-tts.com/pl/) with **Gosia - Medium** visibly selected. No account, purchase, metered API or system-voice recording was used. Provenance, script translations, byte counts, SHA-256 and required missing clips are in [media inventory](drafts/media-inventory.json). A model/engine download in the browser cache does not add a project dependency.

Open [all ten recordings for auditory review](media-review.html). Examples: [daytime greeting](media/greeting.m4a), [first-name introduction](media/first-name.m4a), [name question](media/ask-name.m4a). Their existence and successful decoding do not establish pronunciation. The text-only evaluator cannot listen to these recordings; a Polish listener must check every one. The WAV export is 44,100 Hz while upstream model metadata says 22,050 Hz; confirm playback speed/fidelity before acceptance. Browser output may resample, but that has not been independently verified. No transformed/speed-corrected recording was invented to mask this uncertainty.

The Mac was unlocked and the remaining seven clips exported on 2026-09-12. Each script was set directly in the text field and verified before WAV export with Gosia selected; no clipboard transfer was used in the resumed batch. All ten recordings now exist locally, decode as mono PCM16, and have SHA-256 hashes. Integrity validation rejects empty/truncated WAV payloads and unsupported formats. Pronunciation, speed/fidelity and real native/browser offline playback still need review. The earlier locked-Mac checkpoint is historical.

The clips in `media/` are 48 kbit/s AAC. Their WAV masters are in the untracked `archive/content/course/media/`. After adding a master, run `python3 tools/content/compress_audio.py archive/content/course/media content/course/media`, then `media_manifest.py --write`.

## Interfaces and integration gates

`drafts/` contains explicit proposals, review copies and content test vectors, **not a frozen runtime format**. The app lane has not yet published a matching canonical contract in the shared hub. Bulk app serialization is intentionally pending that handshake, as required by the coordination agreement. Do not copy the Python module into the app as a runtime generator.

After the contract arrives: map source course/topic/lesson/exercise IDs and media keys; serialize every item; preserve explicit variants/translations; validate using the app's importer; pin the source/content/answer-policy version and media hashes in offline bundles. Convert source test-vector option/pair indexes to canonical stable IDs. Reject unknown questions/options instead of trusting client score. Never include answer or transcript in an unaided listening display or accessibility label before reveal.

Resolve [dictionary bridge](drafts/dictionary-bridge.md) against dictionary word/meaning IDs without fabricating catalogue identities or counting inflections as words. Bind temporary story roles to approved mascot IDs without changing the role-play meaning. Human review must adjudicate all seven model findings/repairs and all recordings; learner timing for both locales remains untested. Final web/iPhone import, playback, retries, offline and unlock evidence belongs to the assembled candidate.

## Scope, cost and preservation

Owned paths: `content/course/**`, `tools/content/course/**`. Original prototype remains untouched except authorized course handoff notes in the hub. No publication, broad merge or main promotion. Zero purchases/upgrades/top-ups/usage resets and zero Ollama payloads. Audio cost has no per-request spend in the observed browser workflow; hosting and full media feasibility are not certified.

Latest refreshed usage at approximately 16:35 UTC on 2026-09-12: Codex 23%; Ollama $16.35/$300 = 5.45%. Both are below the agreed 80% ceiling. No Ollama calls or paid services were used. These receipts are observations, not a global account budget controller.
