# Presentation primitives · 0.1

Source: `packages/design-system/src/primitives.tsx`. Uses React, React Native and existing Expo Ionicons only. No learning decisions, persistence, authentication, matching/grading logic or completion callbacks are included. All learner-facing copy is supplied by the caller. Text renders with system fonts and native font scaling enabled; no line-count truncation.

| Export | Controlled input / behavior |
| --- | --- |
| `DSProvider` | `children`, optional `textScale=1`. Preview stress-test multiplier, minimum 1; production normally omits it. Native OS font scaling remains enabled. |
| `AppText` | `variant`: caption/body/label/heading/display; optional `tone: keyof tokens.color`, `style`, `children`. Defaults body/ink. |
| `Button` | `label`, `onPress`, `variant`: primary/secondary/quiet, `disabled`, `loading`. Loading prevents presses and exposes busy state; visible label gains an ellipsis. |
| `Field` | `label`, `value`, `onChangeText`, optional `hint`, `error`, `placeholder`, `disabled`. Error text stays visible and becomes the accessibility hint; web exposes invalid state. Disabled fields are not editable. |
| `Choice` | `label`, `selected`, `status`: neutral/correct/incorrect, optional localized `statusLabel`, `disabled`, `onPress`. Checkbox semantics; caller controls selection. State uses an icon and border as well as color. Supply `statusLabel` when showing evaluated answers, e.g. «Неверно, попробуйте ещё раз». |
| `Feedback` | `kind`: success/error/warning, `title`, `children`. Polite live region with icon and textual heading; use localized explanatory text, not only a color. |
| `Progress` | `value`, `max`, `label`. Clamps to a valid interval and exposes progressbar semantics. Include a visible count in the label, e.g. «2 из 5». |
| `WordCard` | `prompt`, optional `hint`, `revealed`, `answer`, `children`. Caller supplies reveal/review buttons as children and owns scheduling. |
| `Matching` | `left`/`right`: arrays of `{id,label,disabled?}`; `selectedLeftId`, `selectedRightId`, `onSelect(side,id)`, optional `statusById` and localized `statusLabels` keyed by neutral/correct/incorrect. IDs must be unique across both columns. Responsive columns wrap when space is insufficient. |
| `Dialog` | `open`, `title`, `onClose`, `children`, `closeLabel` (default English “Close”; localize in RU/PL contexts). Web uses the browser modal dialog with keyboard containment, Escape handling and focus restoration. Native uses RN Modal, modal accessibility scope, scrollable content, and onRequestClose. |
| `MascotStage` | optional `staticSource: ImageSourcePropType`, `alt`, `message`, `reducedMotion`, `renderAnimated: ReactNode`, `active=true`. Fixed 104×104 art reservation and separate wrapping message region. No asset renders an empty art reservation. |

## Interaction and motion contract

Controls have at least 48 px targets, wrapping text, visible keyboard focus, pressed state and disabled state. Consumers must choose suitable contrast pairs when overriding AppText tone. Choices are independent selectable controls; use a different composition if radio-group arrow-key behavior is needed.

MascotStage starts static until OS motion preferences resolve; a lookup failure stays static. Either OS reduced motion, explicit `reducedMotion=true`, or `active=false` unmounts the animated child and displays the supplied static asset. `active` is an integration input: the course list must set it false for offscreen rows. The stage does not observe list visibility itself. Art cannot intercept pointer input and stays clipped inside its reserved region. Animations must remain presentation-only; never gate answers or progress on completion.

Web dialog relies on the current browser's native `<dialog>` implementation. Native screen-reader focus placement/restoration, hardware keyboard operation and Dynamic Type on an actual device require integration verification; modal semantics alone are not device evidence. Reduced-motion mode also needs actual OS/device checks.

## Verification

PASS: strict TypeScript check against the existing Expo learner React/RN/Ionicons dependencies (`tsc --noEmit --strict --skipLibCheck --jsx react-jsx --esModuleInterop --moduleResolution bundler --module esnext --target es2022 --lib es2022,dom packages/design-system/src/primitives.tsx`).

Web rendered checks belong to the parent preview evidence. Native runtime, VoiceOver and device text-scaling checks remain unverified until run in the Expo app. No new packages or root tooling were added by this primitive implementation.
