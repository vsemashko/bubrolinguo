# Independent course-tool repair review v2

**PASS for the bounded tooling repairs and regression checks below. Release remains BLOCKED.** This supersedes the open tooling findings in `tool-review-v1.md` for the exact code hashes recorded here; v1 remains historical evidence. No real app/server, pronunciation, auditory fidelity, device playback or integration PASS is claimed.

Observed **2026-09-12 16:36:50 UTC**. Only this report was written; malformed fixtures existed in a temporary directory, and module paths were patched in memory. No course products, audio files, paid services, Ollama requests or dependencies were changed. README was being updated independently and is outside this repair verdict.

## Retest results

| Check | Verdict | Evidence |
|---|---|---|
| Full regression suite | PASS | `PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s tools/content/course -p 'test_*.py' -v`: **24 tests, zero failures**. Includes assessment's 1,024 credit masks, 7/8 boundaries, matching all-or-nothing, missing marks and malformed submissions. |
| Current authored structure | PASS | `validate.py` exits 0, errors=[]: 9 lessons, 72 lesson questions, 10 assessment questions, 3 stories. Source hash is unchanged from v1. |
| v1 finding 1: truncated WAV acceptance | PASS, repaired | Independent one-second mono 16-bit PCM fixture at supported **22,050 Hz** passes intact. Truncating to one complete sample, one byte of a sample, removing the final sample, or removing the final byte all produce explicit `decodeStatus=FAIL`, inventory `FAIL`, strict CLI return **1**. This covers even and odd truncations at both ends of payload length. |
| v1 finding 2: matching Polish text | PASS, repaired | Independently tested blank, whitespace-only, missing, null and integer `pl` values. All five return nonempty error lists identifying the matching phrase requirement; none return successful validation. |
| v1 finding 3: malformed-input reporting | PASS, repaired for tested cases | Null choice option, integer variant, missing lesson `items`/`objective`, null lesson/item and null matching meaning now return nonempty diagnostic lists without escaping exceptions. Four null top-level inputs (`lessons`, `assessment`, `stories`, `translations`) also return errors. Empty and non-WAV files produce inventory `FAIL` and strict return 1 rather than escaping decoder exceptions. |
| Missing-media gate | PASS as a blocking gate | A temporary directory with no WAVs produces all records `BLOCKED`, inventory `BLOCKED`, strict return **2**. No accepted flags are granted. |
| Actual media gate | PASS as a blocking gate | Actual local inventory: **10 required, 10 generated, 10 PCM decode PASS, 0 accepted, 1,063,352 bytes**. `media_manifest.py --require-complete` prints `BLOCKED` and exits **2**. |
| Python syntax | PASS | In-memory `compile()` succeeds for all seven Python files below; no bytecode written. No independent lint/typechecker executed. |

No remaining blocker was found in the requested repair cases. The validator's catch-and-report fallback gives a generic first-error diagnostic for some malformed shapes rather than accumulating every field failure; this is a diagnostic-quality limitation, not false acceptance in the tested cases. These bounded probes do not establish complete schema coverage for arbitrary future authoring data.

Assessment implementation and authored content hashes are unchanged from v1. Therefore the v1 independent wrong-answer boundary, permutation and mark-policy evidence still applies; the complete regression suite was rerun against this candidate. Media hashes below identify the inspected local bytes, not proof that each waveform speaks its labeled script correctly. Auditory review, human acceptance and app conformance remain separate outstanding gates.

## Code/source SHA-256

Paths are relative to `tools/content/course/`.

| File | SHA-256 |
|---|---|
| `authored.py` | `4907fe4b1b50ba83603f4e875ea98e208b32e03ac6bdfec5e92b97f2c1385792` |
| `validate.py` | `7278fedd0470f4703d53609d5a1bbe758f0cda27411b472a32b813a4df2c285c` |
| `assessment_oracle.py` | `84c7abe370a4972353dd96c17752321ef7f56283f2b2d4226503beb32f09c16a` |
| `media_manifest.py` | `c56ceef74229e38a31713e3d2bfdf9a129ce0df92427c74c016a1c42dc3710f9` |
| `test_validate.py` | `590bdda244ae9cca00cd623d240573e6bd50f0529b93023cb916f78279bcd1cb` |
| `test_assessment.py` | `ab00aa0ea576b0608320d9f62d3c29d7f7917b830c6693c1e70f58205434c0fc` |
| `test_media.py` | `020434c4f976b00a7c623f3551073d4fdf122058003d9eeb2debfe4a16e348d2` |

## Inspected audio snapshot

Paths are relative to `content/course/media/`.

| WAV | Bytes | SHA-256 |
|---|---:|---|
| `greeting.wav` | 69,676 | `4474266bbb93b22564432c59555a94636c82500a16cccb93639a96f3ed6c6a22` |
| `first-name.wav` | 115,756 | `d32f08215480f6aa2270864fb3a6e87456e1b584dca3e7af051901df4c1e8be6` |
| `ask-name.wav` | 117,804 | `cd23f2d601efab261f3256ead7bd16714394b4ac364432b89788d8e988ca13ed` |
| `thanks.wav` | 103,468 | `75072aeba3b1c9d8f9163eef4de93e23dc851445587780622525755591738b57` |
| `wellbeing.wav` | 139,308 | `3929227923f4b177e0beae9b7f03af703335ff6b834e68bc9fb0a30a912ff98c` |
| `origin.wav` | 113,708 | `e9ad0139b2cfad5358fecd17aaa7ed97e9b2da226fffe629a23682fa1085da22` |
| `repeat.wav` | 104,492 | `83ab7d35e33700251bc3d2c152e3750633ddf143d0653f73acd14b95ac8de278` |
| `water.wav` | 94,252 | `3fd9ba4a212002a104cc3d95a7676a0d62bfcb3429b08659701e42dbe1eb7034` |
| `nice-to-meet.wav` | 55,340 | `283164cc8f044ed08f8646130ffb62c84fcad9bcfbdbd412cac9c4e94d27f6be` |
| `full-name.wav` | 149,548 | `f21e5c42ceabb52dc2789df30af841070c544b2cfc6b332b484fef6c513833b3` |
