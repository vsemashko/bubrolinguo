import { gap } from './aloud.ts';
import type { PlaceId } from '../mascots/sets.ts';
import {
  actors,
  isGuest,
  type Actor,
  type Line,
  type Speaker,
  type Stage,
  type Task,
  type Where,
} from './schema.ts';

export const isActor = (who?: Speaker): who is Actor => !!who && Object.hasOwn(actors, who);

/** How a character is called when somebody speaks about them, in any case. */
export const names: Record<Actor, RegExp> = {
  teodor: /teodor|теодор/i,
  karolina: /karolin|каролин/i,
  rudek: /rudek|rudk|рудек/i,
  professor: /profesor|żubrowsk|профессор/i,
  szarlotka: /szarlot|шарлот/i,
  bociana: /bocian|бочан/i,
  dzejson: /dzejson|джейсон/i,
};
export const men: Speaker[] = [
  'teodor',
  'rudek',
  'professor',
  'dzejson',
  'marek',
  'tomek',
  'piotr',
  'kamil',
  'roman',
];
/** "Utknąłem", "jestem zajęty", "bym poszedł". The other pattern is for a woman. */
const his = /\p{L}(?:łem|łbym)(?!\p{L})|jestem \*?\p{L}+[yi](?!\p{L})|bym \p{L}+ł(?!\p{L})/iu;
const hers = /\p{L}(?:łam|łabym)(?!\p{L})|jestem \*?\p{L}+a(?!\p{L})|bym \p{L}+ła(?!\p{L})/iu;
/** Whether the words fit the one who says them: the verbs do, and nobody uses his own name. */
export const canSay = (actor: Actor, text: string) =>
  !names[actor].test(text) && !(men.includes(actor) ? hers : his).test(text);

const ready = new WeakMap<Task, Line>();
/**
 * The line that waits for the right option, with this option in its place. It is always the same
 * line, so the voice can tell which one it reads.
 */
export function completed(t: Task): Line | undefined {
  if (!t.fill || !('options' in t)) return undefined;
  if (!ready.has(t)) {
    const option = t.options[t.correct[0]];
    const [who, text, ...stage] = t.fill;
    ready.set(t, [who, text.replace(gap, typeof option === 'string' ? option : ''), ...stage]);
  }
  return ready.get(t);
}

/** All that is said in an exercise when it is over. */
export function linesOf(t: Task): Line[] {
  const last = completed(t);
  return [...(t.lines ?? []), ...(last ? [last] : [])];
}

/** What is seen after these lines. */
export const stageAfter = (lines: Line[]): Stage | undefined =>
  lines.findLast(([, , stage]) => stage)?.[2];

export const placeOf = (at: Where): PlaceId =>
  at in actors ? actors[at as Actor] : (at as PlaceId);

export const everybodyOn = ({ on, far }: Stage) => [...on, ...(far?.on ?? [])];

/** Who plays in a story, in the order of entry. */
export const playersOf = (tasks: Task[]): Actor[] => [
  ...new Set(tasks.flatMap(linesOf).flatMap(([, , stage]) => (stage ? everybodyOn(stage) : []))),
];

type Side = 'left' | 'right';
/**
 * Where those who stand in a row look: at the one who speaks. The speaker looks at the others, and
 * while nobody here speaks, everybody looks at the middle. `beyond`: the other half of a divided
 * stage is on this side, and that is where the talk goes on.
 */
export function faces(on: Actor[], speaker: Speaker, beyond?: Side): Side[] {
  const at = on.findIndex((who) => who === speaker);
  return on.map((_, i) => {
    if (at < 0 || i === at) return beyond ?? (i && i >= on.length / 2 ? 'left' : 'right');
    return i < at ? 'right' : 'left';
  });
}

/**
 * Those who talk in a recording stand side by side, all the time: first the host of the broadcast, or
 * whoever begins. Nothing for a single voice.
 */
export function onAir(lines: Line[], host?: Actor): (Stage & { at: Actor }) | undefined {
  const voices = [...new Set(lines.map(([who]) => who).filter(isActor))];
  if (!voices.length || (voices.length < 2 && !lines.some(([who]) => isGuest(who))))
    return undefined;
  const first = host && voices.includes(host) ? host : voices[0];
  const at = host ?? first;
  return { at, on: [first, ...voices.filter((who) => who !== first)] };
}

/** Longer talks need the room of the picture for their words. */
const [WORDS, TALKERS] = [210, 3];
type Under = 'left' | 'middle' | 'right';
/**
 * A short talk as a picture of a comic: who stands there, in the order of speaking, and over whom
 * each line hangs. The narrator has no place in it, only a caption.
 */
export function framed(lines: Line[]): { on: Actor[]; sides: (Under | undefined)[] } | undefined {
  const on = [...new Set(lines.map(([who]) => who).filter(isActor))];
  const long = lines.reduce((sum, [, text]) => sum + text.length, 0) > WORDS;
  if (!on.length || on.length > TALKERS || long) return undefined;
  const places: Under[][] = [['middle'], ['left', 'right'], ['left', 'middle', 'right']];
  const place = (who: Actor) => places[on.length - 1][on.indexOf(who)];
  return { on, sides: lines.map(([who]) => (isActor(who) ? place(who) : undefined)) };
}
