import { mascotIds, type MascotId } from './assignment.ts';
import type { Act, Reaction } from './cast';

/** What a character is playing now, and what it already knows about. */
export type Show = {
  act: Act;
  n: number;
  talking: boolean;
  busy?: Doing | Mood;
  cue?: string;
  pokes: number;
  /** It is in the middle of its act already, and does not come from the resting pose. */
  deep?: boolean;
};
/** A new id starts the reaction, the same one is old news. */
export type Cue = { act: Reaction; id: string };
type News = {
  talking: boolean;
  /** Something that lasts: the learner is speaking, an answer is being checked, or it is in. */
  busy?: Doing | Mood;
  cue?: Cue;
  pokes?: number;
};

/** Same as in the drawings. Native has no sheets for these and plays its own. */
export const presenceMs = { rest: 2600, talk: 2400 };
/** What a character does during an exercise, and how long one round of it takes. */
export const doingMs = {
  read: 4800,
  listen: 3200,
  build: 4000,
  match: 3600,
  write: 3600,
  mic: 3200,
  hear: 2800,
  think: 3200,
  card: 3600,
  chat: 3200,
  search: 4400,
  doze: 5200,
};
/** How it feels after an answer, until the learner goes on. */
export const moodMs = { glad: 3000, sorry: 3600 };
export type Doing = keyof typeof doingMs;
export type Mood = keyof typeof moodMs;
/** What goes round for as long as it is needed. */
export const isDoing = (act: Act): act is Doing | Mood => act in doingMs || act in moodMs;

/** Left alone, a character breathes and looks around, and now and then plays a scene. */
const alone: Act[] = ['rest', 'idle', 'rest', 'rest', 'signature', 'rest', 'idle', 'rest'];
/** Beside an exercise it is mostly busy with it. */
const along = (doing: Doing): Act[] => [
  ...([doing, 'rest', doing, 'idle', doing, 'rest', doing, 'signature'] as const),
];
const round = (n: number, doing?: Doing) => (doing ? along(doing) : alone)[n % alone.length];

/** Exercises follow one another, so each starts at another place of the round. */
export const opening = (start = 0, doing?: Doing): Show => {
  const n = doing ? start * 2 : start;
  return { act: round(n, doing), n, talking: false, pokes: 0 };
};

export function onNews(show: Show, { talking, busy, cue, pokes = 0 }: News): Show {
  /** What comes next begins at rest. */
  const next = { ...show, n: show.n + 1, talking, deep: false };
  if (cue && cue.id !== show.cue) return { ...next, act: cue.act, busy, cue: cue.id, pokes };
  if (pokes !== show.pokes) return { ...next, act: pokes % 2 ? 'welcome' : 'signature', pokes };
  if (busy !== show.busy) return busy ? { ...next, act: busy, busy } : { ...show, busy };
  if (talking === show.talking) return show;
  const reacting = !isDoing(show.act) && !['rest', 'idle', 'signature'].includes(show.act);
  if (talking) return reacting ? { ...show, talking } : { ...next, act: 'talk' };
  // The mouth closes together with the voice. A reaction is played to the end.
  return show.act === 'talk' ? { ...next, act: show.busy ?? 'rest' } : { ...show, talking };
}

/**
 * How far a scene is played, from 0 to 1. The one after a mistake ends with a smile: never mind.
 * A character that stays sorry leaves it before that, in the middle of a blink.
 */
export const endsAt = ({ act, busy }: Show) => (act === 'try_again' && busy === 'sorry' ? 0.6 : 1);

/** What follows when a scene is over. `asleep`: nothing has moved on the screen for a long time. */
export function onEnd(
  show: Show,
  { doing, asleep }: { doing?: Doing; asleep?: boolean } = {}
): Show {
  const n = show.n + 1;
  const act = show.talking ? 'talk' : (show.busy ?? (asleep ? 'doze' : round(n, doing)));
  return { ...show, act, n, deep: act === 'sorry' && endsAt(show) < 1 };
}

/** Whether an act goes on after so many rounds. `awake`: somebody has moved since it began. */
export function stays(show: Show, rounds: number, awake = false) {
  if (show.act === 'doze') return !awake;
  if (show.busy) return show.busy === show.act;
  if (show.act in moodMs) return false;
  return !['hear', 'think'].includes(show.act) && rounds < 2;
}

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
