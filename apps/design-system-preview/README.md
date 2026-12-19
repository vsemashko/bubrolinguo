# Bubrolinguo design preview

Local Expo/React Native presentation gallery. Warm continuous course path, Words recall, lesson feedback, account/offline/error examples and component states. All data are illustrative; no real auth, persistence, grading service, scheduler or 500-word integration. The lesson branch is a scripted UI fixture and does not update course progress.

## Prepared local runtime (no installation)

Run from this directory. Existing app-owner dependencies are linked read-only into this preview, never edited. Node24.9.0 is installed via asdf on the evaluated machine.

```sh
export ASDF_NODEJS_VERSION=24.9.0
export BUBRO_RUNTIME_ROOT=/Users/vsemashko/.codex/worktrees/7550/bubrolinguo
python3 scripts/link-runtime.py
EXPO_NO_TELEMETRY=1 CI=1 node node_modules/expo/bin/cli export --platform web --platform ios
python3 -m http.server 8094 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8094/. `?page=components` opens gallery; `?scale=2` stresses text layout; `?lang=en` changes fixture language. “Демо” opens settings. The static server serves the latest export; re-export after source edits.

For live Expo development, use `node node_modules/expo/bin/cli start --web --port 8094` instead of the static server, with the same environment. In a normally integrated monorepo, omit BUBRO_RUNTIME_ROOT and use root-installed peer dependencies. No copying of the local node_modules links is required.

## Checks

From repository root:
```sh
ASDF_NODEJS_VERSION=24.9.0 node --test packages/design-system/tests/*.test.mjs
ASDF_NODEJS_VERSION=24.9.0 apps/design-system-preview/node_modules/typescript/bin/tsc --noEmit -p apps/design-system-preview/tsconfig.json
ASDF_NODEJS_VERSION=24.9.0 apps/design-system-preview/node_modules/eslint/bin/eslint.js --no-eslintrc --config apps/design-system-preview/.eslintrc.cjs packages/design-system/src apps/design-system-preview/App.tsx --ext .ts,.tsx
```

Evidence: ../../docs/design/system/evidence. iOS Hermes bundle export passes; it is not an installed native application. Physical iPhone, native VoiceOver/Dynamic Type and installed-app runtime remain separate integration gates. Existing simulator contains the app owner's learner app only; this task does not replace it.

Portrait is the unchanged draft teodor-mostowski-v2.png from mascot avatar v1, opaque PNG, not final brand approval. It is deliberately not the generated waving concept pose. Production should consume the mascot lane's optimized canonical media, static fallbacks and versioned manifest.
