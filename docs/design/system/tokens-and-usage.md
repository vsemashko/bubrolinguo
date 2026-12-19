# Warm path — design-system 0.1.0 candidate

Visual decision: the user's attached warm screenshot, simplified into a continuous expanded path. Short lesson blocks are visible nodes, questions open in the player. No accordion or large illustrated course map. Original characters are occasional accents; controls and copy remain native UI. Book ideas belong to authored stories/chapter transitions, not a permanent decorative frame.

## Semantic tokens
Canonical source: packages/design-system/src/tokens.ts. Values are shared by native and web.

| Purpose | Value |
| --- | --- |
| Page / surface | #FFFCF5 / #FFFFFF |
| Main / secondary text | #293A31 / #5E6C62 |
| Primary / pressed / on-primary | #286347 / #1D4C35 / #FFFFFF |
| Selected surface / stroke | #EAF0E3 / #286347 |
| Current lesson accent / ink | #EFCE83 / #394328 |
| Control stroke / divider | #879383 / #E4E7DD |
| Focus | #2B5B98, 3 px outer ring |
| Success | #286347 on #EAF3E8 |
| Error | #943B31 on #FFF0EB |
| Warning / offline | #715315 on #FFF4D8 |
| Disabled surface / ink | #EBEDE7 / #647064 |

Enabled text pairs are verified >=4.5:1; focus >=3:1. Semantic errors also include text and an icon. No error-only red border. Disabled controls retain readable labels but do not rely on color to communicate availability.

Typography uses platform system fonts (SF on iOS, browser system fallback on web), no downloaded UI font or new dependency. Caption14/20, body17/25, label17/23, heading26/33, display34/42; regular400 and emphasis700/800. PL ĄĆĘŁŃÓŚŹŻ/ąćęłńóśźż, EN and RU specimen appear in gallery. Text scales naturally; preview ×2 is a layout stress tool, not a substitute for actual Dynamic Type/VoiceOver. On narrow width with large text, navigation reflows into rows and chapter title uses label variant. Art is omitted where it would compete with scaled content.

Spacing4/8/12/16/24/32/48; radius8/16/20/pill; stroke1/2/3/4. Controls >=48pt; course nodes64pt inside78pt ring. Default content max560px; desktop sidebar220px. Elevation expressed primarily as a4px dark lower edge, no raster button shadows. Modal elevation8 is a reserved token; current overlay is flat.

Motion tokens100ms press,160ms feedback,220ms chapter,0 reduced. Current preview is static except immediate pressed transform; no perpetual movement. Animated chapter/book implementation is deferred. MascotStage supports renderAnimated, OS reduced-motion, explicit reducedMotion and active=false; static initial/failure state. Caller owns visibility/background activity, event deduplication, latest-event selection, format capability and canonical media. Animation callbacks never change progress.

## Component state coverage
| Component | Implemented applicable states |
| --- | --- |
| Button | default, pressed, disabled, loading/busy, focus |
| Field | default, focus, disabled, error + textual hint |
| Choice / Matching | default, selected, pressed, focus, disabled, correct/incorrect + localized statusLabel |
| Feedback | success, error, warning, live region |
| Progress | clamped numeric value + accessible min/max/current |
| WordCard | recall, revealed; input/self-rating composed outside |
| Dialog | closed/open, Escape, focus containment/return on web, native Modal |
| CoursePath | completed/current/locked/planned, focus, press, expanded scrolling |
| MascotStage | static, optional animated slot, reduced/static, inactive/static, absent asset reserved space |

See primitives-api.md for exact props. All domain values are provided by the app. Fixture callbacks demonstrate presentation only. No scheduler, grading library, auth, sync or backend implementation is in this package.

## Integration contract
Use PathChapter/PathLesson as view models created by the learner app from content-contracts v0.1.0. `canOpenLesson` enforces an additional presentation guard, not server authorization. A planned chapter remains inactive even if stale item data says current. Stable ids are required. FlatList windowing keeps a single scrollable route without mounting an entire future course at once. No getItemLayout with assumed fixed height: scaled text changes heights.

Standard ARIA attributes are supplied alongside React Native accessibility props: installed RN web did not expose legacy accessibilityState selected/checked in actual DOM. Preserve aria-selected/checked/busy and numeric progress props until both platform paths are retested.

Primary docs consulted: https://reactnative.dev/docs/flatlist and https://reactnative.dev/docs/accessibility. Installed implementation was verified against Expo55.0.31/RN0.83.10/RNweb0.21.2, not against a promise of future API compatibility.
