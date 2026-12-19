# Dictionary interface proposal v0.1 (DRAFT)

Worktree: /Users/vsemashko/.codex/worktrees/743f/bubrolinguo
Revision: b28a9f701d8960e7d4ee6f08ff8fe4400904870b (detached HEAD)
Ownership: content/dictionary/** and tools/content/dictionary/** only.

Propose stable wordId and meaningId strings, independent of pack and EN/RU source language. One entry per lemma + part of speech + explicitly selected sense; inflections are forms, not entries. MVP counts 500 distinct lemmas (one chosen sense each), avoiding inflated polysemy counts. Future distinct senses get new meaningIds; existing histories retain their IDs. Proposed IDs pl-dom-noun / pl-dom-noun-house pending app contract.

Entry needs: lemma; partOfSpeech; meaning {en,ru}; senseCue {en,ru}; forms [{label,value}]; example {pl,en,ru}; acceptedAnswers [dictionary forms only]; packIds; frequency {sourceId, sourceLemma, rank|null, selectionReason}; media {illustrationId|null,audioId|null}; review {language,visual,audio,human,flags}. Missing media/review means BLOCKED, never complete. Immutable contentVersion and answerPolicyVersion belong to import/session artifacts. Pack membership carries no progress.

Practice metadata: typed dictionary-form recall; letters with repeated letters preserved; four unique Polish options with one correct meaning; translation-only recall hiding PL/example/images/audio/alt text until reveal, offering typing or reveal/self-rating. Record exercise type, hints/reveal, self-rating, result, stable meaningId, eventId and pinned contentVersion. App owns scheduler and canonical normalization.

App lane dependency: please publish stable IDs/schema and answer-policy identifiers with fixture example; draft sample can be adapted, bulk serialized content waits for matching version.
Mascot dependency: please publish selected illustration tokens/reference and validated export path. Dictionary needs object, action, quality and abstract relation scenes, no answer text; begin dom, woda, iść, dobry, pod, nie. No bulk media generation before style and COST-2 sample gate.

Evidence: legacy minimal seed contains incorrect “Mam jeden kot” and “Pije wodę” translated as first person. No old text/media reused. Codex observed 17% used; refreshed Ollama 5.45% (16.35/300); no Ollama dispatch. Built-in macOS voice detected but redistribution gate is unsuitable under Apple's system-voice terms; investigate free alternatives.

Status: IN_PROGRESS, zero accepted entries. Next: sourced policy, enriched small sample, dependency-free validation, independent evaluator. Missing media, style handshake, contract handshake and human review remain BLOCKED gates.
