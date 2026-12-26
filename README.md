# Bubrolinguo

## Try the course

After the build and server steps below, open
[the learner](http://127.0.0.1:8086/). No account is needed. The first two
topics, Meetings and plans, and Home and neighbours, are complete: 60 lessons,
whose exercises change every time they are opened, video calls with the
characters, a practice hub and a dictionary with a living picture for every word. The [runbook](apps/learner/RUNBOOK.md#the-course)
says how it works and how to add to it.

Each topic starts with two units together, then returns one unit at a time.
You’ll arrange a meeting, call a repairman and return to the meeting to clarify
the details. Tap the blue sign for the outline grouped by topic. The numbers
match the order on the path. The book opens a guide to the unit in view.
Each ready unit has six lessons, a video call and an optional exercise.
You can preview later lessons without changing your progress.

Two of the ten exercises in each ordinary lesson start with audio. Answer one
question about the conversation and type a missing word or a short Polish line
in the other. Replay just the line you need, or slow down the whole scene.
**Can’t listen now** switches to reading questions for 15 minutes. You keep
your place and can still earn full credit.

Every radio episode brings a new Polish voice into the story. Listen for the
detail the guest supplies. In a street, station or phone scene, **Voices only**
replays the clear recording at normal speed. **0.72×** also removes the effects.
You can use either replay without spending a hint.

In **Dictionary → Themes → In Poland**, practise everyday situations at a public
office, a clinic or pharmacy, the post office, on public transport, at a checkout,
when renting a flat and when using a bank. Each theme has 20 new entries and ten
related words from the rest of the course.

In **Dictionary → Themes → Slang and chats**, choose from seven groups of 20
cards. Try **Chat abbreviations** to decode *nwm* (*nie wiem*) or **Local listings**
to practise messages such as *Ile za całość?* Shortcuts can be found by their
letters or their full Polish wording. On a shortcut card, saying the full
Polish expression counts as giving the short spelling.

In **Dictionary → Themes → Phrases**, try **Quick replies** for short answers like
*No raczej!* or **Calls and meetups** for making plans. Seven conversation and
idiom themes add 140 expressions. Open a card to see a short exchange and a note
on tone or usage. Turn on **Translation** to see how each line sounds in context.

In **Dictionary**, open an entry and choose **A lesson with this word**.
Expressions start in **Words** mode, with three or four false words among the
tiles. Tap the right ones in order, drag to reorder them or tap a selected word
to remove it. **Type or speak** takes the answer from the keyboard or the
microphone, and **Letters** builds it letter by letter. Switching keeps the draft.
The next card remembers your choice on this device. If you chose **Words**,
single words use **Type or speak** and the next expression returns to **Words**.
Pictures illustrate the words. Recognition exercises use text and audio.

In **Practice hub → Speaking**, listen and repeat five short phrases, then say
them again from their translations. **Show text** reveals the Polish line.
Words that match your speech light up as you go.
After a pause, a blue bar shows how long the microphone will keep listening.
Speak again to reset it. If the recording ends mid-phrase, choose **Continue
speaking**, **Start over** or type the rest. The unfinished answer stays ungraded.

In lessons, choose **Speak** beside the word bank or tap the microphone in a text
field. When the app hears a complete, correct answer, it stops recording and
checks it automatically. For a free reply or an uncertain match, you can replay
the recording, edit the text and press **Check** when ready.
On the result screen a second button opens a related message, conversation
or retelling. All 50 optional continuations are also available after their lessons
in **Practice hub → In your own words**. See [speech and writing](apps/learner/RUNBOOK.md#speech-and-writing).

On the local web app, **Practice hub → Check pronunciation** lets you read
five Polish lines and try any one again. Short recordings in lessons also
get [pronunciation feedback](apps/learner/RUNBOOK.md#pronunciation). It
does not change your lesson score or progress.

[**Practice hub → Sound trainer**](http://127.0.0.1:8086/?sounds=1) has 38 words
for 13 Polish sounds. Choose **s / sz / ś**, **c / cz / ć**, **z / ż / ź**,
**l / ł** or **y / i**. Play the highlighted parts, identify a word by ear
or record yourself. The [server checks the sound](apps/learner/RUNBOOK.md#sound-trainer)
and suggests another word to practise later. Lesson progress stays separate.

## Try Cichy koncert

Open [the Polish lesson prototype](http://127.0.0.1:8086/?concert=1) in the
learner, or use the link under the course path. The
prototype has 27 short lessons with Russian and English support. Progress
and drafts stay on this device. The separate sample course still uses Supabase.

[Listen to the seven characters](http://127.0.0.1:8086/?concert=voices)
from Practice. **Sound check** plays a short comedy scene. **Lesson clips**
plays one example from each character. Both the eight scene lines and 77
Polish lesson lines use the original OpenAI Sound cast. With the workspace dependencies installed, check the recordings
and start the learner from the root.

```sh
npm run concert:audio -w @bubrolinguo/learner
npm run learner:export
npm run learner:serve
```

The server starts anew after every export, so the page and the server always fit
each other. Until an export is whole, it gives out the one before.

See the [pilot runbook](apps/learner/RUNBOOK.md#cichy-koncert) for offline
use, voice input, AI checks and limits.

## Run the learner and design preview

Use Node 24.24.0, npm 11, Docker and Python 3 from the repository root.
Run the learner first. Its bootstrap installs the shared lockfile and starts the
local Supabase project. It preserves existing learner data.

```sh
npm run learner:bootstrap
```

The earlier sample course with accounts is on [its own screen](http://127.0.0.1:8086/?account).
Create a local account there and confirm it in [Mailpit](http://127.0.0.1:55434/). See the [learner runbook](apps/learner/RUNBOOK.md)
for offline testing, prerequisites and restart commands.

All seven characters appear across lessons, Words and Practice. A small cast
takes turns presenting questions and reacting to answers. The same character
returns when you retry a question or resume a lesson offline.

For the standalone [design preview](http://127.0.0.1:8094/?lang=en), run
`npm run design:preview` in a second terminal after installation. The gallery
uses example progress. It does not update the learner account.
Try [all seven mascots](http://127.0.0.1:8094/mascots/) without signing
in. Use **Inspect a pose** to pause on a gesture, or
[watch them together](http://127.0.0.1:8094/mascots/cast.html).
The [animation guide](assets/mascots/pocket-pals/) covers exports and the earlier cast.

| Area | Contents |
| --- | --- |
| [Learner](apps/learner/) | Expo app with a sample lesson, vocabulary and mistake review |
| [Shared packages](packages/) | Learning logic, content contracts and design components |
| [Course](content/course/) and [dictionary](content/dictionary/) | Authored material under review, separate from the sample exercises |
| [Mascots](assets/mascots/) | Character assets and animation experiments |
| [Design preview](apps/design-system-preview/) | Standalone gallery and proposed course path |
| [Supabase](supabase/) | Local authentication, database migrations, test fixtures and checks |

## Check

```sh
npm run learner:check
npm run test --workspace @bubrolinguo/learner
npm run lint --workspace @bubrolinguo/learner
```

Database checks are in the [learner runbook](apps/learner/RUNBOOK.md#verify-and-reset-deliberately).

## License

Proprietary. All rights reserved.
