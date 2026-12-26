import { first } from './first.ts';
import { second } from './second.ts';
import { third } from './third.ts';
import { placement, practiceLessons, timers } from './practice.ts';
import { bank, gradeAnswer, sameWords, split, type Note } from './grade.ts';
import {
  blocked,
  needs,
  PAUSE,
  readInstead,
  still,
  waits,
  withReading,
  type Paused,
  type Skill,
} from './pause.ts';
import { local, type Lang, type Lesson, type Task } from './schema.ts';
import { filled, wordToSpell } from './spelling.ts';
import { linesOf } from './tale.ts';
import { transcription } from './transcription.ts';

export const lessons = [...first, ...second, ...third];
/** Dictionary cards share the same text across input methods. Sentence banks use picks alone. */
export type Mode = 'bank' | 'keys' | 'letters' | 'words';
export type Input = {
  picks: number[];
  text: string;
  helped: boolean;
  mode?: Mode;
  /** An interrupted recording, still waiting for the rest of the answer or an edit. */
  partial?: true;
};
export type Verdict = {
  verdict: 'correct' | 'retry' | 'compare';
  feedback?: string;
  /** One useful point at a time, independent of whether the meaning was clear. */
  focus?: 'meaning' | 'grammar' | 'naturalness' | 'register';
  reply?: string;
  /** Why an accepted answer still differs from the key, and the key it was matched with. */
  note?: Note;
  answer?: string;
  /** Accept the same words at once next time. */
  learn?: boolean;
};
export type Answer = Input &
  Verdict & {
    id: string;
    /** Keep the original mistake even if the retry becomes a reading question. */
    dictation?: Task;
  };
export type Session = {
  lesson: Lesson;
  queue: string[];
  log: Answer[];
  input: Input;
  result?: Verdict;
  deadline?: number;
  firstScore?: number;
  expired?: boolean;
  preview?: boolean;
  /** Time spent on the answers so far. */
  ms?: number;
  /** What was known when it began. The end of the lesson says what is new. */
  before?: Pick<Profile, 'mistakes' | 'memory'>;
};
export type Profile = {
  lang: Lang;
  completed: string[];
  skipped: boolean;
  mistakes: string[];
  drafts: Record<string, string>;
  /** The original task for a saved draft, or the conversation behind a mistake. */
  draftTask?: Record<string, Task>;
  accepted?: Record<string, string[]>;
  /** The order in which exercises were last met, so that reviews can start with the oldest. */
  seen?: Record<string, number>;
  /** The first finish of each lesson: when, how long, and which exercises went wrong. */
  stats?: Record<string, { at: number; ms: number; wrong: string[] }>;
  /** When each expression is due again, as a day number, and how many times it came back. */
  memory?: Record<string, { step: number; due: number; from?: string }>;
  /**
   * Words the learner has added to those to learn, and `false` for words they have taken off. All
   * others come from finished lessons.
   */
  study?: Record<string, boolean>;
  /** How sure the learner is, from 1 to 3. It chooses between easier and harder exercises. */
  level?: number;
  /** Exercises the learner cannot do now, and until when. */
  paused?: Paused;
  sessions: Record<string, Session>;
  last?: string;
};
export const initial = (lang: Lang): Profile => ({
  lang,
  completed: [],
  mistakes: [],
  skipped: false,
  drafts: {},
  sessions: {},
});

export function restore(raw: string | null, lang: Lang): Profile {
  if (!raw) return initial(lang);
  const p: Profile = JSON.parse(raw);
  if (
    !p ||
    !Array.isArray(p.completed) ||
    !Array.isArray(p.mistakes) ||
    !p.sessions ||
    !p.drafts ||
    !['ru', 'en'].includes(p.lang)
  )
    throw Error('Invalid local course state');

  // Saved practice includes the original questions, including retired picture choices.
  const keep = (id: string) => !id.endsWith('.look');
  p.mistakes = p.mistakes.filter(keep);
  for (const [id, s] of Object.entries(p.sessions)) {
    if (s.before) s.before.mistakes = s.before.mistakes.filter(keep);
    if (s.lesson.tasks.every((t) => keep(t.id))) continue;
    const current = s.queue[0];
    s.lesson.tasks = s.lesson.tasks.filter((t) => keep(t.id));
    s.log = s.log.filter((a) => keep(a.id));
    s.queue = s.queue.filter(keep);
    if (!s.queue.length) {
      delete p.sessions[id];
      if (p.last === id) p.last = Object.keys(p.sessions).at(-1);
    } else if (current !== s.queue[0]) {
      s.input = blank(s.lesson, s.queue, p);
      delete s.result;
    }
  }
  return p;
}

export function nextIndex(p: Profile) {
  const i = lessons.findIndex((l, i) => (!p.skipped || i >= 9) && !p.completed.includes(l.id));
  return i === -1 ? lessons.length : i;
}

export function practice(p: Profile, day: string): Lesson[] {
  const sets = practiceLessons(lessons, p.completed, p.mistakes, day);
  const waiting = lessons
    .flatMap((l) => l.tasks)
    .filter((t) => p.drafts[t.id])
    .map((t) => p.draftTask?.[t.id] ?? t);
  if (waiting.length)
    sets.unshift({
      id: 'drafts',
      kind: 'review',
      actor: 'karolina',
      title: { ru: 'Ответы без проверки', en: 'Unchecked answers' },
      goal: {
        ru: 'Сверь сохранённые ответы с преподавателем.',
        en: 'Get feedback on saved drafts.',
      },
      tasks: waiting,
    });
  return sets;
}
export { placement, timers };

/** An empty answer. An unchecked one comes back as a text, even when it was built from tiles. */
function blank(lesson: Lesson, queue: string[], { drafts }: Profile): Input {
  const text = lesson.id === 'drafts' && queue.length ? (drafts[queue[0]] ?? '') : '';
  return { text, picks: [], helped: false, ...(text && { mode: 'keys' }) };
}
export function start(
  lesson: Lesson,
  p: Profile,
  opts: { timed?: boolean; preview?: boolean; firstScore?: number } = {}
): Session {
  let tasks = lesson.tasks;
  if (lesson.id === '05c') {
    const recent = p.mistakes.find((id) => /^(04|03|02)\./.test(id));
    if (recent)
      tasks = tasks.filter(
        (t) =>
          t.id ===
            ({ '04': '05.08', '03': '05.09', '02': '05.10' } as Record<string, string>)[
              recent.slice(0, 2)
            ] || t.id === '05.11'
      );
  }
  const queue = tasks.map((t) => t.id);
  return {
    lesson,
    queue,
    log: [],
    input: blank(lesson, queue, p),
    before: { mistakes: p.mistakes, memory: p.memory },
    preview: opts.preview,
    firstScore: opts.firstScore,
    deadline:
      timers[lesson.id] && opts.timed !== false ? Date.now() + 1000 * timers[lesson.id] : undefined,
  };
}

/** Continue a paused lesson with corrected texts, unless its exercises were replaced meanwhile. */
export function resume(s: Session, lesson: Lesson): Session {
  const met = [...s.queue, ...s.log.map((a) => a.id)];
  const fits = met.every((id) => lesson.tasks.some((t) => t.id === id));
  if (!fits) return s;
  // An answer already on screen belongs to the options and recording the learner saw.
  const graded = s.result && s.lesson.tasks.find((t) => t.id === s.queue[0]);
  if (graded && lesson.tasks.some((t) => t.id === graded.id && t.byEar))
    lesson = { ...lesson, tasks: lesson.tasks.map((t) => (t.id === graded.id ? graded : t)) };
  return { ...s, lesson };
}

/**
 * The lesson as it was left, if it goes on now. `ahead`: the path has not come to it yet, so it can
 * only be looked at. Such a look is over once the path is there.
 */
export function begunIn(p: Profile, { id }: Lesson, ahead: boolean): Session | undefined {
  const saved = p.sessions[id];
  return saved?.preview && !ahead ? undefined : saved;
}

/**
 * The lesson the learner has tapped on: the one they left, or a new one. What was begun for real
 * stays real, even when the path has moved back behind it at the end of a pause.
 */
export function open(
  p: Profile,
  lesson: Lesson,
  ahead: boolean,
  opts: Omit<Parameters<typeof start>[2] & object, 'preview'> = {}
): Session {
  const begun = begunIn(p, lesson, ahead);
  const preview = ahead && (!begun || !!begun.preview);
  return begun ? { ...resume(begun, lesson), preview } : start(lesson, p, { ...opts, preview });
}

/** A test and a timed game are the same for everyone. */
const fixed = (s: Session) => s.lesson.id === 'jump' || !!s.deadline;
function without(s: Session, p: Profile, paused: Paused): Session {
  const graded = s.result ? s.queue[0] : undefined;
  const lesson = paused.listen ? withReading(s.lesson, graded) : s.lesson;
  const queue = s.queue.filter((id) => {
    const task = lesson.tasks.find((t) => t.id === id);
    return !task || (task.transcribe && id === graded) || !blocked(task, lesson.kind, paused);
  });
  const same = queue[0] === s.queue[0];
  if (same && queue.length && lesson !== s.lesson && !s.result && currentTask(s).transcribe) {
    // The written alternative is a choice. A half-typed dictation is not its answer.
    return { ...s, lesson, queue, input: { ...blank(lesson, queue, p), helped: s.input.helped } };
  }
  return same
    ? { ...s, lesson, queue }
    : { ...s, lesson, queue, input: blank(lesson, queue, p), result: undefined };
}

/** Open a lesson without the exercises on pause. Choosing one that has no others ends the pause. */
export function enter(p: Profile, s: Session, now: number): { profile: Profile; session: Session } {
  const paused = still(p.paused, now);
  if (fixed(s)) return { profile: { ...p, paused }, session: s };
  const session = without(s, p, paused);
  if (session.queue.length) return { profile: { ...p, paused }, session };
  for (const skill of ['listen', 'speak'] as const)
    if (s.lesson.tasks.some((t) => s.queue.includes(t.id) && needs(t, s.lesson.kind, skill)))
      delete paused[skill];
  return { profile: { ...p, paused }, session: s };
}

/** "I can't listen now": put off this kind of exercise, starting with the open one. */
export function pause(
  p: Profile,
  s: Session,
  skill: Skill,
  now: number,
  course: Lesson[] = lessons
): { profile: Profile; session: Session; leave: boolean } {
  const profile = { ...p, paused: { ...still(p.paused, now), [skill]: now + PAUSE } };
  const session = without(s, p, profile.paused);
  const leave = !session.queue.length && (!s.log.length || waits(s.lesson, profile.paused));
  if (leave) return { profile, session: s, leave };
  finish(profile, session, course);
  return { profile, session, leave };
}

/** Credit a lesson when nothing is left in it. */
function finish(profile: Profile, session: Session, course: Lesson[]) {
  const { lesson, queue, preview } = session;
  if (queue.length || preview) return;
  if (lesson.id === 'jump' && score(session) >= 8) profile.skipped = true;
  if (course.some((l) => l.id === lesson.id)) profile.completed = add(profile.completed, lesson.id);
}

export function currentTask(s: Session, reading = false): Task {
  const task = s.lesson.tasks.find((t) => t.id === s.queue[0]);
  if (!task) throw Error('Task not found');
  if (task.byEar) {
    // A choice submitted during a playback failure stays a choice when audio returns.
    const picked = task.transcribe && s.input.picks.length > 0;
    return reading || picked ? readInstead(task) : transcription(task);
  }
  if (task.follows && !task.previous) {
    const source = s.lesson.tasks.find((t) => t.id === task.follows);
    const answer = s.log.findLast((a) => a.id === task.follows)?.text;
    if (source && answer)
      return { ...task, previous: { question: question(source, 'en').slice(0, 2000), answer } };
  }
  const rule = task.branch;
  return rule && s.log.findLast((a) => a.id === rule.after)?.picks[0] === rule.choice
    ? ({ ...task, ...rule.override } as Task)
    : task;
}

const hasGap = (t: Task) => !!t.context && local(t.context, 'ru').includes('__');
const wordCount = (text: string) => text.trim().split(/\s+/).length;
const allWords = lessons
  .flatMap((l) => l.tasks)
  .flatMap((t) => (t.kind === 'order' ? t.words : []))
  .filter((w) => wordCount(w) === 1);

/** Word tiles for the task, or none when it is too short to be worth building. */
export function tiles(t: Task): string[] {
  if (t.transcribe) return [];
  if (t.kind === 'order') return t.words;
  if ((t.kind === 'type' || t.kind === 'speak') && !hasGap(t) && wordCount(t.answers[0]) > 2)
    return bank(t.id, t.answers[0], allWords);
  return [];
}
export function modeOf(t: Task, input: Input): Mode {
  if (input.mode === 'letters') return wordToSpell(t) ? 'letters' : 'keys';
  if (input.mode === 'words' || (!input.mode && !input.text && t.kind === 'flash'))
    return wordToSpell(t)?.includes(' ') ? 'words' : 'keys';
  if (!tiles(t).length) return 'keys';
  return input.mode ?? (t.byVoice || t.kind === 'speak' || t.part === 'own' ? 'keys' : 'bank');
}
/** One tap answers these. Audio options need a chance to be heard first. */
export const instant = (t: Task) =>
  (t.kind === 'choice' || t.kind === 'action') &&
  !t.options.some((o) => typeof o === 'object' && 'audio' in o);

export function ready(t: Task, input: Input, accepted: string[] = []) {
  if (input.partial) return false;
  const { picks, text } = input;
  if (t.kind === 'pairs') return picks.length === t.pairs.length && picks.every((i) => i >= 0);
  const mode = modeOf(t, input);
  if ('options' in t || mode === 'bank') return picks.length > 0;
  // An unfinished spelling is not a typo. A shorter synonym typed before switching still counts.
  if ((mode === 'letters' || mode === 'words') && 'answers' in t) {
    const [main, ...others] = t.answers;
    return (
      (mode === 'letters' ? filled(main, text) : wordCount(text) >= wordCount(main)) ||
      [...others, ...accepted].some(
        (a) => sameWords(a, text) || gradeAnswer(text, [a], true).note === 'marks'
      )
    );
  }
  return text.trim().length > 0;
}

/** Exercises about one word or a gap are about its form, so a wrong ending is a mistake there. */
const aboutForm = (t: Task) => 'answers' in t && (hasGap(t) || wordCount(t.answers[0]) === 1);

export function evaluate(t: Task, input: Input, accepted: string[] = []): Verdict {
  const { text, picks } = input;
  const closed = (correct: boolean): Verdict => ({ verdict: correct ? 'correct' : 'retry' });
  if ('options' in t) {
    if (t.kind === 'multi')
      return closed(picks.length === t.correct.length && t.correct.every((i) => picks.includes(i)));
    return closed(picks.length === 1 && t.correct.includes(picks[0]));
  }
  if (t.kind === 'pairs')
    return closed(picks.length === t.pairs.length && t.pairs.every((_, i) => picks[i] === i));
  const mode = modeOf(t, input);
  if ((mode === 'letters' || mode === 'words') && !ready(t, input, accepted)) return closed(false);
  // A single changed letter can be a different chat shortcut.
  if (t.kind === 'flash' && t.expansion)
    return closed([...t.answers, ...accepted].some((a) => sameWords(a, text)));
  if (mode === 'bank' && 'answers' in t) {
    if (new Set(picks).size !== picks.length) return closed(false);
    // Every mark counts: „szczera” for „szczerą” is another tile and not a slip of the finger.
    const built = split(said(t, input)).join(' ');
    return closed([...t.answers, ...accepted].some((a) => split(a).join(' ') === built));
  }
  const keys = 'answers' in t ? t.answers : [t.sample];
  const graded = gradeAnswer(
    text,
    t.transcribe ? keys : [...keys, ...accepted],
    !!t.transcribe || aboutForm(t)
  );
  // A single letter can reverse what was said (włączony / wyłączony). Marks may be omitted.
  if ((t.transcribe || mode === 'words') && (graded.note === 'form' || graded.note === 'typo'))
    return closed(false);
  // A model answer can conflict with the day, place or plan suggested in the previous turn.
  if (graded.ok && t.kind !== 'talk' && !t.previous)
    return { verdict: 'correct', ...(graded.note && { note: graded.note, answer: graded.answer }) };
  return 'answers' in t ? closed(false) : { verdict: 'compare' };
}

/** The answer as a sentence, typed or built from tiles. */
export function said(t: Task, input: Input) {
  if (modeOf(t, input) !== 'bank') return input.text.trim();
  const words = tiles(t);
  return input.picks.map((i) => words[i]).join(' ');
}
const sorted = (text: string) => [...split(text)].sort().join(' ');
/** The right tiles in another order. Polish allows many orders, though not every one. */
const reordered = (t: Task, input: Input) =>
  'answers' in t &&
  // What was said has only one order.
  !t.listen &&
  modeOf(t, input) === 'bank' &&
  t.answers.some((a) => sorted(a) === sorted(said(t, input)));

/** Whether another wording deserves a second opinion before it is called wrong. */
export const arguable = (t: Task, input: Input) =>
  !t.transcribe &&
  ('sample' in t ||
    reordered(t, input) ||
    ('answers' in t &&
      modeOf(t, input) === 'keys' &&
      !aboutForm(t) &&
      !t.listen &&
      wordCount(input.text) > 1));

export function question(t: Task, lang: Lang) {
  return [
    t.context && local(t.context, lang),
    t.listen,
    ...linesOf(t).map(([speaker, line]) => speaker + ': ' + line),
    local(t.prompt, lang),
  ]
    .filter(Boolean)
    .join('\n');
}
export function tutorRequest(s: Session, lang: Lang) {
  const task = currentTask(s);
  if (!('goal' in task) && !('answers' in task)) throw Error('Not a text task');
  const history = s.log
    .filter((a) => a.mode !== 'bank' && a.text.trim() && a.id !== task.follows)
    .slice(task.previous ? -3 : -4)
    .map((a) => {
      const t = currentTask({ ...s, queue: [a.id] });
      return { question: question(t, lang).slice(0, 2000), answer: a.text };
    });
  if (task.previous) history.unshift(task.previous);
  const conversation =
    task.kind === 'talk' ||
    ('sample' in task && !!task.lines?.length && (task.kind === 'respond' || !!task.byVoice));
  const speaker = conversation && task.lines?.at(-1)?.[0];
  return {
    prompt: question(task, lang),
    actor: task.actor ?? (speaker && speaker !== 'narrator' ? speaker : s.lesson.actor),
    answer: said(task, s.input),
    sample: 'goal' in task ? task.sample : task.answers[0],
    goal:
      'goal' in task
        ? task.goal
        : (reordered(task, s.input)
            ? 'The words are right and only their order is in question. Correct if a Polish speaker could naturally say them in this order with the same meaning, even for emphasis or in casual speech. Otherwise retry. Known orders: '
            : 'Say the same thing as: ') + task.answers.join(' / ').slice(0, 1600),
    history,
    lang,
    conversation,
    ...('goal' in task && s.lesson.kind !== 'call' && { coaching: true as const }),
  };
}

const add = (a: string[], id: string) => [id, ...a.filter((v) => v !== id)];
export function advance(
  p: Profile,
  s: Session,
  result: Verdict,
  course: Lesson[] = lessons
): { profile: Profile; session: Session } {
  const t = currentTask(s);
  // Keep both drafts while switching methods, but log only the one actually submitted.
  const submitted = modeOf(t, s.input) === 'bank' ? { ...s.input, text: '' } : s.input;
  const mistake = t.transcribe && result.verdict === 'retry' ? { dictation: t } : undefined;
  const log = [...s.log, { ...submitted, ...result, id: t.id, ...mistake }];
  const queue = s.queue.slice(1);
  const profile = { ...p, drafts: { ...p.drafts }, draftTask: { ...p.draftTask } };
  const text = said(t, s.input);
  if (!s.preview)
    profile.seen = { ...p.seen, [t.id]: 1 + Math.max(0, ...Object.values(p.seen ?? {})) };
  if (result.learn && result.verdict === 'correct' && text && !s.preview && !t.previous)
    profile.accepted = {
      ...p.accepted,
      [t.id]: add(p.accepted?.[t.id] ?? [], text).slice(0, 20),
    };
  const assessment = s.lesson.id === 'jump';
  const path = course.some((l) => l.id === s.lesson.id);
  const practice = !assessment && !s.deadline && (path || s.lesson.kind !== 'challenge');
  if (practice && !s.preview) {
    if (result.verdict === 'retry') {
      if (!t.branch && t.kind !== 'talk' && t.id !== '09.11')
        profile.mistakes = add(p.mistakes, t.id);
    } else if (result.verdict === 'compare') {
      profile.drafts[t.id] = text;
      profile.draftTask[t.id] = {
        ...t,
        actor: t.actor ?? (t.lines ? undefined : s.lesson.actor),
        branch: undefined,
      };
    } else {
      delete profile.drafts[t.id];
      delete profile.draftTask[t.id];
      if (result.note === 'form') profile.mistakes = add(p.mistakes, t.id);
      else if (!s.input.helped && !s.log.some((a) => a.id === t.id && a.verdict === 'retry'))
        profile.mistakes = p.mistakes.filter((id) => id !== t.id);
    }
    if (t.previous && profile.mistakes.includes(t.id))
      profile.draftTask[t.id] = { ...t, follows: undefined };
  }
  // A letter is revised in place. Closed questions still return at the end with an empty field.
  const again =
    (practice || (s.preview && !assessment)) && !s.lesson.once && result.verdict === 'retry';
  const revise = again && 'sample' in t;
  if (revise) queue.unshift(t.id);
  else if (again) queue.push(t.id);
  const input: Input = revise ? { ...s.input, mode: 'keys' } : blank(s.lesson, queue, profile);
  const session = { ...s, queue, log, input, result: undefined };
  finish(profile, session, course);
  return { profile, session };
}
/** How many exercises are done, and how many there are. A wrong one counts when it is solved. */
export function progress({ log, queue, result }: Session) {
  const total = new Set([...log.map((a) => a.id), ...queue]).size;
  const passed = !!result && result.verdict !== 'retry' && !queue.includes(queue[0], 1);
  return { value: total - new Set(queue).size + (passed ? 1 : 0), total };
}
export function score(s: Session) {
  return s.log.filter((a) => a.verdict === 'correct' && !a.helped).length;
}
