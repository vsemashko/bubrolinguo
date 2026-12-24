# Pocket Pals

Films, sprite sheets of earlier takes and the original cast live in the untracked
`archive/` folder at the repository root, under the same paths as before.

The full-cast film (`studio/cast.mp4`) shows 42 performances in 16 seconds
at 1920 × 1080 and 60 fps. The two rows match the
[selected illustration](../concepts/cast-redesign/01-pocket-pals.png).
The trio film (`studio/trio.mp4`) and original signature loop (`studio/signature.mp4`)
are archived.

Run `npm run design:preview` at the repository root, then open
[the playground](http://127.0.0.1:8094/mascots/), the
[new four](http://127.0.0.1:8094/mascots/cast.html?group=four) or
[all seven](http://127.0.0.1:8094/mascots/cast.html).
Tap a performer to focus on them and tap again to return to the group.
The menu can also switch between individual performers and groups.
Choose **Retry** to see how each character reacts to a wrong answer.
Use **Inspect a pose** for exact moments in a gesture. **Next pose** steps
through three moments, including when reduced motion disables autoplay.

| Reaction | Length | Dzejson Kabanos | Profesor Żubrowski | Szarlotka | Bociana |
| --- | --- | --- | --- | --- | --- |
| Signature | 3.5 s | Put on sunglasses and peek over the rim | Unfold a planet from an atlas | Bounce a ball and catch it in the air | Sing an aria |
| Hello | 1.9 s | Fist bump | Bow and wave | Shake a paw | Fan out her feathers |
| Correct | 1.8 s | Give a thumbs-up | Straighten his bow tie | Lick her nose and nod | Curtsy |
| Retry | 2.4 s | Uncross arms, slump and nod | Lower shoulders, then offer a hoof | Lower ears and offer a paw | Fold wings and nod |
| Celebrate | 2.6 s | Leap and flex | Dance a jig | Skip and bow | Leap into an arabesque |
| Idle | 3.0 s | Sniff and flick an ear | Stroke his beard | Prick up her ears and sniff | Preen |

| Reaction | Length | Teodor | Pan Rudek | Karolina |
| --- | --- | --- | --- | --- |
| Signature | 3.5 s | Draw a roof and unfold a paper cottage | Sip coffee | Launch and catch a paper plane |
| Hello | 1.9 s | Shy wave | Wink and flick a paw | Playful wave |
| Correct | 1.8 s | Adjust glasses | Clap twice and bow | Salute |
| Retry | 2.4 s | Slump, straighten glasses and nod | Lower ears, shake head and offer a paw | Hold cheeks, then reach out |
| Celebrate | 2.6 s | Jump and high-five | Stretch, present and wink | Kick, leap and glide |
| Idle | 3.0 s | Look around | Yawn | Glance and wink |

The [vector drawings](studio/vector/)
use a 500 × 540 coordinate system. Each character controls its own joints,
face and timing. The paper, pencil and cup have contact points shared with
the paws. The plane matches the paw's position and velocity at both handoffs.
The boar grips a moving hinge, the bison holds both covers of the atlas,
the spaniel catches the ball at its surface and each note starts at the
stork's open beak.
The [scene list](studio/vector/index.mjs)
defines durations, Polish lines and pose times. Each clip loops. The five
lesson reactions share one resting pose for each character. Use durations
in multiples of 100 ms so that both 60 fps and 50 fps exports use whole frames.

Two more loops keep a character alive between its scenes. `rest` breathes, blinks
and shifts its weight, and `talk` speaks. Both start and end in the resting pose.
[Shared timing](studio/vector/presence.mjs) sets the rhythm, and each character
decides what a nod or a turn of the head looks like. Pass `gaze` to `pose`, with
`x` and `y` from -1 to 1, to choose where the character looks.

## In the learner

The [learner](http://127.0.0.1:8086/) plays a greeting on Course and idle
gestures on Words and Practice. Characters perform their signature scenes
beside exercise prompts and react to answers in place. The first character
returns for the celebration. Each question keeps its presenter across retries
and offline resume. Teodor has three takes for greetings, correct answers,
retries and completion. See the [casting rules](../../../apps/learner/RUNBOOK.md#lesson-characters).

In the course, one character stands beside each exercise. It rests, plays an idle or
signature scene every few seconds, speaks while a phrase is read aloud, and reacts
to the answer. Its eyes follow the cursor, or the field while you type. Tap it to
get a greeting. Every fourth right answer in a row gets the celebration, and three
characters celebrate a finished lesson. [One file](../../../apps/learner/src/mascots/show.ts)
decides what plays next.

Web draws the local vectors. Native uses [bundled image sheets](studio/learner/),
loading the current action on demand. A signature has 196 frames of 144 × 144
pixels and other sheets have 144 frames of 168 × 168 pixels. Each texture is
2016 × 2016 pixels. A matching opening pose covers loading. Native has no
sheets for `rest` and `talk`, so the idle scene stands in for both. Reduced motion
and image errors use an expressive still from the selected reaction.

## Export the animations

From the repository root, choose the outputs you need. Use fresh output
directories. The image renderer uses the existing Sharp installation.
Movie export also uses FFmpeg with libx264.

```sh
out=$(mktemp -d)
scripts=apps/design-system-preview/scripts
node "$scripts/trio-player.mjs" "$out/pocket-pals.html" all
node "$scripts/render-trio.mjs" film "$out/film" all
node "$scripts/render-trio.mjs" film "$out/new-four" four
node "$scripts/render-trio.mjs" try_again "$out/retry" four
node "$scripts/render-trio.mjs" loops "$out/loops" all
node "$scripts/render-trio.mjs" signature "$out/intro" trio
node "$scripts/render-trio.mjs" learner "$out/learner"
node "$scripts/render-trio.mjs" learner-cast "$out/learner-cast"
```

The last argument chooses `trio`, `four` or `all`. In the self-contained HTML
player it sets the initial group. The renderer defaults to the original trio
when omitted. Use any reaction key in place of `try_again` for a single scene.
The 42 WebP loops have transparent backgrounds, a 500 × 540 canvas and 20 ms
samples. They export separately from the learner.

After checking a new render, copy the group film to
`archive/assets/mascots/pocket-pals/studio/cast.mp4` and run
`npm run design:export` to refresh the gallery. The `learner` export produces
Teodor's original takes and timing file. The `learner-cast` export produces
the other sheets, all portraits, first frames, sign-in strip, shared metadata
and a Metro registry that references those original takes. Copy the contents
of `$out/learner/` and `$out/learner-cast/cast/` to `studio/learner/` and
`studio/learner/cast/` respectively. Run `npm run learner:export` to rebuild
the web app and its offline cache manifest.

## Earlier seven-character set

The [archive](http://127.0.0.1:8094/mascots/?style=archive) retains the
earlier 13.2-second film (`pocket-pals.mp4`) and looping GIF (`pocket-pals.gif`).
Use **Next take** to cycle through three variations of a reaction.

The 12 reactions are Signature, Hello, Correct, Retry, Encourage, Celebrate,
Idea, Surprise, Listen, Streak, Goodbye and Idle. Each of the seven characters
has 36 takes. The cast shares gestures across events, with individual
staging, timing, props, facial expressions and secondary movements.

| Character | Signature takes |
| --- | --- |
| Teodor | Draft a plan, flip a pencil, measure |
| Dzejson | Show off sunglasses, wear a crown, flex |
| Profesor Żubrowski | Read, lecture, make a discovery |
| Szarlotka | Catch a ball, follow a scent, race around |
| Bociana | Accept a rose, sing an aria, take a bow |
| Karolina | Launch a paper plane, splash, juggle |
| Pan Rudek | Sip coffee, doze, clap reluctantly |

### Archive playback

[Actions](actions.json) defines the timing, still poses and Polish feedback.
[Performances](performances.json) maps each character to gestures for every take.
[Rigs](rigs.json) defines pivots, tempo and jump height. Each character uses
one 3×3 sheet with a tail or scarf, legs, torso, arm or wing and five faces.
The [motion sampler](../../../apps/design-system-preview/mascots/motion.mjs)
calculates rigid transforms and prop trajectories at any timestamp.
The 4×4 [prop sheet](props.png) is shared by the cast. The playground uses
a static sample with reduced motion and a PNG fallback if decoding fails.

### Export the archive

From the repository root, export the gallery first. The offline renderer uses
the installed Sharp module. Video encoding requires FFmpeg with libx264.
Use a fresh scratch directory because the renderer declines to overwrite files.

```sh
npm run design:export
out=$(mktemp -d)
renderer=apps/design-system-preview/scripts/render-pals.mjs
node "$renderer" frame "$out" 1390
node "$renderer" learner "$out/learner"
node "$renderer" video "$out/film"
```

These commands reproduce the old sheets in `teodor-mostowski/` and the
archive film. The [scene](scene.json) holds cue times in milliseconds and
one-based take numbers. Keep these outputs separate from `studio/`.
