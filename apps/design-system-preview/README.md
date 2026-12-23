# Bubrolinguo design preview

Local Expo/React Native presentation gallery. Warm continuous course path, Words recall, lesson feedback, account/offline/error examples and component states. All data are illustrative; no real auth, persistence, grading service, scheduler or 500-word integration. The lesson branch is a scripted UI fixture and does not update course progress.

## Run the preview

Use Node 24.24.0, npm 11 and Python 3 at the repository root. Install the shared
dependencies once with `npm ci --ignore-scripts` or the learner bootstrap.

```sh
npm run design:preview
```

Open [the gallery](http://127.0.0.1:8094/?page=components) or
[the English course path](http://127.0.0.1:8094/?lang=en). Add `&scale=2` to
test large text. “Демо” opens settings. For live editing, stop the static
server and use `npm run dev -w @bubrolinguo/design-system-preview`.

## Checks

```sh
npm test -w @bubrolinguo/design-system
npm run typecheck -w @bubrolinguo/design-system-preview
npm run lint -w @bubrolinguo/design-system-preview
```

Evidence: ../../docs/design/system/evidence. iOS Hermes bundle export passes; it is not an installed native application. Physical iPhone, native VoiceOver/Dynamic Type and installed-app runtime remain separate integration gates. Existing simulator contains the app owner's learner app only; this task does not replace it.

Portrait is the unchanged draft teodor-mostowski-v2.png from mascot avatar v1, opaque PNG, not final brand approval. It is deliberately not the generated waving concept pose. Production should consume the mascot lane's optimized canonical media, static fallbacks and versioned manifest.
