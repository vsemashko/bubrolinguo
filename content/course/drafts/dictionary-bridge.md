# Dictionary bridge — source references, canonical IDs pending

Status: DRAFT integration request; not new dictionary entries. Canonical wordId/meaningId are owned by dictionary/app lanes and must be resolved before release import. Do not infer IDs from normalized spelling at runtime.

The course needs stable references for the selected senses below. Inflected course strings are contextual practice; standalone recall retains the lemma. Locale switching and pack membership must not create another identity.

| Context in the authored course | Dictionary lemma/reference needed | Sense/context |
|---|---|---|
| kawę | kawa | coffee as drink |
| wodę | woda | water as drink |
| Polski | Polska | country of origin, proper-name entry if catalogue includes it |
| Warszawie | Warszawa | city of residence; course-local proper name if outside the 500 |
| mam / masz | mieć | have; phrase mam/masz na imię |
| jestem / jesteś | być | be; introducing/locating a person |
| nazywam się | nazywać się | bear a name |
| imię | imię | first/given name |
| mieszkam | mieszkać | reside |
| rozumiem | rozumieć | understand |
| powtórzyć | powtórzyć | repeat an utterance |
| mówić | mówić | speak |
| wolniej | wolno | slowly (adverb), comparative; not permission ‘wolno’ |
| poproszę | poprosić | request an item politely |
| dziękuję | dziękować | thank |
| przepraszam | przepraszać | apologize / excuse oneself |
| proszę | proszę | courtesy formula with request/thanks/handing-over contexts; avoid collapsing senses without review |
| cześć | cześć | informal salutation, not honour |
| dzień dobry / dobry wieczór / do widzenia / dobranoc | phrase references | Greeting/farewell formulas can remain course-local phrases; do not create artificial word-count entries. |
| co słychać / miło mi / tak sobie | phrase references | Formulaic wellbeing/introduction expressions; dictionary component references optional after sense review. |
| tak / nie / dobrze / świetnie | respective lemmas | affirmative, negative, wellbeing evaluation |
| skąd / jak / co / ty / ciebie / z / w / u / a / czy | respective lemmas; ciebie → ty | Question, pronoun, preposition and conjunction senses; contextual tokens retain source identity. |

Dictionary lane's v0.1 proposal was read. It proposed lemma+POS word IDs and distinct meaning IDs independent of source locale/pack. Once the app freezes the canonical grammar, map these source references explicitly; unresolved course-local phrases/proper names must not inflate the 500-word catalogue or mint guessed global IDs.
