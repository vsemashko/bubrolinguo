# Independent authored-language review v1

Date: 2026-09-12. Reviewer: independent Codex language evaluator, model review; **not a human/native-speaker certification**. Scope: exhaustive text review of the four hashed sources below. No authored/product files changed. No audio was listened to, no device playback tested, no learner timed, no paid or Ollama calls made.

**Overall: FAIL pending editorial corrections; human acceptance BLOCKED.** Canonical Polish is sound, but several prompts/accepted-answer sets and one contextual translation need correction. A review PASS below means no issue found within this bounded textual scope, not independent empirical validation.

## Calibration completed before verdict

| Seed | Verdict and reason |
|---|---|
| Mam na imię Anna. | PASS: first-name introduction; Anna remains nominative in this naming construction. EN “My first name is Anna”; RU “Меня зовут Анна.” |
| Jestem z Polski. | PASS: origin uses z + genitive; Polska → Polski. EN “I am from Poland”; RU “Я из Польши.” |
| Mieszkam w Warszawie. | PASS: static residence uses w + locative; Warszawa → Warszawie. EN “I live in Warsaw”; RU “Я живу в Варшаве.” |
| Mam jeden kot. for “I have one cat” | FAIL: the animate masculine direct object and numeral need accusative: **Mam jednego kota.** Both jeden and kot are wrong here. |
| Pije wodę. for “I drink water” | FAIL as canonical translation: pije is third-person singular; **Piję wodę.** is first-person singular. Crucial grading distinction: the policy intentionally accepts missing marks, so learner input “Pije wodę” may be accepted with canonical spelling feedback for “Piję wodę”. That is a tolerance decision, not proof the canonical third-person form means “I”. |
| Jestem z Polska. | FAIL: required genitive is Polski, not nominative Polska. This is not a missing-diacritic difference. |

Calibration references: [NCK on naming constructions](https://nck.pl/projekty-kulturalne/projekty/ojczysty-dodaj-do-ulubionych/ciekawostki-jezykowe/miec-na-imie--nazywac-sie-), [polski.info prepositions](https://polski.info/grammar/prepositions?hl=en), [WSJP PAN kot, accusative kota](https://wsjp.pl/index.php/haslo/podglad/29368/kot/5136345). Naming and case sources were opened during this review. The seed corrections are reviewer judgments, not claims that all seed strings occur in this authored package.

## Snapshot and exhaustive coverage

SHA-256, measured at review:

| Source | SHA-256 |
|---|---|
| tools/content/course/authored.py | 3d504d80af61499a185fa8b35573e11f7445c4a8b91a2993a36b3cac79670298 |
| content/course/outline.md | c9864adb7372e904c382a94e54693d482d243074e3745ad5db2c294d88333941 |
| content/course/drafts/authoring-policy.md | b865854b610ec5dd86478778426df7bc7452055a1e920edcc86505453df767f9 |
| content/course/sources.md | 8481f8ba43b694ea36deb0771c3c6f284325c79df32235c79ee36906be0a842b |

Read all 9 lesson titles/support blocks, all 72 lesson items, all 10 assessment items, every EN/RU prompt/explanation, 100 choice options across 25 items, 33 pairs across 11 matching items, all 3 explicit variants, 37 bilingual translation entries, and all 3 stories (20 turns: 4/10/6, plus titles/context/interaction copy). Read all 32 A1–B2 outline rows, four C1 extension entries, prerequisite/assessment sections, complete authoring policy and source register. Counts verified by loading the local pure-data authoring module with bytecode disabled. No sampled-only material remains in the assigned textual scope.

Lesson inventory: each has 8/8 reviewed. Types total: 21 choice, 10 matching, 15 fill-blank, 9 listening scripts, 17 typed. Assessment: 4 choice, 1 matching, 2 fill-blank, 1 listening script, 2 typed.

| Reviewed unit | Text disposition |
|---|---|
| L01 greeting | Canonical forms/register and choice keys pass. |
| L02 naming | Canonical forms pass; literal RU grammar explanation could be smoother (F6). |
| L03 asking names | Forms pass; future-topic promise mismatch (F4). |
| L04 courtesy | Forms/keys pass; generic typed thanks too broad (F2). “Dziękuję” does contain two ę letters. |
| L05 wellbeing | Forms/keys pass; listening comma fairness (F7). |
| L06 origin/residence | Cases/keys and authored variants pass; title register drift (F6). |
| L07 repair | Canonical forms pass; finite answer restriction needs clearer wording (F2). |
| L08 café | Forms/keys pass; water variant and story sense gap (F2–F3). |
| L09 integration | Forms pass; role prompt, word order and developer copy need correction (F1–F2, F5). |
| Assessment Q01–Q10 | All keys correct, no untaught L07–L09 prerequisite; Q05 fairness issue (F2). |
| 37 translations / 3 stories | All reviewed; contextual Proszę sense missing (F3); other meanings appropriate. |
| Full outline / policy / sources | Proposed progression and limited CEFR claim coherent; timing and cut score unvalidated. |

## Category decisions

| Category | Status | Evidence/limit |
|---|---|---|
| Canonical Polish grammar/spelling | PASS | All model answers, story turns, support chunks and 3 variants grammatical for intended contexts. Incorrect forms occur only as distractors. |
| Natural Polish/register | PASS | Short formulaic speech appropriate; requests somewhat instructional but usable. Formal/informal distinctions mostly explicit. |
| EN/RU correctness and editorial parity | FAIL | F1, F3, F4; minor F6. |
| Choice/matching answer uniqueness | FAIL | All 25 choice keys and 11 matching mappings have one intended answer; F1 prompt does not express the first-person role it grades. No second defensible offered key found elsewhere. |
| Typed/blank answer fairness | FAIL | F2; F7 requires policy adjudication. Existing three variants are valid. |
| Prerequisite sequence | PASS | L01–06 build introductions and wellbeing, L07 repair, L08 café with recall, L09 integration; stories appear after relevant chunks or within their introducing lesson. |
| 2–5 minute design intent | PASS | Eight short interactions and 150–240-second estimate plausibly fit; no lengthy reading. |
| Actual timing/effectiveness | BLOCKED | No novice EN/RU timing study; retries, typing and story/audio replay can exceed five minutes. |
| Assessment content/8-point boundary definition | PASS | Blueprint aligns with lessons 01–06 and narrow next-lesson access, with limitations below. |
| 8/10 empirical validity / runtime unlock | BLOCKED | No learner calibration or grading/unlock execution in this review. |
| Source/CEFR claim restraint | PASS | Original authorship stated; later topics explicitly planned, speaking deferred; no CEFR certification inference. License/authorship verification is a separate lane. |
| Audio pronunciation/transcript/device delivery | BLOCKED | Text scripts reviewed only. |
| Required human language acceptance | BLOCKED | No human adjudication supplied. |

## Precise findings

**F1 — required, L09 item 01, authored.py:154.** EN “Introduce Jan” and RU “Представьте Яна” normally ask someone to introduce a third person. The keyed “Cześć! Mam na imię Jan” instead introduces oneself. Replace with “Reply as Jan. Introduce yourself.” / “Ответьте от имени Яна. Представьтесь.” Other choices are not correct alternatives, but elimination should not be required to infer the assigned role.

**F2 — required, response constraints leave valid answers unaccepted.** Policy says finite translation grading is constrained; several prompts remain broader than their sets. Add explicit variants or narrow both locales to the precise taught construction/word count:

- L04 item 06 and assessment Q05 (lines 99, 170): generic “Thank you” / “Спасибо” allows informal **Dzięki**; neither specifies register nor one taught word. Q05 can affect the 7/8 boundary. Use “Use Dzię…” or clearly require the taught neutral one-word form if variants are unwanted.
- L08 item 06 (147): **Poproszę o wodę.** satisfies “Use Poproszę…” and requests water. The accepted set contains only Poproszę wodę. [WSJP PAN poprosić](https://wsjp.pl/index.php/haslo/podglad/7573/poprosic/4606437/o-przysluge) explicitly records both direct-object and o + accusative constructions. Alternatively specify the two-word request.
- L09 item 05 (158): **Proszę wolniej mówić.** preserves the meaning and specified Proszę beginning; accept that word order or explicitly constrain it. This is reviewer grammatical judgment, subject to human adjudication.
- L07 item 08 (137): **Proszę o powtórzenie.** meets “Please repeat / Use Proszę…” but is absent. Specify the two-word infinitive request or accept the nominal request. The general principle applies to extra optional subjects/emphasis: the presence of one subject variant in L06 does not mean arbitrary expanded sentences are promised elsewhere.

Do not loosen all grading to semantic guesses. Existing variants **Ja jestem z Polski**, **Skąd ty jesteś**, **Bardzo dziękuję** are appropriate. Other taught exact chunks and constrained single-word blanks have clear model answers; this finding is about transparent instructions, not an obligation to accept every possible paraphrase.

**F3 — required, café story turn 07 (240), translation entry (195), L04 support (92).** The host says Proszę before the customer's Dziękuję, apparently handing over the order. English needs **Here you are**, whereas the only translation lists “Please / You're welcome”. Russian “Пожалуйста” works. Add the serving sense to support/translation or use a story-specific gloss; show handing-over context. [Cambridge/K Dictionaries proszę](https://dictionary.cambridge.org/dictionary/polish-english/prosze) directly documents this sense. Polish dialogue itself is natural.

**F4 — required, L03 support (80–81).** EN says formal name questions come in “a later topic”; RU promises “в следующей теме” (the next topic). Outline A1.02 does not explicitly promise them. Change RU to “в одной из следующих тем”; also prefer “Формальные вопросы” or “Вопросы при обращении на вы” over implying informal questions are impolite.

**F5 — required editorial cleanup, L09 support (152–153).** Learner-facing support explains temporary mascot roles and design approval. Remove this production-process sentence from both locales; retain actionable practice guidance. It adds reading burden without supporting the language task.

**F6 — minor polish, no wrong target answer.** L06 RU title (115) is “Откуда вы?” while teaching Skąd jesteś/Откуда ты. Use “Откуда ты?” or a neutral topic title. L02 item07 explanation (76), “я есть / ты есть”, is a literal grammatical gloss, not idiomatic Russian translation; label it literal and note Russian usually omits the present copula, or explain first/second person without “есть”. L03 title “Спросите имя” is understandable but “Спросите, как зовут собеседника” reads more naturally.

**F7 — human policy decision, L05 listening item04 (109).** “Dobrze dziękuję” would fail the stated internal-punctuation rule against “Dobrze, dziękuję”. Punctuation is not an audible word, and the prompt requests the words heard. Add that explicit unpunctuated variant or tell learners this is dictation requiring punctuation. This item is practice only; Q10 has no internal punctuation. Missing-mark tolerance otherwise usefully avoids keyboard barriers, but cannot be described as proof of grammatical-person discrimination (see calibration).

## Assessment interpretation and human gates

Weights by objective: greetings 3/10, naming 2/10, asking a name 1/10, courtesy 1/10, wellbeing 1/10, origin/residence 2/10. Recognition comprises four choices and one three-pair all-or-nothing match; retrieval comprises two typed, two blanks and one listening transcription. Every assessed form is in L01–06. Repair and café are intentionally excluded because L07 is next. No speaking, spontaneous interaction or general placement is measured.

A score of eight may coexist with zero evidence for both origin/residence items, or both naming items, or the single wellbeing item plus another miss. This is acceptable only as the expressly documented **content bypass**, not mastery of each objective. At 8–10 grant L01–07 access and bypass L01–06; at 0–7 preserve progress. Keep any greater existing boundary. The 80% threshold is a product rule, not validated psychometrics. Repeated immutable items and replay make the assessment low-stakes recall evidence; do not imply a standardized placement test.

Before invited use: (1) native Polish human and competent EN/RU editor adjudicate F1–F7 and the amended hash-bound content; (2) verify exact/missing-mark/variant grading and 7/10 versus 8/10, all-or-nothing matching, reveal invalidation, and progress preservation in the app; (3) listen to every unique recording and check transcript fidelity and natural delivery; (4) test Safari/native playback and offline behavior; (5) time novice EN and RU learners including support, stories and retries. These are independent gates; model text review cannot satisfy them. No further unreviewed text remains within this snapshot, but later edits require a focused re-review.
