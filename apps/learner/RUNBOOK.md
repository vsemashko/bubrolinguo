# Bubrolinguo learner — bounded feasibility candidate

## The course

The [B1 course](http://127.0.0.1:8086/) opens without an account. The screen with
accounts and the sample course is at [?account](http://127.0.0.1:8086/?account).
It has two
topics, Meetings and plans, and Home and neighbours. It uses the same player, checks and server as Cichy koncert and keeps its own progress
on the device. The [course plan](../../docs/superpowers/specs/2026-12-24-course-plan-design.md)
explains the levels and lesson types.

### On a phone, through Tailscale

`tailscale serve --bg --https=8086 http://127.0.0.1:8086` opens the running course at
`https://<this Mac>.<tailnet>.ts.net:8086` for the devices of the tailnet, and not for the
internet. It outlives a restart; `tailscale serve --https=8086 off` ends it. The server itself
still listens on this Mac only. The AI check, speech recognition and the log answer the owner
of the Mac alone: [local-request.mjs](scripts/local-request.mjs) compares the user whom
Tailscale names in the request with the one signed in here.

### The same progress on every device

- Each browser keeps the whole progress and works without a connection. When the learner comes
  back to a page, or has answered, it meets the copy on the server: `course-progress/now.json`,
  which git ignores. [course-progress.mjs](scripts/course-progress.mjs) only takes a new copy from
  a device that knows the present one, so nobody writes over what they have not seen.
- When two devices have both gone on, the browser puts it together
  ([merge.ts](src/concert/merge.ts)). It remembers the copy both had when they last met, so
  it knows what is new and what has been removed. Finished lessons, first results and
  known words only ever grow. When two devices have different versions of the path,
  a lesson taken for credit takes priority over a preview. Otherwise an open lesson
  resumes at the furthest answer and closes when finished elsewhere.
- A page that is left open keeps still until somebody touches it: otherwise it would read aloud what
  is being answered on the phone.
- The first change of a day leaves the progress of the day before as `2026-12-27.json`, for 14 days.
  With such a file in place of `now.json`, finished lessons, results and words that have been lost
  come back to the devices.
- **This is the learner's real progress.** An automated browser (`navigator.webdriver`) does not take
  part, but any other browser on this server does. To try something out, run a server of your
  own: `PORT=8099 COURSE_DATA=$(mktemp -d) node apps/learner/scripts/serve.mjs`.

### Lessons

- [The route](src/course/course.ts) starts each topic with its first two units together.
  Each new pair is followed by one unit from each earlier unfinished topic, newest
  first. Up to four topics overlap. The remaining topics take turns until the
  module is complete. Keep units in story order in each topic file. Use stable
  lesson IDs for progress, since adding a topic can move a unit to a new position.
- Reviews use earlier units on this path. When two exercises have the same priority,
  a unit that has contributed fewer exercises wins. The one-week memory check still
  covers a single completed topic.
- Lessons are data in [topic-01](src/course/topic-01/) and [topic-02](src/course/topic-02/). A unit has six short ones, ten
  exercises in each apart from the story and radio. `npm test` checks every unit:
  counts, the mix of exercises, buildable tiles, both languages and both genders.
- An ordinary lesson, the 1st, 3rd and 6th of a unit, begins with its **debut**: ten
  exercises in `debut/uNlM.ts` that tell one small comic story, from understanding to
  a free answer. [What makes a lesson good](../../content/course/lessons.md) has the
  rules and says where they come from, and `npm test` applies those in
  [debut-check.ts](src/course/debut-check.ts).
- Two of the ten exercises start with a recording. In each debut, `listening.first`
  gives their numbers in the story and `listening.again` their numbers on later
  visits, counting from one. Both places need a self-contained scene and a
  comprehension question for reading. On repeat visits the first is a conversation
  between at least two characters. Check every variant at both places.
- Give one of the two recordings a target in [listening.ts](src/course/listening.ts).
  Use the task ID and the zero-based line index. Use `phrase` for two to seven
  words, or `gap` for one word that occurs just once in its line. Translate the
  sentence shown in the feedback into Russian and English. The Polish answer
  comes from the recording script. [The tests](tests/course-transcription.test.ts)
  check all variants, including the reading alternatives.
- A tap on **Replay line** repeats the target speaker alone. Slow playback
  repeats the whole scene at 0.72×. Dictation accepts missing Polish marks,
  punctuation differences and changes in case. A different word, ending or
  word order goes back into the queue. A written alternative asks about the
  scene and has its own choices, hint and explanation.
- Each radio lesson opens with four expressions to match. The six pieces of
  the story now include a seventh conversation in which a new guest speaks
  with a familiar character. [Radio guests](src/course/radio-guests.ts) inserts
  this question before the ending. Its ID ends in `.08` so old sessions keep
  the same queue and earlier mistakes still point to the original questions.
- In the radio and selected listening scenes, full-speed playback follows one
  continuous performance. Tap **Voices only** to remove the location and phone
  effects. Slow playback and a tap on a transcript line also use clean takes.
  A stalled mix falls back to the current turn. Opening the transcript before
  answering still counts as a hint.
- After its debut a lesson is never the same twice. Each of its ten places has four
  exercises: the one in `unit-N.ts`, and an easier, a similar and a harder one in
  `variants/`. When the lesson opens, [variety.ts](src/course/variety.ts) takes one the
  learner has not met yet. How hard it is follows the last answers: a mistake counts as
  much as four right ones. Reviews take from the same stock.
- The review in a unit is put together when it opens: mistakes first, then the
  expressions that are due, then new sentences and whatever was met longest ago.
  Comprehension questions written for reviews also switch to reading in place.
  An expression comes back after 1, 3, 7, 16 and 35 days, and the day after a mistake.
- The second lesson of a unit is a story, in `stories.ts` of the topic. A narrator
  tells it, and everybody in the scene, four at most, stands on the stage above the
  text. A narrator's line may carry a `Stage`: the place, who is there, who is at
  the other end of the phone (`far`) and whether it is `dark` outside. Six questions
  in between ask what comes next, which word is missing or whether something is
  true, and the pairs of words close it. `npm test` applies
  [story-check.ts](src/course/story-check.ts): nobody speaks who is not there, and
  the narrator names everyone who comes in. Rooms are those of the characters and
  the sets in [sets.ts](src/mascots/sets.ts), drawn in `assets/mascots/places/`.
- After each unit a character may [call](src/course/topic-01/calls.ts). A call has
  five turns and holds nothing up. The learner speaks or types. The microphone waits
  out a pause, shows the words as it hears them, and a tap sends them at once. The AI
  answers in character. Without it the replies in `calls.ts` listen for a day, an hour
  or a word.
- A week after a topic the path offers ten expressions from memory.
- **Can't listen now** switches the two questions to reading in place, including the
  one already playing. For 15 minutes new lessons also open with written versions,
  and automatic voices, word sounds and feedback cues stay quiet. Reading this way
  earns full credit. **Show text** on a working recording still counts as a hint.
  If playback fails, the question opens as text without starting a pause.
  Dedicated listening practice and radio wait for later. Opening either ends the
  listening pause. **Can't speak now** has its own 15-minute pause.
- Words of an answer can be dragged to another place in it.
- In typed translations the grader allows one letter edit in a word of at least
  four letters, up to one affected word per three words with a minimum of one.
  The grader checks word pairs in `src/concert/twins.ts` in both directions so
  that e.g. `spać` and `spaść` stay distinct. Omitted Polish marks are treated
  separately. A wrong form that earns a correction in a sentence can still fail
  a gap or single-word exercise.

### Words

- Every Polish word in a question, text or line opens its translation. `npm test`
  names the missing ones, and those that two topics translate in different ways.
  From there **More** opens the card of a word that has a page.
- A unit teaches 19 to 21 words. They are in `vocabulary.ts`, and a new unit adds
  its own there. Every word has a page in `dictionary/unit-N.ts` with an
  explanation, short phrases, examples and the usual mistake.
- Endings are never typed by hand. After a change of the vocabulary run
  [word-forms.py](scripts/word-forms.py). After new exercises run
  [word-twins.py](scripts/word-twins.py). Both use the grammatical dictionary SGJP
  through Morfeusz 2 and say at the top how to install it. Then run prettier.
- Every dictionary entry on the web has a living picture in [assets/words](../../assets/words/).
  Unit pictures and the practice hub load with the path. The rest load with the dictionary.
  Register a new drawing under its exact Polish headword in [themes](../../assets/words/themes/).
  Its `draw(t, k)` returns one SVG frame on a 480 × 360 stage. Choose a readable `still` for
  small cards and reduced motion. For a phrase or a function word, illustrate the example
  without writing out the answer. The same picture appears in all themes that share the entry.
  Check the picture at phone width and at the loop boundary. The browser restores the still
  when the tab is hidden or the learner turns on reduced motion. The [picture tests](tests/word-pictures.test.ts)
  check for repeated frames across words, missing motion and conflicting SVG identifiers.
  On a small screen, a long name can sit below its picture. A highlighted expression can span
  several lines inside a speech bubble.
  Pictures illustrate prompts and dictionary entries. Learners recognise words
  in sentences or by ear and choose text answers.
- The **Practice hub** (Центр занятий) is beside the path and never moves it: the
  learner’s mistakes, words, dictations and dialogues by ear, phrases aloud, and
  finished stories, radio and calls. A mistake leaves the list once it is solved at
  the first try without a hint. [practice.ts](src/course/practice.ts) builds the
  sets from finished lessons.
- The **Dictionary** is an album of all words. A word sleeps until the first lesson
  that uses it is finished ([met.ts](src/course/met.ts) finds that lesson), or until
  the learner adds it. The choice is in `profile.study`, only where it differs from
  the default, so a profile without it works as before ([study.ts](src/course/study.ts)).
- A word lesson has ten words: at most six that are due, then new ones, the added
  ones and those from lessons in turn. Every word is recognised, then stands among
  pairs, and at last is found in Polish: 22 exercises, four to five minutes. Only the
  last answer counts for the memory, and the days are 1, 3, 7, 16 and 35. A lesson
  from a dictionary page opens with that word and asks for it on the first recall card.
  [word-lesson.ts](src/course/word-lesson.ts) keeps the order of lessons already in progress.
- Each group of up to five words has one recall card. A new word appears in writing
  before its card. **Type or speak**, **Letters** and, for expressions, **Words**
  share a draft and a memory entry. Dictation starts with the microphone in the
  field. A full spoken match is checked automatically. Without a speech service,
  use keyboard dictation and press **Check**.
- [WordAnswer](src/concert/WordAnswer.tsx) defaults to word tiles for expressions.
  Selecting a method saves it locally. A resumed draft keeps its own method, and a
  single word falls back to **Type or speak** when **Words** is selected.
  Up to four words lie among four false tiles, longer ones
  among three. [decoys.ts](src/course/decoys.ts) takes them from other forms of the
  same words, other prepositions and neighbours in the theme. Tests check that none
  is accepted, but not that none makes good Polish. So read the tiles of new phrases
  and put a word that is also right into `alsoRight`. A tap can finish a partially
  typed word. Typing directly on a physical keyboard opens the field.
  [The draft](src/concert/spelling.ts) keeps repeated words separate and puts commas
  back as the phrase takes shape.
  **Letters** offers one word at a time. The separate one-week review stays unaided.
- Every word has a sentence with a gap, for the units in `gaps.ts`: the word that fits first, then
  two wrong ones in the same form. Exactly one may fit, and a joke counts as fitting.
  So give new sentences to somebody without the key. `npm test` checks that all of
  them are there and that their words have a translation, but not the meaning.
- The 75 **themes** (health, food, money, family and so on) are lists of words in
  [themes/index.ts](src/course/themes/index.ts), and each stands in one of nine sections. A word is
  in every theme that it fits: those written for another place come from `themes/also.ts`. The page
  of a word names all its themes, and a tap opens one. What a theme brings itself, because no lesson has it, is in `themes/parts/<theme>.ts`: the words, a
  sentence with a gap for each, and a sign for native cards. Without a good sign the native
  card shows the word in its sentence. The pages are in
  `themes/dictionary/<theme>.ts` and the translations of all sentences in `themes/words.ts`.
  After new words run `word-forms.py themes` and `word-twins.py`. Once a unit teaches one of
  these words, take it out of the part and leave its name in the theme. The themes have no
  place on the path: `books(topics)` adds them for everything about words, and the road gets the
  plain topics.
- **In Poland** groups everyday vocabulary into seven situations. Each `daily-*` part
  adds 15 expressions and five individual words. The first 20 entries come from that
  part and the remaining ten from related themes. Search also recognises inflected
  phrases such as *wypełniłam wniosek* and *urzędu skarbowego*. For noun phrases,
  `PAIRS` in the forms generator inflects the adjective too. Use `TAILS` when only the
  first noun changes.
- **Slang and chats** groups 140 entries by use. Each `text-*` theme has two
  ten-card sets. Short examples show who is writing to whom. A usage note
  explains tone or gives a neutral alternative. Each theme uses one of its own words as its cover.
- Set `expansion` on a written shortcut to its Polish equivalent. Search finds
  that wording and the headword. Instead of asking learners to recognise a
  written code by ear, the lesson asks for the equivalent in Polish and shows
  both columns of the matching exercise as text. The recall card accepts the
  listed chat spellings. Dictating the full phrase submits the corresponding
  shortcut. Set `readingInText` if an example needs another reading, as
  with *pe wu* in *napisz na PW*. Keep slang that people pronounce normally
  as regular vocabulary.
- **Phrases** includes everyday conversation, idioms, collocations, written
  expressions and proverbs. Each of the four `chat-*` and three new `idioms-*`
  themes starts with 20 expressions and links to ten existing cards. Each new
  entry has a short exchange under **In real life**, a note on usage, translations
  and a gap in context. Keep valid alternative replies in `also` and use `like`
  to separate similar meanings when choosing distractors.
- In an idiom that starts with an infinitive, `verb` inflects the first word and
  keeps the rest of the phrase. This includes the future of *być*, as in
  *będę w siódmym niebie*. Use `other` for fixed replies like *o wilku mowa*.
  For a phrase whose subject can only be a thing, see `THINGS_ONLY` in
  [word-forms.py](scripts/word-forms.py).
- The **3000 most used words** stand in [often.ts](src/course/themes/often.ts), the most used one
  first, and the dictionary shows them a hundred at a time. The ranking comes from two lists of
  frequencies, wordfreq for writing and FrequencyWords (OpenSubtitles) for speech, both CC BY-SA
  4.0. The forms were put together by Morfeusz 2, and the Universal Dependencies treebanks of Polish
  said how often a form such as `mam` belongs to which word. The 2217 words that neither a unit nor
  a theme had are in `themes/parts/often-NN.ts` and `themes/dictionary/often-NN.ts`, in the same shape
  as those of a theme.
- The pages of these words are longer than all lessons together, so every part is a file of its own.
  It comes when somebody opens one of its words ([pages.ts](src/course/album/pages.ts)), and the
  offline copy of the app has all of them.
- A sign is a name from Ionicons, or one with a colon from our own small font: `mdi:…` from Material
  Design Icons and `fa:…` from Font Awesome Free. After a change run `sign-font.py`, which takes
  only the glyphs in use. No two words have the same sign. The licences are in
  [LICENSE.md](src/ui/signs/LICENSE.md). A word that no sign can show (`w`, `że`, `właśnie`) stands
  on the stage itself, with its neighbours in a sentence.

### Look

- Colours are pairs, light and dark, in [palette.ts](src/ui/palette.ts), and `npm test`
  checks their contrast. The browser gets them as CSS variables, and phones stay light.
  The switch is in the settings; without a choice the device decides.
- Sentences are set in Nunito, titles, verdicts and the main keys in Geologica (`display`
  in [paint.web.ts](src/ui/paint.web.ts)). Below 20 px Geologica takes a
  lighter cut (`displaySmall`). `Text` keeps short words with the next one by itself, see
  [type.ts](src/ui/type.ts). Both are under the Open Font License, in
  `public/fonts`, and have Polish and Russian letters. No label is smaller than 14 px.
- Characters, their homes, the road and the word pictures are SVG drawn by code:
  `assets/mascots/`, `assets/scenery/`, `assets/words/`. The native app has fewer of
  them, because it has no SVG.
- Each module has one continuous path. [roadPage](src/course/atlas.ts) shows
  available units in learning order. The blue sign follows the unit in view.
  It opens the outline grouped by topic according to [plan.ts](src/course/plan.ts).
  Unit numbers match the path and restart at one in each module. The book opens
  the unit guide. Browsing leaves progress alone.
- The road keeps the layout of distant units and draws their scenery as they
  approach the screen. The current lesson and incoming call remain measurable.
  [CourseScreen](src/course/CourseScreen.tsx) loads the [dictionary and practice
  materials](src/course/library.ts) separately when needed. The offline copy
  includes them. During installation, the worker requests course audio with
  `?export` so its checksums match the build even as new recordings arrive.
  Online lessons still use the live list. The server keeps hashed scripts from one prior export so a
  page opened during an update can still finish loading.
- During an exercise a character does something that fits it: reads, builds, listens,
  writes. After an answer it stays glad or sorry until the learner goes on. Which
  scene comes next is decided in [show.ts](src/mascots/show.ts).
- The icon is Teodor. There is no web app manifest on purpose: an app that is
  installed from Safari has a storage of its own and would begin without the progress.

### Data

- The local server writes lesson times and reported exercises to
  `apps/learner/course-log.jsonl`, which git ignores. Print a summary with
  `node apps/learner/scripts/course-log.mjs`.

### Speech and writing

- **Practice hub → Speaking** selects up to five single sentences of at most six
  words and 50 characters. Repeat each by ear, then recall it from its translation.
  The listening round has separate task IDs so that repeating a model does not
  count as independent recall. A listening pause skips straight to the translations.
  Matched words are highlighted and the remaining words stay hidden until requested.
- In fixed-answer exercises allow eight seconds for speech to start, three seconds
  of silence for repetition or a full-length mismatch, and five for an unfinished
  translation. The bar appears after two seconds of silence and resets on speech.
  The local recorder measures sound. Without that meter the browser uses speech
  events and changes in the transcript. Tap **Stop** to end a take immediately.
- A shorter accepted answer still counts. Otherwise a take with fewer words than
  the model is saved as an unfinished draft. **Continue speaking** appends to it,
  **Start over** replaces it, and typing re-enables manual checking. A phrase
  completed across recordings has no single audio clip to score for pronunciation.
- **Speak** starts Polish dictation directly from a word bank. The microphone
  inside a field does the same. A short answer is replaced on a new take. A free
  answer grows by one sentence at a time. **Undo dictation** restores the text
  before the latest take. The word bank keeps its own selection. Only the submitted
  wording goes into the lesson history.
- During the first round, answer a character aloud in each of the 30 ordinary
  lessons. Lessons 1 and 3 of a unit also invite a free spoken response at the
  end. Lesson 6 opens a written response. On later rounds one of the translations
  opens with a microphone. **Type it** and **Can’t speak now** let the learner
  give a written answer to a spoken turn without losing the question.
- **Repeat after me** plays a model. Hearing or revealing the model before
  submitting counts as a hint. Listening to **My recording** does not. The
  latest recording lives only in memory on supported browsers until the next take,
  a hidden tab or the end of the exercise. Native devices use keyboard dictation.
- For a free answer, the tutor checks the meaning and gives one suggestion
  about content, grammar, natural phrasing or tone. **Revise** returns the learner
  to the draft with that suggestion. **Show example** reveals one possible answer.
  If the tutor is unavailable, compare or edit the answer and continue. The draft
  can be checked later in Practice.
- The result screen offers an optional [continuation](src/course/continuations.ts)
  after each ordinary lesson. A request to a friend can become an email, and a
  change of plans can call for a spoken reply. The learner’s previous wording goes
  with the new task. [After a story or broadcast](src/course/after-scenes.ts),
  retell the story in character or write a message about what happened. Revisit any
  of these 50 activities in **Practice hub → In your own words**. The original
  lessons and their scores stay independent.
- [Production practice](src/course/production.ts) tracks the expressions in
  checked answers. A mistake brings the target back the next day. **A different
  situation** in Practice and one open slot in a unit review revisit due expressions
  in other contexts, at intervals of 1, 3, 7, 16 and 35 days. Completing a choice
  or a word bank does not clear a pending spoken or written recall.

### Pronunciation

Open **Practice hub → Check pronunciation** on the local web app. Listen to the
character at normal or slow speed and record the line. The five-phrase check
compares the audio directly with a Polish reading of the displayed text. It
bypasses the browser recognizer and the AI tutor. Revisit any phrase from the
summary. Only its last rated take counts, and skipped or unrateable lines are
shown separately. Closing the check discards the results.

In ordinary lessons and word cards, the last take gets its own expandable
**Pronunciation** note. The recognizer selects a valid wording for a fixed answer.
If the words differ, check the transcript before trying again. A free reply uses
the words recognized in that take. A transcription mistake can make that reference
unreliable. Use **Record again** to replace the last part of a longer draft.
Editing the text or changing input method clears the note. Pronunciation cannot
affect the answer grade, word memory or course path. Calls and timed tests skip it.

The [local comparison](scripts/pronunciation.py) needs the existing Whisper
installation, ffmpeg and the macOS Polish voice Zosia. Check for the voice with
`say -v '?'` on the Mac. The browser sends the recording and a short reference
to the same local server at `POST /speech/pronunciation`. The reference sound is
synthesized in a private temporary directory and removed immediately. The learner
audio remains in memory. An unavailable service leaves dictation and typing
independent of the comparison.

The comparison aligns normalized intermediate Whisper encoder frames with dynamic
time warping. It measures the match across the take and its weaker parts, allowing
for differences in speed. The three broad bands describe acoustic similarity.
A suggested word marks a passage to replay. It cannot diagnose a particular
phoneme or measure accent, and the bands have no CEFR or exam interpretation.
Short words, background noise and unusual voices are harder to compare. For
silence, clipping, unreliable alignment, or takes longer than 30 seconds, try
a shorter or clearer recording. The signal tests run from the repository root
with `apps/learner/.speech/venv/bin/python apps/learner/scripts/test_pronunciation.py`.

### Sound trainer

Open [Practice hub → Sound trainer](http://127.0.0.1:8086/?sounds=1) at any time.
Select a row of sounds, then use the arrows to change the words within it.
There are 18 sets. These links open the first set for each contrast.

| Sounds | Example | More sets |
| --- | --- | --- |
| [s / sz / ś](http://127.0.0.1:8086/?sounds=kasa) | kasa, kasza, Kasia | proszę / prosię, sok / szok, sala / szala, sanie / sianie |
| [c / cz / ć](http://127.0.0.1:8086/?sounds=plac) | płac, płacz, płać | cała / ciała, czary / ciary, tacka / taczka |
| [z / ż / ź](http://127.0.0.1:8086/?sounds=zebra) | zebra, żebra | żarna / ziarna, koza / kozia |
| [l / ł](http://127.0.0.1:8086/?sounds=laska) | laska, łaska | lata / łata, pola / poła |
| [y / i](http://127.0.0.1:8086/?sounds=byc) | być, bić | pył / pił, wyje / wije |

**Compare** plays every word in the set. Tap a word to start with it and see
a pronunciation tip. **Slowly** plays at 0.72×. **Sound by sound** plays the
short excerpts in order. Select a word to hear just its excerpt twice. The
[University of Łódź](https://www.poradnia-jezykowa.uni.lodz.pl/szczegoly/ortograficzny-zapis-spolglosek-miekkich)
explains why the trainer highlights *si*, *ci* and *zi* before another vowel.
For the pronunciation cues see the [LMU Polish phonetics examples](https://www.phonetik.uni-muenchen.de/studium/skripten/languagedemos/Demos/polish.html)
and [Jassem’s description of Polish](https://doi.org/10.1017/S0025100303001191).

**Listen** plays each option twice in shuffled order. Choose a word, then
replay any of the alternatives. This mode needs no microphone or model.
**Speak** records on the learner’s device. The speech server on the Mac
checks words, including when a phone opens the app over Tailscale. Each
take goes to the same origin at `POST /speech/contrast` with a fixed set
ID in `x-polish-group`. The worker receives no target index or transcript.

The region of interest depends on the sound and its position. A final
affricate in *płacz* includes the transition from the preceding vowel.
For *być* and *bić* the comparison focuses on the vowel. The server uses
the full word to check the context. The original *s / sz / ś* sets use
Zosia as before. Other sets combine Zosia’s reference with Karolina’s
recording. Conflicting decisions, weak matches, noise and close ties
leave the take unrated. These hints have not been calibrated against
teachers’ ratings of learners. A connection failure still allows replay.

Replay or replace a recording before moving on. Only the last confirmed,
rated attempt counts. Audio stays in memory and is discarded on leaving
the word. A difficult sound returns in a different word after three days.
Reminders stay on this device under `bubrolinguo:sound-trainer:v1:<owner>`
and contain only a sound pair, group ID, count and due time. The trainer
does not write to lessons, the course log or the learner profile.

[The index](public/sound-audio/index.json) fixes the order for the app,
server and worker. Whole words use Karolina's local course voice. To rebuild
the listening excerpts after replacing a word, run
`apps/learner/.speech/venv/bin/python apps/learner/scripts/sound-fragments.py`
from the repository root and check for unused clips. Run
`apps/learner/.speech/venv/bin/python apps/learner/scripts/test_contrasts.py`
for signal and abstention tests.

### Speech

- What the learner says is taken down by Whisper on this Mac. Install it once with
  `npm run speech:install --workspace @bubrolinguo/learner`: it needs Apple silicon,
  Python 3.10 to 3.13, ffmpeg and 4 GB, and keeps everything in `.speech`, which git
  ignores. The local server finds it by itself. A sentence takes about 1.5 seconds. The
  model loads when an exercise that can be spoken opens, and leaves the memory after
  fifteen idle minutes.
- The browser can show words as they are said. For exercises with a fixed set
  of answers, a full match stops recording and submits the answer immediately.
  This includes accepted variants. Otherwise the app waits for Whisper when
  available and applies the same check to its transcript. Free replies and
  answers that need corrections stay editable until **Check**. Video calls
  have their own hands-free turn taking.
- The local Whisper service discards audio after transcription. In fixed speaking
  drills and word cards, the local comparison log keeps the two transcripts when
  both listeners respond. Free dictation is excluded from that log. The browser's
  own recognition may send audio to its provider, including Google in Chrome.
- Chrome's recognition ignores a fake microphone and takes the real one. Automated tests
  have to replace `webkitSpeechRecognition` before the page loads.

### Radio performances

The [radio audio pack](public/radio-audio/) contains the clean turns of ten
guest conversations and the continuous mixes for radio and selected ordinary
scenes. Original guest voices and location recordings were created with Sound.
Keep private voice references and continuation files outside the repository.
The regular course recordings remain in `public/course-audio`.

Run these from `apps/learner`. The first checks script fingerprints, turn timings
and media checksums. The remaining commands rebuild the mixes in a temporary
directory with ffmpeg and the existing Python voice environment. Start with
the clean turns in the pack and a complete set of source lines for the scenes.

```sh
node --experimental-strip-types scripts/radio-audio.mjs
staging=$(mktemp -d)
cp -R public/radio-audio "$staging/"
node --experimental-strip-types scripts/radio-audio.mjs --score |
  .speech/voice-venv/bin/python scripts/radio-mix.py "$staging/radio-audio"
```

Audition the new files, especially interruptions and short final consonants.
Check the decoded AAC for peak overshoot. Keep only the files referenced by
`index.json` and `tracks.json`, along with those two manifests. Validate the
installed pack again and export the learner so offline copies receive both.

### Voices

- Every character has a voice of its own: a sample and its text in `scripts/voices/`.
  [course-voices.py](scripts/course-voices.py) reads a line after the sample with
  VoxCPM2, an open model (Apache 2.0) that runs on this Mac, lets Whisper write it down
  again and repeats what has come out wrong. The files go to `public/course-audio/`,
  which git ignores.
- `node --experimental-strip-types scripts/course-voices.mjs` counts what is ready,
  `--missing t01u1` lists the lines of a unit for the generator, and `--prune` forgets
  the recordings of lines that nobody says any more. Use `--missing-listening`
  to record the listening questions in ordinary lessons, all their variants
  and the review questions. Add a unit ID to limit the list. A unit takes about 45 minutes, and
  it can be stopped at any time. In `apps/learner`:

  ```bash
  node --experimental-strip-types scripts/course-voices.mjs --missing t01u2 \
    | .speech/voice-venv/bin/python scripts/course-voices.py .speech/voice-model .speech/model
  ```

- That environment is Python 3.11 with `mlx-audio==0.6.13` and `mlx-whisper==0.4.3`, and
  the model is `VoxCPM2-8bit` of the MLX community on Hugging Face, 3 GB.
- The local server gives away new recordings at once, without an export: reload the page.
- A line whose pitch is more than 1.5 times off the sample is spoken again, so
  nobody slips into another voice.
- Before a sample is taken for a character, measure it. The first Bociana had a
  pitch of 150 Hz, which is a man's: "a low dark mezzo-soprano" in the
  description was enough for that. Women of the cast lie at 210 to 310 Hz, men
  at 85 to 140 Hz.
- Measuring is not listening. Let a model that takes in sound choose blind (GPT Astra
  does), and let it hear real lines of the course after each sample, not the samples: three
  of the four samples that had won by themselves lost when they had to speak. Put a few
  sounds first whose content only you know, to see whether it hears at all.
- Hiss, whistles and the tone of a sample come back in every line, and without silence at
  its end its last syllable slips into the next line. [voice-sample.py](scripts/voice-sample.py)
  cleans a recording, brings its tone half of the way to the common one and adds the
  silence. Run it for every new sample, and put its text into `voices.json`.
- Every line is levelled to -21 LUFS, with only its peaks held down (a rough voice like
  Rudek's was up to 3 dB too quiet without that), and gasps between words are softened. The last
  consonant of „list” is a faint click after a gap: `trimmed` looks for it, a plain
  threshold cuts it off.
- In a whole sentence Whisper guesses a garbled first word from the rest and calls it
  right. The script lets it hear the first 0.6 and 0.9 seconds alone, which shows such a
  word. Lines that never pass are named at the end: `listen to`. „Rutku” for „Rudku” is
  right: that is how it is pronounced.
- What the model misreads as it is written goes into `SPELL`: „Dzejson” is given as „Jason”.
- What has no recording is read by the browser in its own Polish voice.
- A talk whose lines are all recorded begins by itself and stops at the answer. After a
  right answer the character says the line that has been chosen for him.

## Cichy koncert

The [local course](http://127.0.0.1:8086/?concert=1) is part of the learner.
It can run without Docker or a Supabase account. Run the export and loopback
server from the [root instructions](../../README.md#try-cichy-koncert).
Choose RU or EN on the path. **All lessons** previews any upcoming scene
without moving the completion boundary. A score of 8/10 in the optional jump
test opens unit 4. Earlier units remain available. **Practice** includes
mistakes, audio, speaking, words and optional challenges. The two-player
round uses one device.

Local progress, paused exercises and ungraded writing are stored separately
for guests and each signed-in learner. A guest shares the local browser
profile. The prototype does not write Supabase completions or migrate guest
data on sign-in. Use one tab at a time. Clearing site data removes these drafts.
For offline web use, load the exported learner online once, wait for the
service worker to finish installing, then reopen the same URL. Online, a page
load always gets the latest export.

**Practice → Meet the voices** plays the seven cast members together or
individually. **Sound check** plays eight turns, including two distinct lines
from Pan Rudek. **Lesson clips** plays one short excerpt per character.
The 77 lesson lines and eight extra turns in [concert-audio](public/concert-audio/)
use the same seven private OpenAI Sound voices. The pack includes
edited mono AAC files and an index keyed by character and exact Polish text.
The raw sessions, private voice references and continuation files stay out of
the application and repository.

The player assembles radio conversations from the same clips used for
individual turns and keeps each speaker on replay and slow playback. Newly
generated AI replies and missing clips on web use the device's Polish browser
voice with approximate character settings. That voice differs from the cast.
Native devices use the published clips through the configured media server.

For a new line, use the matching saved voice in Sound. Check the Polish
wording and listen for changes of speaker or clipped sounds. Put the edited
M4A in the pack under `<actor>-<first 20 lowercase SHA-256 hex digits>.m4a`.
The index key is `JSON.stringify([actor, text])`. Remove superseded files from
the pack. From the repo root, verify and re-export:

```sh
npm run concert:audio -w @bubrolinguo/learner
npm run learner:export
```

The check is read-only. It makes no requests to Sound and never generates
replacement speech.

### Word recordings and feedback

The speaker switch in a lesson remembers the device setting for short
sounds and word pronunciation. The line speaker still works independently.
Only plain Polish strings are spoken as option tiles. Use bilingual labels
for translations. Put lowercase forms and phrases in the lesson glossary,
including Polish diacritics. Add tested expressions to the task’s
`noGloss` even if they span several entries. Placement hides all glosses.

Run these from `apps/learner` with Node 24.24.0. The checker reads the
same generated word banks and branches as the player.

```sh
node scripts/word-audio.mjs --list
node scripts/word-audio.mjs --missing
node scripts/word-audio.mjs
```

1. Save the missing list before recording. Use the existing Polish Karolina
   voice in Sound, with a dry, neutral dictionary reading at a steady level.
   Keep the same voice for every batch. For 300 new forms allow 12 batches
   of 25, about ten minutes of raw speech plus any retakes. Each batch is
   50 seconds. Use one timed row per entry starting at `2 * i + 0.35` seconds
   (zero-based), ending at `2 * i + 1.24`, or 1.52 for longer words and 1.85
   for phrases. Capitalize the initial and add a full stop for the read.
   Keep raw takes and private continuation files outside the public pack.
2. Split the WAV at two-second boundaries and listen against the saved list.
   Trim silence leaving about 55 ms before and 95 ms after speech, fade
   the outer 12 ms and match active speech to about −18 dBFS RMS. Check
   initial consonants, stress, nasal vowels and endings. Retake unclear
   entries. Encode each edited mono WAV with ffmpeg, then measure the decoded
   peak and reduce gain if needed to stay below −2 dBFS.

   ```sh
   ffmpeg -i edit.wav -ac 1 -af highpass=f=60 -ar 44100 -c:a aac -b:a 96k -movflags +faststart word.m4a
   ffmpeg -i word.m4a -af volumedetect -f null -
   name="$(shasum -a 256 word.m4a | cut -c1-20).m4a"
   mv word.m4a "public/word-audio/$name"
   ```

3. Map each exact key from the list to `/word-audio/<name>.m4a` in
   [the index](public/word-audio/index.json), using the 20 hex digits
   above as the name. Run the checker without flags, then rebuild the
   web export and native bundle because the player imports the index.
   A missing clip uses Polish browser speech on web and stays silent
   on iOS. Native playback uses the same media base URL as the cast.

The three original [feedback sounds](public/concert-cues/) were recorded
as separate cues in one Sound take, trimmed and leveled as mono WAVs.

### Dictation and writing

With Whisper installed, see [Speech](#speech), it takes the dictation.
Browser dictation is started only on request, may depend on the browser vendor's speech service
and checks a matching answer automatically. Other transcripts stay editable.
Keyboard input is always available. On
native devices, use keyboard dictation. Native clips use the configured
media server. The player grades words and meaning. The optional [pronunciation
comparison](#pronunciation) is separate.

**Check with AI** explicitly sends a written or transcribed answer, task,
reference answer, rubric and up to four previous replies in the current
lesson to the local Node server. It uses the owner's existing ChatGPT login
through Codex App Server on PATH. It accepts same-origin HTTP requests from
loopback only and does not fall back to API keys. The service processes one
request at a time. Use this on the owner's trusted Mac. Expo dev servers and
remote clients do not provide this local endpoint. **Compare without AI**
shows an example. In the regular path, these responses remain in Practice
for later feedback and are excluded from graded scores.

Source material and delivery status are in the [pilot notes](../../content/course/iteration-01/README.md).

## Original sample session

This Expo/Supabase learner uses real local authentication and persistence.
The three sample exercises and synthetic tone are engineering fixtures.

## Start the web candidate

Prerequisites: Node **24.24.0**, npm lockfile, Docker engine (tested29.3.1), Python3. Use `ASDF_NODEJS_VERSION=24.24.0` when invoking commands here. The bootstrap selects it for asdf automatically.

```sh
bash apps/learner/scripts/bootstrap.sh
```

This installs from the lockfile, initializes only the pinned Supabase CLI2.117.0, starts project `bubrolinguo-learner-7550`, applies pending local migrations, preserves `.env.local`, verifies the fixture media, checks/builds the learner and serves [the app](http://127.0.0.1:8086). Repeat setup preserves learner records. It never invokes the legacy databases or resets data. The preview binds loopback by default.

If the stack and dependencies already exist:

```sh
export ASDF_NODEJS_VERSION=24.24.0 EXPO_NO_TELEMETRY=1
bash supabase/scripts/local.sh start
node apps/learner/scripts/configure-local.mjs
npm run learner:export
node apps/learner/scripts/readiness.mjs
npm run learner:serve
```

For editing, `npm run learner:web` starts Metro web8085. **Offline browser restart requires the exported preview8086**, including its service worker. First load installs the shell. Online, a page load takes the current export; offline, or when the server does not answer within 2.5 seconds, it takes the saved shell. Starting a lesson verifies the bundle, media bytes and SHA256, and shell before labeling it offline-ready. Corrupt/missing media, storage errors and incomplete shell remain recoverable errors/online-only states.

Ports: API55431, PostgreSQL55432, Studio55433, Mailpit55434, shadow DB55430, exported web8086, web development8085, native Metro8081. Public client config is `.env.local`; never use a service-role key in Expo. Native Simulator can use127.0.0.1. Real-device testing requires a reachable development host and deliberate LAN-only configuration.

Create a local test account at [?account](http://127.0.0.1:8086/?account), open its confirmation email in [Mailpit](http://127.0.0.1:55434), then sign in. Recovery links use the same local mail capture. This proves no external mail delivery. The backend provider test uses random disposable `example.invalid` addresses and never sends external email.

## Lesson characters

The [sign-in screen](http://127.0.0.1:8086/?account) introduces all seven characters. Tap the Course character
to replay a greeting. During a lesson, the character beside each prompt reacts
to the answer. The opening character returns for the completion celebration,
which you can also replay. Reduced motion uses a still for each action.

[Assignment rules](src/mascots/assignment.ts) use the saved session ID to
draw three characters for a general lesson. A new run can have a different
cast. Retrying, resuming offline and syncing keep the original assignment.
The learner stores no character preference.

The playable sample pairs a greeting from Karolina or Szarlotka with a house
question from Teodor or Dzejson. A third character joins them. Those moments
also work on their own in Words and Practice. The [Introductions draft](../../content/course/drafts/interface-proposal.md)
includes scenes where familiar pairs can appear with a guest. Those lessons
remain unpublished. Match by scenario or lesson ID, independent of exercise
format, translated prompts and grading.

In the course, the exercise ID picks the character, so a repeated exercise brings back
the same one. That character also reads the words aloud.

The [animation guide](../../assets/mascots/pocket-pals/) covers the shared
vector artwork and how to rebuild the bundled native sheets.

## Verify and reset deliberately

```sh
export ASDF_NODEJS_VERSION=24.24.0
npm run learner:check
npm run test --workspace @bubrolinguo/learner
npm run lint --workspace @bubrolinguo/learner
bash supabase/scripts/local.sh test
bash supabase/scripts/local.sh lint
python3 supabase/scripts/provider-test.py
```

The SQL suite rolls back. Provider tests retain their random disposable local accounts and completions. Database reset is a separate **destructive local-only** action:

```sh
bash supabase/scripts/local.sh reset
```

The reset wrapper rejects linked/remote projects, an unexpected project ID, extra arguments, a different CLI version and unknown commands. It resets only `bubrolinguo-learner-7550`; do not run it while a device test relies on that data. This does not clear IndexedDB/SQLite; stale bundles after a DB reset cannot sync and need an explicit disposable test reset in the browser/app. There is no automatic deletion of unsynced work.

## iPhone Simulator and physical iPhone

Selected compatible set: Expo 55.0.31, React 19.2.0 (19.2.5 in the combined workspace), React Native 0.83.10, Xcode26.2, CocoaPods1.17.0. iOS runtime26.3.1 was downloaded from Apple because26.2 was unavailable. Expo55 supports iOS15.1+, but this lane has not verified all supported OS/device versions. Actual user's phone model/OS remains required evidence.

```sh
export ASDF_NODEJS_VERSION=24.24.0 EXPO_NO_TELEMETRY=1
export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer
cd apps/learner
npx expo prebuild --platform ios --no-install
pod install --project-directory=ios
xcodebuild -workspace ios/Bubrolinguo.xcworkspace -scheme Bubrolinguo \
  -configuration Release -destination 'platform=iOS Simulator,name=iPhone 17 Pro' \
  -derivedDataPath .native-build ONLY_ACTIVE_ARCH=YES ARCHS=arm64
xcrun simctl install booted .native-build/Build/Products/Release-iphonesimulator/Bubrolinguo.app
xcrun simctl launch booted com.bubrolinguo.learner.dev
```

Release configuration bundles JavaScript, which is necessary to test offline restart without Metro. Debug builds use `npx expo start --localhost --port8081`. The Expo wrapper's window activation failed on this machine after a successful initial build; direct Xcode/simctl build/install and CUA UI inspection are used instead. Generated `ios`, Pods, build products and Expo caches are ignored; npm dependencies and a reviewed native Podfile.lock snapshot pin the selected dependency set.

Physical iPhone remains a human/device gate. In Xcode, open `ios/Bubrolinguo.xcworkspace`, sign into the user's Apple account, choose their free **Personal Team**, select the connected unlocked iPhone, enable Developer Mode when iOS requests it, choose a unique bundle identifier if needed and build/run. The user must handle Apple credentials, device trust and provisioning prompts. No Apple Developer Program purchase, App Store submission or paid EAS build is used. Free Personal Team provisioning is time-limited; re-sign/reinstall as required. Verify preservation of app data separately when replacing a provisioned app.

For a physical-device LAN run, set `EXPO_PUBLIC_SUPABASE_URL` to a host address reachable from the phone, and `EXPO_PUBLIC_MEDIA_BASE_URL` to the same host's8086; expose only the isolated local services on a trusted LAN after reviewing existing binding/firewall settings. Rebuild Expo after env changes. Do not substitute these local HTTP test URLs for production HTTPS. Confirm actual phone sign-in, audio, download, termination/reopen, outbox retry and cross-device progress. Simulator results do not satisfy the physical-device gate.

## Google and recovery provider gate

Email/password/recovery code and local real-provider tests exist. The Google button uses Supabase OAuth with PKCE and the browser/native callback. To complete real Google testing, the user must supply/configure an owned Google OAuth project/client and consent/test-user settings, and configure the isolated Supabase provider. Register the Supabase callback `http://127.0.0.1:55431/auth/v1/callback` for local web testing and the exact configured managed callback for any future hosted project. Allow app return URLs8085/8086 and `bubrolinguo://auth/callback`; native OAuth must be exercised in this built app. Existing provider identity linking rules are not replaced by app email matching. No automatic identity merging is implemented. Google, safe account-linking, external SMTP/hosting and zero-extra-cost invited use remain unverified.

## Contracts and product boundary

- `packages/content-contracts/CONTRACTS-v0.md` and `examples/handshake-v0.json`: draft0.1.0 proposals and peer alignment; `src/index.ts` is the executable bounded import validator.
- `packages/learning-domain/decisions/ADR-001.md`, `scheduler-oracles.json`: independently reviewed assessment8/10, configurable10/day, persisted timezone, FSRS5.4.2 parameters and delayed-event policy.
- `supabase/API.md`: actual fixture RPCs, canonical bundle digest extension and explicit backend limits.
- `apps/learner/evidence/`: independent decision/implementation review and executed verification evidence.

Due-first selection, overlapping identity and scheduler replay have deterministic domain tests. **Server daily reservations, multi-device daily caps, full review-event replay, assessments with reviewed questions and all word exercise modes are not integrated**: the accepted E1 real-Google/physical-device gate remains open. Current lesson/word bundles use the same three engineering exercises; word bundles give no course credit. The planned next node and A2–B2 markers are not runnable or claims of a B2 curriculum. Media is a440Hz test tone, not pronunciation acceptance. No mascot asset or meaningful dictionary illustration is fabricated.

User switching hides account-scoped sessions, preserves queued A data and sends it only as authenticated A. Active bundle/answer rules remain pinned; malformed completion is rejected by server. Native auth tokens use SecureStore, sessions use SQLite; session/answer encryption at rest is not implemented. Web uses IndexedDB for session/outbox and token storage for Supabase; public media/shell caches never hold responses or tokens. Browser eviction, native storage exhaustion, actual credential revocation and multi-tab race coverage remain separate tests if not explicitly marked PASS in the evidence.

Sources inspected for the selected stack: [Expo SDK compatibility](https://docs.expo.dev/versions/latest/), [Expo OAuth/development builds](https://docs.expo.dev/guides/authentication/), [Supabase local development](https://supabase.com/docs/guides/local-development), [Supabase Google Auth](https://supabase.com/docs/guides/auth/social-login/auth-google), [Apple account capabilities](https://developer.apple.com/help/account/basics/about-your-developer-account).

## Dependency audit and reproduction notes

Run `npm audit` from the repository root for the current report and
`npm audit --audit-level=high` to check for high or critical findings.
The [earlier audit](evidence/dependency-audit-final.json) covers the original feasibility build.
Keep Expo at 55.0.31. Do not use `npm audit fix --force` on this stack.

The root manifest overrides Zod only for `@expo/cli@55.0.36`. That CLI requests
Zod 3, while the [collection validation fix](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)
requires 4.6.6 or later. When changing the CLI, recheck its resolved version with
`npm ls zod`, DevTools plugin validation, and both web exports before dropping the override.

Expo 55 requests glob 13 and minimatch 10. TypeScript ESLint requests minimatch 9.
The [glob fix](https://github.com/advisories/GHSA-qxr8-q827-836c) and
[minimatch fix](https://github.com/advisories/GHSA-c859-jr93-m5j4) require newer
major versions. The root overrides target only those ranges so older consumers
retain the callable glob 7 and minimatch 3 APIs. When upgrading Expo or ESLint,
check `npm ls glob minimatch`, workspace discovery, lint and both web exports.

A lockfile-based `npm ci --ignore-scripts` was run successfully; non-destructive stack startup plus local migration push returned up-to-date and preserved test progress. Two separate fresh environments remain unverified. Native Xcode build warnings originate in vendor nullability declarations and build script dependency annotations; they were not disabled. Source formatting and the final transient-language notice fix were followed by type/lint/domain/import checks; native evidence names the exact observed artifact.

After **any** `npm ci` or replacement of node_modules, rerun the documented `pod install` before xcodebuild. ExpoSQLite copies its vendored header during CocoaPods evaluation; stale Pods with freshly replaced node_modules otherwise produce missing exsqlite3 symbol errors. The clean-install rerun exposed this and the native preparation step repairs it without touching learner data.

If an incremental build first ran with missing vendored headers, discard only this app's `.native-build` derived-data directory after pod installation so Xcode does not reuse a module compiled against the system SQLite header. Never delete Simulator application data for this repair.

## Practice and Account navigation

Account is the top-right avatar button. Bottom tabs are Course, Words and Practice. Practice lists actual server-graded mistakes from **completed, synced** lesson/word sessions and issues bounded sessions of up to10 exercises. Empty/loading/error states are separate. A correct Practice completion clears the exact original mistake; it does not award course progress or clear a newer mistake.

The client retains one learning slot (Course/Words) plus a separate Practice slot per account. Legacy learning keys remain unchanged. Both use the existing IndexedDB/SQLite transaction and revision checks; submitted answers and pending feedback survive restart. Both outboxes retry independently. A stale asynchronous response cannot overwrite a newer local revision or redirect after the user navigates elsewhere. This does not enable simultaneous separate Course and Words slots.

Apply migration004 through the existing non-destructive bootstrap/db-push path. `supabase/scripts/local.sh test` now runs all83 SQL checks in the tests directory. Client tests cover14 domain/import/key cases; `node apps/learner/evidence/practice/sync-probe.cjs` adds5 independent simulated control-flow/race cases against the actual App functions. Practice bank history scanning remains a small-pilot implementation; production history/indexing and full content gates are unchanged.
