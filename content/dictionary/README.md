# Polish dictionary content

The dictionary proceeds independently of mascot work. This is a versioned content and media review package; it is not a released learner app.

## Current results

- **500 textual entries passed independent language review.** Every entry has EN/RU meanings, POS, key forms, an original Polish example and both translations, dictionary targets/equivalents, three reviewed distractors and an illustration brief. All five r2 reports bind to exact source hashes.
- **500 local Polish audio candidates** are present and independently verified for length, checksums and level. Total: 2,609,371 bytes of AAC, encoded from 14,259,696 bytes of WAV masters in the untracked `archive/`. They remain private evaluation candidates: pronunciation listening and output-rights adoption are open gates.
- **53 words have current illustration candidates:**42 visual PASS,10 await independent review,1 needs style revision (`deszcz`).447 words still need illustrations. Historical/rejected files and thumbnails never inflate this count.
- **20 overlapping pack proposals**,1084 memberships,500 unique editorial records. Editorial ordering is never a learner history ID; canonical app identity/import remains to be agreed with the app lane.
- **37 local tests pass**, plus9 capture/budget guard checks. The independently reviewed earlier pipeline passed33 tests and44 adversarial probes; the latest registry/capture additions still need an independent pass.
- **Human review:** a deterministic50-word sample covers every POS/topic;45 flagged entries are preserved, including31 textual flags plus short-word pronunciation and style issues. Human listening and content adjudication are not complete. Full release accepted count remains0/500.

## Open the result

[Local 500-word review page](http://127.0.0.1:8873/review.html) — Polish/English/Russian search, inflected-form and missing-diacritic search, pack filters, the human sample, image status, and playable word audio. The server binds only to127.0.0.1. The document is also [saved here](review.html).

- [Complete editorial content](source/catalogue-500.editorial.json): `editorial-500-0.6.1`; includes explicit media presence/status and candidate references.
- [Audio/media manifest](source/media-candidates-500.json): `media-500-0.4.0`.
- [One current illustration per word](source/visual-registry.json), with word+hash-bound review status.
- [Human sample and flags](evidence/human-queue-500-editorial.json).
- [Independent language reports](evidence/), especially `language-batch-*-r2.json`.
- [Eight-word Piper sampler](media/audio/piper-review-8.wav).
- [Source policy](docs/policy.md) and [provenance inventory](docs/provenance.md).

## Capturing images reliably

A lighter operator's EF batch mixed up word/file associations and omitted an existing soup original. The audit found this before acceptance. The faulty metadata/images remain quarantined; the ten correct originals were recovered by actual visual inspection and exact hashes. GH's shoe and school/hospital glyph issues were repaired separately. See `word-media-review-05.json` and `word-media-review-06.json`.

Use `capture_generated_image.py` immediately after each built-in Image Gen result. It records the explicit returned path and asserts source/copy hash equality. `image_batch_runner.js` binds each result to its generating job; it never infers directory order. Loose manual batch bookkeeping is paused. Pending direct-01/direct-02 images still need independent review; direct-03 through direct-05 job files are planned but have not run.

## Validation and assembly

Python standard library; Piper dependencies live only in the explicitly approved isolated environment.

```sh
python3 tools/content/compress_audio.py archive/content/dictionary/media/audio/candidates-500-v1 content/dictionary/media/audio/candidates-500-v1  # only after new WAV masters
python3 tools/content/dictionary/build_visual_registry.py
python3 tools/content/dictionary/assemble_authoring.py
python3 tools/content/dictionary/assemble_media_candidates.py
python3 tools/content/dictionary/render_catalogue_review.py
python3 tools/content/dictionary/test_pipeline.py
python3 tools/content/dictionary/test_authoring.py
python3 tools/content/dictionary/test_audio_candidates.py
python3 tools/content/dictionary/test_visual_registry.py
python3 tools/content/dictionary/validate_authoring.py --require500
python3 tools/content/dictionary/validate.py --release
```

The canonical release check intentionally exits2/BLOCKED because its24-entry proposal sample is not the500-entry app import and the media/human gates remain incomplete. Structural success never implies publication approval. Invalid input exits1/FAIL.

To serve the review document, run `python3 -m http.server 8873 --bind 127.0.0.1 --directory content/dictionary`. No public hosting was performed. Actual desktop Safari and in-app browser word playback completed; native iPhone remains untested.

The isolated Piper1.8.0 environment is `/private/tmp/bubrolinguo-piper-trial-20260912`, with voice data in `/private/tmp/bubrolinguo-piper-models`. These temporary paths may be cleaned by the OS; dependency/model/config hashes are recorded under `evidence/piper-trial/`. No runtime AI or Piper dependency is needed in the learner app.

## Remaining gates and next work

Refresh both provider allowances before new cloud batches; the latest attempt was blocked by a locked Mac. No supported account-quota CLI/API alternative was established. Do not substitute stale usage or per-response token metrics for account usage. Stop at80% and do not purchase or reset credits.

After refresh: independently review direct-01/direct-02 and the new capture/registry tooling; revise rain into the accepted painted style; continue the remaining447 illustrations in bounded, explicitly captured batches. Complete human listening/adjudication and canonical app identity/import before invited use. Mascot decisions are not a dependency.

Typed equivalents are linguistically correct but do not automatically demonstrate recall of the specific target lemma. Recognition, hints, reveal and self-rating remain separate evidence. Single-letter words do not receive meaningless shuffled-letter challenges. The app lane owns grading runtime, scheduling, accounts and sync.

Only dictionary-owned content/tooling and authorized dictionary handoffs were changed. No app screens, shared root dependencies, original prototypes, main promotion or publication were changed/performed.
