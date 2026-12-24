# Bubrolinguo

## Run the learner and design preview

Use Node 24.24.0, npm 11, Docker and Python 3 from the repository root.
Run the learner first. Its bootstrap installs the shared lockfile and starts the
local Supabase project. It preserves existing learner data.

```sh
npm run learner:bootstrap
```

Open [the learner](http://127.0.0.1:8086/). Create a local account and confirm
it in [Mailpit](http://127.0.0.1:55434/). See the [learner runbook](apps/learner/RUNBOOK.md)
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
