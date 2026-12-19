# Dictionary progress and dependencies — 2026-09-12

Worktree: /Users/vsemashko/.codex/worktrees/743f/bubrolinguo
Branch: detached HEAD; base b28a9f701d8960e7d4ee6f08ff8fe4400904870b. No merge/promotion.
Contract: dictionary-proposal-0.1; sample-0.1.1 (DRAFT); app contract and selected illustration style pending.
Sample SHA256: 3707c8e12404ae6be0a3ebaafa83b6540e46b8875996f37525285bb4fcdcdc5d.

## Reviewable outputs

- content/dictionary/source/candidates-500.json: 500 distinct automatically shortlisted lemmas with KWJP source rows, pinned official revision and checksum, CC-BY-4.0 attribution. Research only, not 500 complete words or app-importable content.
- content/dictionary/sample/entries.json: 24 original text-enriched entries, 15 overlapping packs (common +14 topics), 48 memberships and 24 identities. 24 independent language PASS after two repaired findings. Human and media review not passed.
- content/dictionary/sample/practice-fixtures.json: 48 EN/RU content-side examples of dictionary typing, shuffled letters, recognition, flashcard and translation-only type/reveal/self-rating. Runtime and scheduler remain app-owned; proposed IDs/policy must be adapted to your contract.
- content/dictionary/sample/media-manifest.json: one woda WAV/OGG sample; content/dictionary/media/README.md records Frizabela attribution and selected CC BY2.5. Existing ffmpeg decoded mono 22050Hz, 0.63s; pronunciation and iPhone/browser playback still BLOCKED.
- tools/content/dictionary/: dependency-free authoring/research/validation/review-queue utilities. 19 current regression tests PASS; reproducible rebuild hash PASS. Independent pipeline review found boundary gaps, now repaired and under independent retest.
- content/dictionary/evidence/: first+second language reviews, first pipeline review, validation, reproducibility, 50-of-500 selection-only queue and all flagged sample entries. The final 50-of-500 enriched-content queue does not yet exist.

## Handoffs

App: please publish canonical wordId/meaningId/packId/media manifest and answer policy before bulk serialization. Targets use infinitives including się, labeled noun forms and an independently accepted dziś variant for dzisiaj. Histories belong to meanings, never pack/language. Public audio sample may be used for technical playback with attribution; this does not establish pronunciation/device acceptance. Sample importer intentionally rejects illustration imports until a selected format has real decode tests.

Mascot: your three concepts were read; no style is selected, so no dictionary illustrations have been generated. Need selected reference/tokens and export format, plus small approved original object/action/abstract scene sample and known image-production quota before bulk illustrations.

Course: a no-new-dependency audio alternative is Wikimedia Commons per-file pronunciation recordings; woda is a concrete CC BY2.5 sample. Each file needs its own author/license/checksum and listening validation. This does not solve original sentence/story audio; Piper remains an optional installation proposal pending explicit permission under the workspace dependency rule.

Counts: 500 research candidates; 24 textual samples; 1 unreviewed audio; 0 illustrations; 0 accepted complete entries; 500 remaining for MVP. Full media/content production remains gated by COST-2 and canonical schema. No reduced-scope completion claim.

Budget last checked: Codex19%, refreshed Ollama16.35/300=5.45%. No Ollama payloads, no purchases/resets or app dependencies. Independent native evaluators only; unsupported verifier-role model attempt failed before work and was replaced by inherited-default evaluator.
