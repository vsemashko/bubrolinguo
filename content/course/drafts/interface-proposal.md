# Course interface proposal v0.1 — 2026-09-12

Candidate only; serialization waits for the app lane's versioned contract.

- Course `course.pl.en-ru.v1`; topic `topic.pl.a1.introductions`; lessons `lesson.pl.a1.introductions.01`–`.09`.
- Nine lessons: greet; names; ask a name; courtesy; how are you; where from; repair a conversation; meet at a café; integrated encounter.
- Each lesson has 8–10 short interactions, 120–300 second design budget, explicit prerequisites, EN/RU prompts, canonical Polish answers and finite authored variants. No fuzzy semantic grading. Incorrect material returns after intervening questions, with no lives. Missing Polish marks alone is accepted with spelling feedback; incorrect marks are not broadly stripped.
- Five types: `choice`, `matching`, `fill_blank`, `typed`, `listening` (choice or transcript response). Stable option IDs, unambiguous left/right matching IDs. Grade a matching item all-or-nothing in the assessment.
- Prompts, translations, hints and explanations are `{en,ru}`. Polish is target-language content. Hide transcript until listening answered/revealed; reveal during assessment invalidates that item's score. Replay is allowed.
- Media: local relative path, media ID, SHA-256, bytes, MIME, transcript, voice/tool provenance, duration, generation/review/rights status. Asset existence is separate from pronunciation and device playback acceptance.
- Skip: ten fixed questions cover lessons 01–06; pass at 8 unlocks lesson 07 plus replay/access to 01–06. Does not mark 07–09 completed; never unlocks later outline topics. 7 preserves earned boundary. No XP or word recall credit for bypass.
- Temporary story roles: `role.guide`, `role.newcomer`, `role.cafe-host`. Canonical mascot IDs pending. Scenes: first meeting, café greeting, asking someone to repeat, goodbye. Need neutral listening/encouragement/success/retry states with reduced-motion equivalents; no canonical character design owned here.
- Dictionary references must be resolved against published word/sense IDs. Candidate lemmas: cześć, dzień, dobry, wieczór, widzenie (phrase do widzenia), imię, mieć, nazywać się, jak, się, być, miło, poznać, dziękować, proszę, przepraszać, tak, nie, dobrze, świetnie, co, u, ty, a, skąd, z, Polska, mieszkać, Warszawa, rozumieć, powtórzyć, wolno (slowly), mówić, po polsku, kawa, woda. Course phrases may reference several lemmas; contextual forms never replace dictionary recall forms.

Sample: prompt EN “Say hello to a new adult neighbour during the day.” / RU “Поздоровайтесь днём с новым взрослым соседом.” Choice: `Dzień dobry!` correct; `Do widzenia!` departing; `Dobranoc!` before sleep; `Dziękuję!` thanking. Explanation EN “Dzień dobry is a polite daytime greeting.” / RU “Dzień dobry — вежливое дневное приветствие.”

Integration request: publish canonical contract path/version and stable word IDs; confirm skip boundary representation and the five response shapes before bulk export.
