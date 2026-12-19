# Independent course-tool review v1

**Overall tooling verdict: FAIL — two malformed inputs can receive successful validation.** Assessment-oracle behavior tested here is PASS. Course release, pronunciation, real app/server grading, playback and integration remain BLOCKED/unproven.

Reviewed locally on 2026-09-12, final observation **16:34:06 UTC**. Scope: `validate.py`, `assessment_oracle.py`, `media_manifest.py`, their two test files, and `content/course/README.md`. Only this report was written. No products, exports, paid APIs, Ollama calls or dependencies were changed. Language review was outside this assignment.

## Evidence and bounded verdicts

| Area | Verdict | Evidence |
|---|---|---|
| Existing regression suite | PASS | `PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s tools/content/course -p 'test_*.py' -v`: 20 tests, 0 failures; includes all 1,024 binary credit masks. |
| Current authored source | PASS, structure only | `validate.py` exits 0: 9 lessons, 72 lesson items, 10 assessment items, 3 stories, no reported errors. |
| Assessment 7/8 unlock | PASS, oracle only | Independently used actual wrong responses, reversed submission order and every prior boundary 1–9: 18 cases. Seven preserves prior access; eight grants at least lesson 07 without reducing existing access. No completed-lesson, word-recall or outline-topic credits granted. |
| Matching scoring | PASS, oracle only | All six permutations of the three-pair assessment item: identity earns one point; each other permutation earns zero for the item. No partial matching credit. |
| Assessment malformed payloads | PASS, bounded probes | 12 additional mutations reject with `ValueError`: null submission, list/null IDs, missing response, extra client pass flag, negative/float choice, numeric reveal, null text/matching, Boolean/out-of-range pair indexes. Seven invalid prior boundaries also reject. |
| Missing Polish marks | PASS, stated oracle policy | All nine mark-to-base mappings accepted with spelling feedback; reverse added marks rejected. ASCII `z` is accepted for both `ź` and `ż`; interchanging those two accented letters is rejected. Existing tests cover case endings, negation, extra text, NFC and explicit variants. This is mechanical grading evidence, not language acceptance. |
| Malformed authoring robustness | FAIL | Missing/empty matching text is falsely accepted; some other malformed structures raise instead of returning diagnostics. See findings. |
| WAV inspection robustness | FAIL | Truncated PCM falsely passes inspection. Silence and a genuinely short WAV correctly reject. See findings. |
| Strict media release gate | PASS as a blocking gate | `media_manifest.py --require-complete` exits 1 with `BLOCKED`, accepted=0. `acceptedForRelease` remains false independently of decoding. |
| Python syntax | PASS | In-memory `compile()` of all six Python files; no bytecode written. No separate lint/typechecker run. |

## Actionable findings

1. **P2 — Reject incomplete WAV payloads before declaring decode PASS.** `tools/content/course/media_manifest.py:25` reads frames but line 30 computes duration from the declared header count. Reproduction: create mono 16-bit PCM at 1,000 Hz containing 1,000 samples of value 1,000; truncate the resulting file to its first 46 bytes (44-byte header plus one sample). `inspect()` returns `durationMs=1000`, `peakPcm=1000`, `bytes=46` successfully although only 1 ms of audio exists. `build()` would therefore set `decodeStatus=PASS`. Require returned byte count to equal declared frames × channels × sample width, reject incomplete frames, and derive/check duration against actual data. Add truncated/even and odd-byte fixtures. This does **not** bypass the current hard-blocked release gate.

2. **P2 — Require nonempty Polish text in every matching pair.** `tools/content/course/validate.py:81` checks uniqueness but never checks the presence/type/content of `pl`. Independently deepcopy `LESSONS`, then either set `lessons[0]['items'][1]['pairs'][0]['pl']=''` or remove that key. Both calls to `validate(lessons=lessons)` return `[]`. Require a nonempty string before uniqueness checks, and add both regressions. Otherwise an unusable matching question receives authoring PASS.

3. **P3 — Preserve structured failure reporting for malformed files/data.** Setting a choice option to `None` or adding integer `17` to a text item's variants raises `TypeError` during normalization; removing a lesson's `items` or `objective` raises `KeyError`. An empty WAV raises `EOFError`, which `build()` does not catch. These cases fail execution rather than grant credit or release, but lose the promised item/file diagnostic report. Guard dependent checks after type/key failures and handle expected decoder errors, including `EOFError` and incomplete-frame errors. Add regressions asserting explicit failure results rather than uncaught exceptions.

## Snapshot and documentation

Audio generation was concurrently progressing. The strict-command observation initially contained 3/10 generated files, 303,236 bytes; the **16:34:06 UTC** snapshot contained **8/10 generated, 8 decode PASS, 0 accepted, 858,464 bytes**. These are observations of the existing inspector, whose corruption gap is documented above, not pronunciation verdicts or the final production count. Two files were absent at that snapshot. README's three-file/locked-Mac narrative matched the initial state and needs refresh after exports finish; it was not treated as a stable final inventory claim. README correctly distinguishes content oracles from backend enforcement and decoding from auditory acceptance.

## SHA-256 at final observation

Hashes were unchanged between initial and final reads. Python paths below are relative to `tools/content/course/`.

| File | SHA-256 |
|---|---|
| `authored.py` (source) | `4907fe4b1b50ba83603f4e875ea98e208b32e03ac6bdfec5e92b97f2c1385792` |
| `validate.py` | `903abb53f2fe166aeefec33eb4d792afa53179a3a759e5d0e7a1f424b3ae90a8` |
| `assessment_oracle.py` | `84c7abe370a4972353dd96c17752321ef7f56283f2b2d4226503beb32f09c16a` |
| `media_manifest.py` | `414cf58a50437b83957987aabc1f720bad95e23fd0878eaabdf55c398d392a27` |
| `test_validate.py` | `a4bbcd623b353883e7f9a0ccd9264f94642e209c6fcb48c5c3c8c5fb8ce6cbf6` |
| `test_assessment.py` | `ab00aa0ea576b0608320d9f62d3c29d7f7917b830c6693c1e70f58205434c0fc` |
| `content/course/README.md` | `9da4ecc930c7f7f16b8e0081f3fb47379ab6fef2eba1bfe3d0cee2f33767f9fd` |

Repair findings 1–3 and rerun both existing tests and these malformed-input probes before claiming tooling robustness PASS. App conformance, canonical IDs/import, pronunciation, human review and device/offline playback need separate evidence regardless of that repair outcome.
