# Dictionary review checkpoint — 2026-09-12

Status: LOCAL SAMPLE PIPELINE PASS; FULL CATALOGUE BLOCKED (not complete).
Worktree: /Users/vsemashko/.codex/worktrees/743f/bubrolinguo
Branch: detached HEAD at b28a9f701d8960e7d4ee6f08ff8fe4400904870b.
Content/tool fingerprint: b0f2d1d254039a8dbb3bdf684f145386c3414d7141e8e5d5e53aa12f58da8785 (sorted path/NUL/bytes/NUL, evidence and this handoff excluded).
Contract: dictionary-proposal-0.1; sample-0.1.1; canonical app contract and selected style pending.

Outputs: content/dictionary/README.md, docs/policy.md, docs/provenance.md, sample/entries.json, sample/REVIEW.md, sample/practice-fixtures.json, sample/media-manifest.json, media/audio/woda.wav + original OGG, source/candidates-500.json, evidence/*.json; tools/content/dictionary/*.py.

Counts: 500 sourced unique lemma research candidates; 24 original text-enriched samples; 24/24 independent language PASS; 15 packs and 48 memberships without duplicate identities; 48 EN/RU practice fixtures; one licensed audio sample decoded but unreviewed; zero illustrations; **0/500 complete accepted entries**. No human acceptance or real app/device acceptance.

Independent native evaluation: language-review-02.json PASS24/24; pipeline-review-02.json PASS19 tests +26 independent probes. Syntax compile PASS. Rebuild into fresh temporary root exactly matches sample and research-data hashes. Release command exits2/BLOCKED as required. Source SHA pin, deduplication, bilingual completeness, recall/variants, repeated-letter multiset, controls/reveal, malformed media, kind/checksum/audio decode and queue bounds tested. All first-pass failures preserved and repaired. Current sample importer intentionally rejects illustrations pending a validated format/decoder.

Commands: python3 tools/content/dictionary/test_pipeline.py; python3 tools/content/dictionary/validate.py --release; python3 -m py_compile tools/content/dictionary/*.py. Full evidence: content/dictionary/evidence/final-report.json.

Required next actions: app lane publishes canonical word/meaning/pack/media + answer policy contract; user selects mascot art direction and approved export/capability sample clears COST-2; pronunciation and actual web/iPhone playback reviewed; only then expand and evaluate the 500 enriched entries and regenerate human50-of500 enriched queue. All flagged sample entries and a separate 50-of500 lexical-selection-only queue are retained, explicitly not the final human gate. No scope reduction to24 is approved or claimed.

Audio alternative: woda by Frizabela, Commons per-file CC BY2.5, attribution and modification recorded; one file's rights do not clear other recordings. Public recording uses existing ffmpeg, no new dependency. Optional isolated Piper trial awaits explicit installation permission under workspace rule. No original/private documents were sent to Ollama.

Final usage: Codex20%; last observed Ollama5.45% (16.35/300). Final Ollama refresh BLOCKED because Mac locked; further cloud delegation PAUSED until fresh receipts. Zero purchases/upgrades/reset credits/Ollama requests. Original checkout changed only via specifically authorized non-overwriting dictionary handoff copies; no root dependencies/app screens/other lanes/history changed.
