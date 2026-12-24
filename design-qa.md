# Pocket Pals performance review

## All seven mascots

The [full-cast film](assets/mascots/pocket-pals/studio/cast.mp4) follows both rows
of the [chosen design](assets/mascots/concepts/cast-redesign/01-pocket-pals.png).
The [playground](http://127.0.0.1:8094/mascots/) has six reactions per character
and three selectable moments in each. **All seven** opens a synchronized view
of the selected reaction. The [four new retries](http://127.0.0.1:8094/mascots/cast.html?group=four&reaction=try_again)
last 2.4 seconds. Pause and tap an individual to see the same instant up close.
Tap again to return to the group.

### Hand placement and movement

- Dzejson grips the hinge of his sunglasses, lifts them to his eyes and
  peeks over the rim. His far hoof sweeps below his tusk as he jumps.
- Profesor Żubrowski keeps both hooves on the atlas. The turning page
  meets his thumb. The planet swings up from the spine.
- Szarlotka bounces the ball off the floor before jumping to catch it.
  Both paws meet the ball's surface and absorb its momentum.
- Bociana's three notes start at her open beak. Her wings, scarf and toes
  follow through her movements, including the landing from her leap.
- Teodor's fingers wrap around the pencil while the other paw grips the rolled
  edge. Once the pencil lifts, the walls unfold from the blueprint. On a
  retry his shoulders droop, his glasses slip and he pushes them back up.
- Pan Rudek holds the cup by its handle and side. His mouth meets the tilted
  rim during the sip. On a retry, he lowers his ears, gently shakes his head
  and offers a paw.
- Karolina's plane leaves her paw a quarter of the way through the clip.
  At 74% she catches it. The plane and paw share velocity at both instants.
  On a retry, she cups her cheeks and lets them go as she lifts her head.

### Recognizing a wrong answer

All seven characters hold a frown, raised inner brows and a lowered gaze
with their eyes open for at least 700 ms. The reduced-motion still is taken
from this part of each reaction. The final beat restores eye contact and
offers encouragement. Inspected unlabelled poses at 72 px and larger.
This is a visual assessment without a learner study.

### Checks for this version

- [Motion tests](apps/design-system-preview/scripts/studio.test.mjs) checked
  the expressive hold, recovery and signature actions. Sampled 7,428 frames
  across 42 reactions and Teodor's additional learner takes at 60 Hz.
  All five lesson reactions match at their joins. The three original
  character modules and 18 approved WebP files remained byte-identical.
- Decoded 5,309 frames from 42 transparent WebP loops. Compared 210
  silhouettes with the vector sources. The two 16-second movies contain
  960 frames each and the short retry clip contains 144 frames at 60 fps.
- Inspected phone, tablet and desktop layouts from 320 to 1,080 px. A DOM
  harness exercised all 126 pose buttons, actor switching, reduced motion,
  scrubbing, looping, replay and the earlier set. A React harness checked
  all 12 learner takes with simulated native services.
- All 47 tests passed across the learner, learning domain, design preview and
  design system. Scoped lint, typechecks and design gallery export passed.
  The local player, gallery and film were checked against their built files.

### Learner integration

The learner casts characters by scene and session. A React harness with
simulated accounts and device services checked sign-in, replay, changing
presenters, reactions, saved retries, listening, offline completion, delayed
sync and account isolation. The previous character preference is ignored.
Reviewed English and Russian exercise layouts at 390 and 320 px.

The new sheets contain 5,836 animation frames. Checked all 107 artwork
references in the iOS export. The web service worker served the app from
a simulated cache with networking disabled. Physical iPhone playback and a
real signed-in lesson were not tested during this integration.

## Earlier seven-character set

The [reel](assets/mascots/pocket-pals/pocket-pals.mp4) preserves the seven
characters, clothes, warm palette, type-free stage and two-row composition
of the [chosen design](assets/mascots/concepts/cast-redesign/01-pocket-pals.png).
The stage leaves enough room for bows, jumps, throws and animated props.

### Findings and revisions

- Szarlotka's first throw passed across her face. The new arc rises beside her
  and returns toward her paw. Pan Rudek now brings his paws up with the cup.
- Teodor's blueprint and the professor's book now sit behind their paws.
  The paper plane passes behind Karolina during flight.
- Checked all 21 signature takes at two points and sampled the rendered film
  at four different beats. The new inline player was inspected at 390 and
  728 px wide. The controls remain outside the artwork in both layouts.
- The seven characters keep different postures and accents during shared
  gestures. The 252 performances use 54 gesture patterns, with event cues and
  three variations per character and reaction.

### Checks

1. Sampled every take at 60 Hz. Checked motion continuity, rigid body layers,
   prop bounds, returns to rest and three distinct gestures per reaction.
2. Exercised 252 selections, scrub, static fallback, take cycling, thumbnails
   and classic links in a DOM harness with simulated canvas drawing.
3. Verified the web exports, iOS JS bundle, scoped typechecks and tests.
   Tested learner rotation by event ID. The local servers served the new film
   and assets. Physical iPhone playback and a full signed-in lesson were not
   checked during this pass.

Final result: passed
