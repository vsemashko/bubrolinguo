# Initial topic plan v1.0.0

Course proposal `course.pl.en-ru.v1`; topic proposal `topic.pl.a1.introductions`. These are source identifiers awaiting canonical app contracts. Both source-language paths use the same Polish questions, answer policy and learning identity. All 72 exercise prompts, support text and feedback are authored in English and Russian.

| Lesson | Prerequisite | Outcome | Eight-item sequence | Design time |
|---|---|---|---|---|
| 01 Hello and goodbye | None | Distinguish polite daytime/evening greetings, informal greeting and farewell. | choice, match, choice, blank, listen/type, type, choice, type | 150–200 s |
| 02 Say your name | 01 | Introduce a first/full name with a requested taught phrase. | choice, blank, match, listen/type, type, blank, choice, type | 160–220 s |
| 03 Ask a name | 02 | Ask a first name informally, reply, and acknowledge meeting someone. | choice, blank, match, listen/type, choice, type, blank, type; first-meeting story | 170–240 s |
| 04 Small courtesies | 03 | Thank, apologize, answer thanks, distinguish yes/no. | choice, match, blank, listen/type, choice, type, match, choice | 150–210 s |
| 05 How are you? | 04 | Ask about wellbeing, give a short response and return the question. | choice, match, blank, listen/type, choice, type, blank, type | 160–220 s |
| 06 Where are you from? | 05 | Distinguish origin/residence using fixed Polish case chunks. | choice, match, blank, listen/type, choice, type, blank, type | 170–230 s |
| 07 Ask for another try | 06 completed **or** 8/10 skip pass | State non-understanding and request repetition/slower speech. | choice, match, blank, listen/type, choice, type, blank, type | 160–220 s |
| 08 A quick café exchange | 07 | Greet, select/request water or coffee, thank and leave. | choice, match, blank, listen/type, choice, type, choice, type; café story | 180–250 s |
| 09 Meet, chat, and continue | 08 | Integrate names, wellbeing, origin/residence, repair and café phrases. | choice, listen/type, blank, choice, type, blank, match, type; meet-again story | 180–250 s |

The source file is [authored.py](../../tools/content/course/authored.py); the generated [review copy](drafts/review-copy.md) includes every item, key, variant and EN/RU explanation. Durations include first-pass support/feedback and short story reading. They are design estimates; optional explanations, retries, accessibility needs and learner pace are untimed and can exceed five minutes. No empirical timing PASS is claimed.

## Recall and correction

Earlier phrases recur after intervening material: greetings in café; names in the final encounter; repetition at the café; courtesy/wellbeing/origin in the final lesson. This is deliberately short varied practice on an ordered path. Missed material gets correction and later retry without hearts or lives. The app owns persistence and retry queue behavior described in [authoring policy](drafts/authoring-policy.md).

Lessons can practice `kawę`, `wodę`, `Polski`, `Warszawie`, `masz`, `jesteś`; standalone word recall must retain dictionary forms `kawa`, `woda`, `Polska`, `Warszawa`, `mieć`, `być`. The course does not create separate word-learning histories for inflections. Phrase references map to dictionary word/meaning IDs when available, not to pack-specific IDs.

## Assessment identity and access

The ten fixed questions are source IDs A01–A10 in order. Canonical app IDs must map one-to-one; never renumber an already downloaded version. The assessment covers all six objectives in lessons 01–06: 3 greeting, 2 naming, 1 asking names, 1 courtesy, 1 wellbeing, 2 origin/residence items. One item may have several matching pairs but still gives at most one point.

Use first answers, with any hint/answer/transcript reveal removing that item's point; replay alone is allowed. Calculate against a pinned server-trusted content version. At 8–10 points allow access through lesson 07 and bypass 01–06; at 0–7 preserve the prior boundary. Higher prior progress survives either outcome. The assessment never grants completed lessons, word recall credit or access to later outline topics. See [assessment oracle](../../tools/content/course/assessment_oracle.py) and its exhaustive content-level tests. App/backend conformance is still a separate gate.

The result is a low-stakes bypass of taught content, not validated placement or proof of conversational/speaking mastery. The fixed assessment intentionally excludes later repair/café material because the next active lesson is 07.

## Character/scenario handoff

Three recurring role placeholders are used: guide, newcomer and café host. The guide/newcomer can map to the mascot lane's guide/curious peer, and café host to a calm peer playing a host. Story guests' Anna/Jan names are explicit role-play names, not canonical mascot names. Mascot lane owns final IDs, names and designs. Text dialogue remains functional while role mappings are pending; no character image/animation is claimed delivered by the course lane.

Scene beats: friendly first meeting; repeat a café question without embarrassment; exchange wellbeing at a later meeting. Suggested reaction meanings: greet, listen, encourage, correct, retry, celebrate. Reactions must not change scores, shame the learner, block controls or require motion to communicate state.
