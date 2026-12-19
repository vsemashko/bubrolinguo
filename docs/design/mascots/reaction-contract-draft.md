# Mascot reaction handshake

Version: `mascot-reactions/0.1.0-draft`. Proposal for app-skeleton owner reconciliation, not a competing frozen app contract.

No final character IDs until the user selects the cast. Reserve role indirection during exploration. Suggested presentation input:

```ts
type MascotReaction = {
  version: 'mascot-reactions/0.1.0-draft';
  eventId: string;
  characterId: string; // supplied by the future canonical cast manifest
  reaction: 'idle' | 'greet' | 'encourage' | 'correct' | 'retry' | 'celebrate' | 'listen';
};
```

This is a presentation event only. It never awards points, changes grading, schedules reviews, unlocks lessons, or confirms persistence. App progress does not wait for animation completion. Missing diacritics accepted by the grader use `correct` plus the app's spelling feedback, never `retry`.

| Reaction | Intent | Proposed maximum duration | Static equivalent |
| --- | --- | --- | --- |
| idle | Available friendly guide | Static by default | Neutral smile |
| greet | Start / authored story greeting | 900 ms | Open greeting paw |
| encourage | Offer help or acknowledge effort | 1000 ms | Reassuring open paw |
| correct | Modest success acknowledgement | 900 ms | Warm proud smile |
| retry | Support after incorrect answer | 1000 ms | Curious, welcoming help pose |
| celebrate | Completed lesson / achievement | 1400 ms | Raised paws |
| listen | Authored listening/story context | 900 ms | Attentive face |

Semantics for the consumer:

- Play once per new eventId; duplicate rendering must not replay the same event. A later event replaces the current reaction; do not accumulate a blocking queue.
- Unknown reaction/character or missing asset falls back to a valid static guide. Log a development diagnostic without affecting learning.
- Display in a reserved noninteractive box (proposal: 96–160 logical px for lesson feedback, 240–320 for stories), with safe internal padding and no full-screen overlay. No focus changes or captured pointer events.
- All visible motion remains inside the box. No background confetti. Stop on unmount and when the app backgrounds.
- Effective reduced motion = OS preference OR app preference. While OS preference is unresolved, show the static equivalent. Changing the preference mid-reaction stops motion immediately and uses the equivalent state.
- Authored/localized feedback remains real app text. Images contain no baked-in instructional text. Decorative mascots are hidden from screen readers when nearby feedback says the same thing; story-only meaningful images get reviewed alt text.
- Final manifest supplies content IDs, sha256, dimensions, duration, format, static fallback IDs, and authoring-source paths for versioned offline bundles.

App owner: please reconcile names/shape with your v0 mascot event contract and report the available runtime before dependency selection. This lane will not edit root dependencies.
