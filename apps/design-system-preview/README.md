# Bubrolinguo design preview

Local Expo/React Native presentation gallery. Warm continuous course path, Words recall, lesson feedback, account/offline/error examples and component states. All data are illustrative; no real auth, persistence, grading service, scheduler or 500-word integration. The lesson branch is a scripted UI fixture and does not update course progress.

## Run the preview

Use Node 24.24.0, npm 11 and Python 3 at the repository root. Install the shared
dependencies once with `npm ci --ignore-scripts` or the learner bootstrap.

```sh
npm run design:preview
```

Open [the mascot playground](http://127.0.0.1:8094/mascots/) or use the paw
in the exported course header. No account is needed. Each of the seven
mascots has a signature performance and five lesson reactions.
Choose a thumbnail under **Inspect a pose** to
pause on a gesture. Use the timeline, playback speed, loop and lesson-size
controls to inspect the movement. **Still poses** respects reduced motion.

[All seven](http://127.0.0.1:8094/mascots/cast.html) plays the selected
reaction together. You can also compare the [new four](http://127.0.0.1:8094/mascots/cast.html?group=four)
or the [original trio](http://127.0.0.1:8094/mascots/trio.html). Pause, tap a
character for a close-up and tap again to return to the same point in the
group animation. The character menu also works with a keyboard. Use **1.25×**
to pick up the pace or **¼×** to inspect contact. Save the HTML file to
play offline. The [16-second film](http://127.0.0.1:8094/mascots/cast.mp4)
shows the six scenes in sequence.

The films and the original cast appear only when the untracked `archive/` folder
is present at the repository root. A fresh clone builds the gallery without them.

The [earlier set](http://127.0.0.1:8094/mascots/?style=archive) preserves the
seven-character experiments. The [original cast](http://127.0.0.1:8094/mascots/?style=classic)
retains Teodor's three experimental Rive takes. See the [animation guide](../../assets/mascots/pocket-pals/)
for export instructions.

Open [the component gallery](http://127.0.0.1:8094/?page=components) or
[the English course path](http://127.0.0.1:8094/?lang=en). Add `&scale=2` to
test large text. “Демо” opens settings. For live editing, stop the static
server and use `npm run dev -w @bubrolinguo/design-system-preview`.

## Checks

```sh
npm test -w @bubrolinguo/design-system
npm test -w @bubrolinguo/design-system-preview
npm run typecheck -w @bubrolinguo/design-system-preview
npm run lint -w @bubrolinguo/design-system-preview
```

Evidence: ../../docs/design/system/evidence. iOS Hermes bundle export passes; it is not an installed native application. Physical iPhone, native VoiceOver/Dynamic Type and installed-app runtime remain separate integration gates. Existing simulator contains the app owner's learner app only; this task does not replace it.

The course mockup uses Teodor's portrait. The [learner](http://127.0.0.1:8086/)
casts all seven automatically across lessons. The learner and gallery share the same
[vector source](../../assets/mascots/pocket-pals/studio/vector/).
