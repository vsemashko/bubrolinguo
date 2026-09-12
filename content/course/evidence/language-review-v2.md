# Independent authored-language follow-up v2

Date: 2026-09-12. Reviewer: independent Codex language evaluator. **Text verdict: PASS for the reviewed snapshot, with human acceptance and integration gates still BLOCKED.** This is model review, not native-human certification.

This focused follow-up closes findings F1–F7 from [language-review-v1.md](language-review-v1.md). That report remains unchanged and supplies exhaustive baseline coverage, calibration, primary references, and assessment limitations. The follow-up reviewed every repair in both locales and its affected prompt, answer, variants, explanation, support and story context. It does not claim a second independent full-corpus review.

## Source snapshot

SHA-256:

| Source | Hash |
|---|---|
| tools/content/course/authored.py | 4907fe4b1b50ba83603f4e875ea98e208b32e03ac6bdfec5e92b97f2c1385792 |
| content/course/outline.md | c9864adb7372e904c382a94e54693d482d243074e3745ad5db2c294d88333941 |
| content/course/drafts/authoring-policy.md | b865854b610ec5dd86478778426df7bc7452055a1e920edcc86505453df767f9 |
| content/course/sources.md | 8481f8ba43b694ea36deb0771c3c6f284325c79df32235c79ee36906be0a842b |

The three supporting documents retain their v1 hashes. Historical v1 report hash: `fb0bc90f06e0c079be81720600ef3923c9696f8120582fef498ad9cdaca448a4`.

Counts remain 9 lessons × 8 exercises, 10 assessment items, 37 translation entries, and 3 stories with 20 turns. Explicit variants increased from 3 to 7. Counts and changed variant arrays were inspected by loading the local pure-data module with bytecode disabled. No product/source files were edited by this reviewer.

## Findings disposition

| Finding | Decision | Verified repair |
|---|---|---|
| F1, L09 item01 | PASS / closed | Both prompts now explicitly say to reply as Jan and introduce oneself. The first-person keyed answer and explanation agree; other options do not answer the task. |
| F2, L04 item06 and assessment Q05 | PASS / closed | “Neutral, one-word” thanks addressed to an adult stranger now identifies the taught Dziękuję response and excludes the informal Dzięki and multiword thanks raised in v1. EN/RU constraints align. |
| F2, L07 item08 | PASS / closed | Proszę o powtórzenie is an explicit variant alongside Proszę powtórzyć. Both meet the request and required opening. |
| F2, L08 item06 | PASS / closed | Poproszę o wodę is an explicit variant alongside Poproszę wodę; both grammatical requests preserve water as the requested object. |
| F2, L09 item05 | PASS / closed | Proszę wolniej mówić is accepted alongside Proszę mówić wolniej; meaning and requested opening preserved. |
| F3, courtesy support / Proszę translation / café context | PASS / closed | EN now includes “Here you are”; EN/RU support explains handing something over; café context explicitly identifies the host handing over water. The story sequence and Russian Пожалуйста fit that use. The matching item still legitimately teaches two other senses, without claiming they are exhaustive. |
| F4, L03 support | PASS / closed | RU now says “в одной из следующих тем”, matching EN’s later-topic promise, and explicitly describes addressing someone as вы. |
| F5, L09 support | PASS / closed | Production/design-approval copy removed from both locales; useful encounter guidance remains. |
| F6, L02 explanation / L03 and L06 titles | PASS / closed | RU now explains first/second person and “связка в настоящем времени”; the initially revised ambiguous “настоящая связка” was corrected before this snapshot. Titles naturally describe asking a name and Откуда ты, matching the taught register. |
| F7, L05 listening item04 | PASS / closed | Dobrze dziękuję is an explicit comma-free variant. Canonical punctuation remains in the transcript. This accepts the spoken words without changing global punctuation normalization. |

The three newly accepted grammatical variants are consistent with the v1 review and references. [WSJP PAN poprosić](https://wsjp.pl/index.php/haslo/podglad/7573/poprosic/4606437/o-przysluge) supports the alternative object construction; [Cambridge/K Dictionaries proszę](https://dictionary.cambridge.org/dictionary/polish-english/prosze) supports the serving sense. Those references were retrieved during v1; no additional source retrieval was needed for this follow-up.

## Current category verdicts and limits

- **PASS:** canonical Polish; natural Polish/register; repaired EN/RU alignment; choice/matching task clarity; the identified typed-answer fairness cases; prerequisites; 2–5-minute design intent; narrow assessment blueprint and documented 8/10 access boundary.
- **BLOCKED:** actual novice timing, learning effectiveness, empirically justified cut score, runtime grading/unlock behavior, audio pronunciation/transcript fidelity through listening, device/offline playback, and required human acceptance.

The assessment remains a ten-item bypass of L01–06, with 8/10 exposing L07; it does not establish mastery of every objective or any CEFR level. The v1 weighting and blind spots remain unchanged. Missing-diacritic tolerance remains intentional: accepting learner “Pije wodę” against canonical “Piję wodę” does not make the former a correct canonical first-person translation.

No unresolved textual blocker from F1–F7 remains at this hash. A native Polish reviewer and competent EN/RU editor must still adjudicate the final snapshot before invited use under the authoring policy. The app lane must verify the added variants, neutral-thanks prompt delivery, matching/reveal rules, and 7/10 versus 8/10 progress preservation. Every unique recording still requires auditory review; no audio was listened to or played on a device in either language review. Any later source edit invalidates this exact-snapshot verdict until its affected text is reviewed.
