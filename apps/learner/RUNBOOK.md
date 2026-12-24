# Bubrolinguo learner — bounded feasibility candidate

This Expo/Supabase learner uses real local authentication and persistence.
The three sample exercises and synthetic tone are engineering fixtures.
The original `apps/web` and `apps/api` prototype remains intact.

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
node apps/learner/scripts/serve.mjs
```

For editing, `npm run learner:web` starts Metro web8085. **Offline browser restart requires the exported preview8086**, including its service worker. First load installs the shell; if a new shell was installed while the page was open, reload once to activate its JavaScript. Starting a lesson verifies the bundle, media bytes and SHA256, and shell before labeling it offline-ready. Corrupt/missing media, storage errors and incomplete shell remain recoverable errors/online-only states.

Ports: API55431, PostgreSQL55432, Studio55433, Mailpit55434, shadow DB55430, exported web8086, web development8085, native Metro8081. Public client config is `.env.local`; never use a service-role key in Expo. Native Simulator can use127.0.0.1. Real-device testing requires a reachable development host and deliberate LAN-only configuration.

Create a local test account in the UI, open its confirmation email in [Mailpit](http://127.0.0.1:55434), then sign in. Recovery links use the same local mail capture. This proves no external mail delivery. The backend provider test uses random disposable `example.invalid` addresses and never sends external email.

## Lesson characters

The sign-in screen introduces all seven characters. Tap the Course character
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

The final audit has **0 high,0 critical,9 moderate findings** in Expo's Xcode/UUID build-tool chain. Full report: `evidence/dependency-audit-final.json`. The9 entries reflect the transitive UUID advisory and its affected parent packages, not9 separate application exploits. No clean-security claim is made. A plain npm audit fix attempted an incompatible nested Expo downgrade; that dependency tree was discarded, reconstructed from the clean baseline and exact manifests, and compatible transitive fixes were applied explicitly. The root Expo55.0.31 override prevents version drift. Do not use `npm audit fix --force` on this stack.

A lockfile-based `npm ci --ignore-scripts` was run successfully; non-destructive stack startup plus local migration push returned up-to-date and preserved test progress. Two separate fresh environments remain unverified. Native Xcode build warnings originate in vendor nullability declarations and build script dependency annotations; they were not disabled. Source formatting and the final transient-language notice fix were followed by type/lint/domain/import checks; native evidence names the exact observed artifact.

After **any** `npm ci` or replacement of node_modules, rerun the documented `pod install` before xcodebuild. ExpoSQLite copies its vendored header during CocoaPods evaluation; stale Pods with freshly replaced node_modules otherwise produce missing exsqlite3 symbol errors. The clean-install rerun exposed this and the native preparation step repairs it without touching learner data.

If an incremental build first ran with missing vendored headers, discard only this app's `.native-build` derived-data directory after pod installation so Xcode does not reuse a module compiled against the system SQLite header. Never delete Simulator application data for this repair.

## Practice and Account navigation
Account is the top-right avatar button. Bottom tabs are Course, Words and Practice. Practice lists actual server-graded mistakes from **completed, synced** lesson/word sessions and issues bounded sessions of up to10 exercises. Empty/loading/error states are separate. A correct Practice completion clears the exact original mistake; it does not award course progress or clear a newer mistake.

The client retains one learning slot (Course/Words) plus a separate Practice slot per account. Legacy learning keys remain unchanged. Both use the existing IndexedDB/SQLite transaction and revision checks; submitted answers and pending feedback survive restart. Both outboxes retry independently. A stale asynchronous response cannot overwrite a newer local revision or redirect after the user navigates elsewhere. This does not enable simultaneous separate Course and Words slots.

Apply migration004 through the existing non-destructive bootstrap/db-push path. `supabase/scripts/local.sh test` now runs all83 SQL checks in the tests directory. Client tests cover14 domain/import/key cases; `node apps/learner/evidence/practice/sync-probe.cjs` adds5 independent simulated control-flow/race cases against the actual App functions. Practice bank history scanning remains a small-pilot implementation; production history/indexing and full content gates are unchanged.
