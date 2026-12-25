import type { Cue } from '../../mascots/show.ts';
import { goodbye, greeting, reaction, tickled, unheard } from './call-phrases.ts';
import { replyTo } from './call-replies.ts';
import { currentTask, tutorRequest, type Session, type Verdict } from '../engine.ts';
import { sameWords } from '../grade.ts';
import type { Actor, Label, Lang, Line } from '../schema.ts';
import { isActor } from '../tale.ts';

/**
 * It rings, and then every turn goes the same way: the character speaks, the learner answers, what
 * was heard goes off, the character thinks. The last lines are a goodbye and a wave.
 */
type Step = 'ringing' | 'speaking' | 'turn' | 'sending' | 'thinking' | 'waving' | 'over';
/** One bubble. Without an actor it is the learner's. */
export type Said = { actor?: Actor; text: string };
export type Call = {
  step: Step;
  /** What the character says now, and how far it has got. */
  lines: Line[];
  at: number;
  /** How many of the lines are not in the script: a greeting or a reaction. */
  asides: number;
  /** The goodbye is among the lines. */
  last: boolean;
  /** The line goes away when it has been said, because the question still waits for an answer. */
  passing: boolean;
  said: Said[];
  /** What was heard. It goes off in a moment. */
  heard: string;
  /** What the character does once, such as a wave, and how many such things it has done. */
  cue?: Cue;
  moves: number;
  /** How many times the learner has tapped on it. */
  pokes: number;
  /** How many times in this turn nothing was understood. */
  missed: number;
};

const script = (s: Session) => currentTask(s).lines ?? [];
const farewell = ({ lesson }: Session): Line => [lesson.actor, lesson.bye ?? goodbye(lesson.actor)];
/** What follows the open turn: the lines of the next one, or the goodbye. */
const upcoming = (s: Session): Line[] =>
  s.queue.length > 1 ? script({ ...s, queue: s.queue.slice(1) }) : [farewell(s)];
export const nextLine = (s: Session) =>
  upcoming(s)
    .map(([, text]) => text)
    .join(' ');

const bubble = ([who, text]: Line): Said => ({ actor: isActor(who) ? who : undefined, text });
function speak(call: Call, lines: Line[], asides: number, last = false): Call {
  if (!lines.length) return { ...call, step: 'turn' };
  const said = [...call.said, bubble(lines[0])];
  return { ...call, step: 'speaking', lines, at: 0, asides, last, passing: false, said };
}
const remark = (call: Call, line: Line): Call => ({ ...speak(call, [line], 0), passing: true });
const cued = (call: Call, act: Cue['act']): Call => ({
  ...call,
  moves: call.moves + 1,
  cue: { act, id: act + call.moves },
});
/** The character has done it. */
export const settled = (call: Call): Call => ({ ...call, cue: undefined });

/** A new call rings. One that was left goes on, and the character is glad to see the learner. */
export function open(s: Session): Call {
  const call: Call = {
    step: 'ringing',
    lines: [],
    at: 0,
    asides: 0,
    last: false,
    passing: false,
    said: [],
    heard: '',
    moves: 0,
    pokes: 0,
    missed: 0,
  };
  const hello: Line = [s.lesson.actor, greeting(s.lesson.actor)];
  const back = cued(call, 'welcome');
  // The last answer waits in the session until the goodbye is over.
  if (s.result) return speak(back, [hello, farewell(s)], 1, true);
  return s.log.length ? speak(back, [hello, ...script(s)], 1) : call;
}
export const pickedUp = (call: Call, s: Session) => speak(cued(call, 'welcome'), script(s), 0);

/** A line is over. */
export function spoken(call: Call): Call {
  if (call.step !== 'speaking') return call;
  const at = call.at + 1;
  if (at < call.lines.length) return { ...call, at, said: [...call.said, bubble(call.lines[at])] };
  if (call.last) return cued({ ...call, step: 'waving' }, 'welcome');
  return { ...call, step: 'turn', said: call.passing ? call.said.slice(0, -1) : call.said };
}
/** The learner does not wait for the end. What was left can still be read. */
export function interrupted(call: Call): Call {
  while (call.step === 'speaking') call = spoken(call);
  return call;
}
export const heard = (call: Call, text: string): Call => ({
  ...settled(call),
  step: 'sending',
  heard: text,
});
/** It shows that it has heard, once it has put away what it was listening with. */
export const nodded = (call: Call): Call =>
  call.step === 'sending' ? cued(call, 'correct') : call;
export const retyped = (call: Call): Call => ({ ...call, step: 'turn', heard: '' });
/** The learner had only stopped for breath: they go on, so the character listens again. */
export const resumed = (call: Call, hearing: string): Call =>
  call.step === 'sending' && hearing && !sameWords(hearing, call.heard)
    ? settled(retyped(call))
    : call;
/** Nothing was understood. The character says so once, more often would be nagging. */
export function missed(call: Call, actor: Actor): Call {
  const again = { ...call, missed: call.missed + 1 };
  return call.missed ? again : remark(again, [actor, unheard]);
}
/** Somebody taps on the character. It plays a scene, and every third time it says what it thinks. */
export function poked(call: Call, actor: Actor, free: boolean): Call {
  const again = { ...call, pokes: call.pokes + 1 };
  if (free && call.step === 'turn' && again.pokes % 3 === 0)
    return remark(again, [actor, tickled(actor)]);
  return cued(again, again.pokes % 2 ? 'signature' : 'welcome');
}
export const sent = (call: Call, text: string): Call => ({
  ...interrupted(call),
  step: 'thinking',
  heard: '',
  said: [...interrupted(call).said, { text }],
});
/** The reaction and the next line come in one breath. */
export const replied = (call: Call, s: Session, { reply }: Verdict): Call =>
  speak(
    { ...call, missed: 0 },
    [[s.lesson.actor, reply ?? reaction(s.lesson.actor, s.log.length)], ...upcoming(s)],
    1,
    s.queue.length < 2
  );
export const waved = (call: Call): Call =>
  call.step === 'waving' ? { ...call, step: 'over' } : call;

/** The learner may cut in, but not on somebody who thinks or says goodbye. */
export const takesAnswer = ({ step, last }: Call) =>
  !last && (step === 'speaking' || step === 'turn' || step === 'sending');

/** The last words, and what comes after them. */
export const leaves = ({ step, last, at, asides }: Call) =>
  last && (step !== 'speaking' || at >= asides);

/** The task belongs to the line of its turn, so it does not show up before that line. */
export const taskShown = ({ step, at, asides, last }: Call) =>
  step === 'turn' || step === 'sending' || (step === 'speaking' && at >= asides && !last);

/** A line on the screen. The one that has just made room for a new one is `gone` and fades. */
export type Bubble = Said & { id: number; gone: boolean };
const MOST = 3;
/**
 * The last lines, and fewer of them when they are long: the face has to stay in sight. The edges of
 * a bubble take as much room as one more row.
 */
export function visible(said: Said[], { rows, chars }: { rows: number; chars: number }): Bubble[] {
  let first = Math.max(0, said.length - MOST);
  const height = () =>
    said.slice(first).reduce((sum, { text }) => sum + Math.ceil(text.length / chars) + 1, 0);
  while (first < said.length - 1 && height() > rows) first++;
  const from = Math.max(0, first - 1);
  return said.slice(from).map((line, i) => ({ ...line, id: from + i, gone: from + i < first }));
}

type Post = (body: object, signal: AbortSignal) => Promise<unknown>;
/** How long the character may think. */
const PATIENCE = 8000;

/** What the character makes of the answer. Without the tutor it has a reply of its own. */
export async function react(
  s: Session,
  lang: Lang,
  post?: Post,
  { patience = PATIENCE, signal }: { patience?: number; signal?: AbortSignal } = {}
): Promise<Verdict> {
  const { lesson, log, input } = s;
  const own: Verdict = {
    verdict: 'compare',
    reply: replyTo(currentTask(s), input.text) ?? reaction(lesson.actor, log.length),
  };
  if (!post) return own;
  const request = new AbortController();
  const stopped = new Promise<undefined>((resolve) =>
    request.signal.addEventListener('abort', () => resolve(undefined), { once: true })
  );
  const stop = () => request.abort();
  const timer = setTimeout(stop, patience);
  if (signal?.aborted) stop();
  signal?.addEventListener('abort', stop, { once: true });
  try {
    const asked = post({ ...tutorRequest(s, lang), next: nextLine(s) }, request.signal);
    const data = (await Promise.race([asked, stopped])) as Partial<Verdict> | undefined;
    const { feedback, reply } = data ?? {};
    if (!feedback?.trim() || !reply?.trim()) return own;
    // Nobody is graded in a call. A weak answer moves it on as well, and the review says why.
    return { verdict: 'correct', feedback, reply };
  } catch {
    return own;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', stop);
  }
}

export type Turn = { asked: Line; text: string; note?: string; sample: string; why: Label };
/** What the learner said in every turn, with the tutor's remark if there is one. */
export const review = ({ lesson, log }: Session): Turn[] =>
  log.flatMap((a) => {
    const task = lesson.tasks.find((t) => t.id === a.id);
    if (!task || !('sample' in task)) return [];
    const asked: Line = task.lines?.at(-1) ?? [lesson.actor, ''];
    return [{ asked, text: a.text, note: a.feedback, sample: task.sample, why: task.why }];
  });

export const clock = (ms: number) => {
  const seconds = Math.floor(ms / 1000);
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
};
