import { mascotIds, type MascotId } from './assignment.ts';
import type { Act, Reaction } from './cast';

/** What a character is playing now, and what it already knows about. */
export type Show = { act: Act; n: number; talking: boolean; cue?: string; pokes: number };
/** A new id starts the reaction, the same one is old news. */
export type Cue = { act: Reaction; id: string };
type News = { talking: boolean; cue?: Cue; pokes?: number };

/** Same as in the drawings. Native has no sheets for these two and plays its own. */
export const presenceMs = { rest: 2600, talk: 2400 };

/** Left alone, a character breathes and looks around, and now and then plays a scene. */
const alone: Act[] = ['rest', 'idle', 'rest', 'rest', 'signature', 'rest', 'idle', 'rest'];

/** Exercises follow one another, so each starts at another place of the round. */
export const opening = (n = 0): Show => ({
  act: alone[n % alone.length],
  n,
  talking: false,
  pokes: 0,
});

export function onNews(show: Show, { talking, cue, pokes = 0 }: News): Show {
  const n = show.n + 1;
  if (cue && cue.id !== show.cue) return { act: cue.act, n, talking, cue: cue.id, pokes };
  if (pokes !== show.pokes)
    return { ...show, act: pokes % 2 ? 'welcome' : 'signature', n, talking, pokes };
  if (talking === show.talking) return show;
  const quiet = show.act !== 'rest' && show.act !== 'idle' && show.act !== 'signature';
  if (talking) return quiet ? { ...show, talking } : { ...show, act: 'talk', n, talking };
  // The mouth closes together with the voice. A reaction is played to the end.
  return show.act === 'talk' ? { ...show, act: 'rest', n, talking } : { ...show, talking };
}

export const onEnd = (show: Show): Show => ({
  ...show,
  act: show.talking ? 'talk' : alone[(show.n + 1) % alone.length],
  n: show.n + 1,
});

/** Where a character looks: from -1 to 1, right and down on the screen. */
export type Gaze = { x: number; y: number };
/** The last place the learner pointed at or typed in. */
export type Spot = Gaze & { at: number };
type Box = { x: number; y: number; width: number; height: number };

const wandering: Gaze[] = [
  { x: 0, y: 0 },
  { x: 0.9, y: 0.5 },
  { x: -0.8, y: 0 },
  { x: 0.3, y: -0.7 },
  { x: 0, y: 0 },
  { x: -0.6, y: 0.7 },
  { x: 0.9, y: -0.2 },
];
const attention = 4000;

/** A character follows the learner's hand, and looks around once the hand has rested for a while. */
export function gazeAt(n: number, now: number, spot?: Spot, box?: Box): Gaze {
  if (!spot || !box || now - spot.at > attention) return wandering[n % wandering.length];
  const x = spot.x - box.x - box.width / 2;
  const y = spot.y - box.y - box.height / 2;
  const far = Math.hypot(x, y) + 60;
  return { x: x / far, y: y / far };
}

/** The two who come to celebrate with the one who finished the lesson. */
export function friendsOf(id: MascotId): MascotId[] {
  const i = mascotIds.indexOf(id);
  return [2, 5].map((step) => mascotIds[(i + step) % mascotIds.length]);
}
