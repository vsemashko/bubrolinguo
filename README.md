# Bubrolinguo

## Try the course

After the build and server steps below, open
[the learner](http://127.0.0.1:8086/). It starts with Meetings and plans. No
account is needed. Unit 1 is ready.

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
node apps/learner/scripts/serve.mjs
```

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
