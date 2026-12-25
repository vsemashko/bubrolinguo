import { currentTask, type Answer, type Profile, type Session } from '../engine.ts';
import { dayOf } from '../memory.ts';
import { local, type Lang, type LessonKind, type Option } from '../schema.ts';
import { linesOf } from '../tale.ts';

type Known = Pick<Profile, 'mistakes' | 'memory'>;

/** What a lesson was, seen from its end. A usual one is celebrated, the others have news to tell. */
export type Ending = 'jump' | 'handoff' | 'duel' | 'expired' | 'preview' | 'call' | 'lesson';
export function endingOf({ lesson, firstScore, expired, preview }: Session): Ending {
  if (lesson.id === 'jump') return 'jump';
  if (lesson.id === 'duel') return firstScore === undefined ? 'handoff' : 'duel';
  if (expired) return 'expired';
  if (preview) return 'preview';
  return lesson.kind === 'call' ? 'call' : 'lesson';
}

const talks: LessonKind[] = ['call', 'roleplay', 'guided'];
const uses: LessonKind[] = [...talks, 'writing', 'speaking'];
const told: LessonKind[] = ['story', 'advanced', 'radio', 'listen'];

/** The first answer to every exercise. A mistake comes back until it is solved. */
const firsts = (log: Answer[]) => log.filter((a, i) => log.findIndex((x) => x.id === a.id) === i);

/** Right at once and without a hint, of all the exercises that somebody has checked. */
export function firstTries({ log, queue, expired }: Session) {
  const checked = firsts(log).filter((a) => a.verdict !== 'compare');
  return {
    right: checked.filter((a) => a.verdict === 'correct' && !a.helped).length,
    // What was left when the time was up counts too.
    of: checked.length + (expired ? queue.length : 0),
  };
}

/** How it went, for the words of the host. */
export type Mood = 'clean' | 'good' | 'rough' | 'talk';
export function moodOf(s: Session): Mood {
  if (talks.includes(s.lesson.kind)) return 'talk';
  const { right, of } = firstTries(s);
  if (!of) return 'good';
  return right === of ? 'clean' : right / of >= 0.7 ? 'good' : 'rough';
}

const wordCount = (text: string) => text.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;

/** Expressions met for the first time in this lesson. */
function fresh({ lesson, log }: Session, before: Known, after: Known) {
  const met = lesson.tasks.filter((t) => log.some((a) => a.id === t.id));
  const names = [...new Set(met.flatMap((t) => t.about ?? []))];
  return names.filter((name) => after.memory?.[name] && !before.memory?.[name]);
}

/** Old mistakes that this lesson has taken off the list. */
const gone = ({ log }: Session, before: Known, after: Known) =>
  before.mistakes.filter((id) => !after.mistakes.includes(id) && log.some((a) => a.id === id));

/** The longest row of right answers. */
function longestRun(log: Answer[]) {
  let [run, best] = [0, 0];
  for (const { verdict } of log) best = Math.max(best, (run = verdict === 'correct' ? run + 1 : 0));
  return best;
}

export type Fact = {
  kind:
    | 'first'
    | 'minutes'
    | 'seconds'
    /** New words, old mistakes, words of Polish the learner has met or used, a run. */
    | 'fresh'
    | 'gone'
    | 'read'
    | 'heard'
    | 'said'
    | 'wrote'
    | 'run';
  value: number;
  of?: number;
};

/** Something to be proud of besides the score: what is new, what is gone, how much Polish it was. */
function gain(s: Session, before: Known, after: Known): Fact | undefined {
  const { lesson, log } = s;
  const [learned, solved] = [fresh(s, before, after).length, gone(s, before, after).length];
  if (learned || solved)
    return learned >= solved ? { kind: 'fresh', value: learned } : { kind: 'gone', value: solved };
  if (uses.includes(lesson.kind)) {
    const value = log.reduce((sum, a) => sum + wordCount(a.text), 0);
    const typed = ['writing', 'roleplay'].includes(lesson.kind);
    if (value) return { kind: typed ? 'wrote' : 'said', value };
  }
  if (told.includes(lesson.kind)) {
    const tasks = lesson.tasks.filter((t) => log.some((a) => a.id === t.id));
    const lines = tasks.flatMap((t) => [t.listen ?? '', ...linesOf(t).map(([, text]) => text)]);
    const value = wordCount(lines.join(' '));
    const aloud = ['radio', 'listen'].includes(lesson.kind);
    if (value) return { kind: aloud ? 'heard' : 'read', value };
  }
  const run = longestRun(log);
  if (run > 2 && run < log.length) return { kind: 'run', value: run };
}

/**
 * Up to three numbers, and only honest ones. `before` is the profile from the moment the lesson was
 * opened, `talked` the length of a call.
 */
export function factsOf(s: Session, before: Known, after: Known, talked = 0): Fact[] {
  const { right, of } = firstTries(s);
  // Nobody is graded in a call, and a zero is a reproach.
  const call = s.lesson.kind === 'call';
  const ms = call ? talked : (s.ms ?? 0);
  const more = gain(s, before, after);
  return [
    ...(right && !call ? [{ kind: 'first', value: right, of } as const] : []),
    ...(ms < 1000
      ? []
      : ms < 60_000
        ? [{ kind: 'seconds', value: Math.round(ms / 1000) } as const]
        : [{ kind: 'minutes', value: Math.round(ms / 60_000) } as const]),
    ...(more ? [more] : []),
  ];
}

/** What the number is about, in a word or two: „4 ошибки ушли“, „5 новых слов“. */
export function caption({ kind, value }: Fact, lang: Lang) {
  const ru = (one: string, few: string, lots: string) => many(value, one, few, lots);
  const word = ru('слово', 'слова', 'слов');
  const words = value === 1 ? 'word' : 'words';
  const texts: Record<Fact['kind'], [string, string]> = {
    first: ['с первого раза', 'on the first try'],
    minutes: [ru('минута', 'минуты', 'минут'), value === 1 ? 'minute' : 'minutes'],
    seconds: [ru('секунда', 'секунды', 'секунд'), value === 1 ? 'second' : 'seconds'],
    fresh: [ru('новое слово', 'новых слова', 'новых слов'), 'new ' + words],
    gone: [
      ru('ошибка ушла', 'ошибки ушли', 'ошибок ушло'),
      (value === 1 ? 'mistake' : 'mistakes') + ' gone',
    ],
    read: [word + ' прочитано', words + ' read'],
    heard: [word + ' услышано', words + ' heard'],
    said: [word + ' сказано', words + ' said'],
    wrote: [word + ' написано', words + ' written'],
    run: ['подряд', 'in a row'],
  };
  return texts[kind][lang === 'ru' ? 0 : 1];
}

/** Three numbers with the longest words under them need a ticket as wide as this. */
const ROOMY = 322;
/** What a ticket has room for. On a narrow one the time gives way: nobody is proud of it. */
export const fitting = <T>(parts: T[], width = ROOMY) =>
  width < ROOMY && parts.length > 2 ? [parts[0], parts[parts.length - 1]] : parts;

export type Slip = {
  id: string;
  /** What somebody has said, if the question is about it. */
  heard?: string;
  /** What was asked. A sentence with a gap says it itself. */
  ask?: string;
  /** The right answer, with the rest of its sentence before and after it. */
  text?: [string, string, string];
  /** It can be read aloud. */
  polish?: boolean;
  /** A word whose picture belongs to it. */
  shows?: string;
  why: string;
};

function written(o: Option, lang: Lang) {
  if (typeof o !== 'object') return o;
  if ('image' in o) return;
  return 'audio' in o ? o.audio : 'shows' in o ? o.shows : local(o, lang);
}

/** The exercises that went wrong: what it was about, what would have been right, and why. */
export function slipsOf(s: Session, lang: Lang): Slip[] {
  const wrong = new Set(s.log.filter((a) => a.verdict === 'retry').map((a) => a.id));
  return [...wrong].map((id) => {
    const t = currentTask({ ...s, queue: [id] });
    const why = local(t.why, lang);
    const right =
      'options' in t
        ? t.correct.map((i) => written(t.options[i], lang)).join(' · ')
        : 'answers' in t
          ? t.answers[0]
          : 'sample' in t
            ? t.sample
            : undefined;
    const options = 'options' in t ? t.correct.map((i) => t.options[i]) : [];
    const shows =
      t.shows ?? options.flatMap((o) => (typeof o === 'object' && 'shows' in o ? o.shows : []))[0];
    const more = {
      // Only a translation is not in Polish.
      polish: !options.some((o) => typeof o === 'object' && 'ru' in o),
      ...(shows && { shows }),
      ...(t.lines?.length === 1 && !t.fill && { heard: t.lines[0][1] }),
      why,
    };
    const context = t.fill?.[1] ?? (t.context && local(t.context, lang));
    const [head, ...tail] = context?.split(/_{2,}/) ?? [];
    if (tail.length && right) return { id, text: [head, right, tail.join('')], ...more };
    // The task itself says little when there is a sentence it is about.
    const ask = (typeof t.context === 'object' && context) || (!t.lines && t.listen);
    const text: Slip['text'] = right ? ['', right, ''] : undefined;
    return { id, ask: ask || local(t.prompt, lang), ...(text && { text }), ...more };
  });
}

/** The expressions that went wrong, and in how many days they come back. */
export function comesBack(s: Session, { memory = {} }: Known, now: number) {
  if (s.preview) return;
  const wrong = s.log.filter((a) => a.verdict === 'retry').map((a) => a.id);
  const about = s.lesson.tasks.filter((t) => wrong.includes(t.id)).flatMap((t) => t.about ?? []);
  const names = [...new Set(about)].filter((name) => memory[name]);
  if (!names.length) return;
  const days = Math.min(...names.map((name) => memory[name].due)) - dayOf(now);
  return { names, days };
}

/** A word for the album: its picture goes by its Polish name, the note is a translation. */
export type Learned = { name: string; pl: string; note: string };
type Word = { name: string; pl: string; ru: string; en: string };
/** The words of the course that a lesson has brought. */
export function learnedIn(
  words: Word[],
  s: Session,
  before: Known,
  after: Known,
  lang: Lang
): Learned[] {
  const names = fresh(s, before, after);
  return words
    .filter((w) => names.includes(w.name))
    .map((w) => ({ name: w.name, pl: w.pl, note: w[lang] }));
}
/** Three of them for the end of the lesson. A word with a picture goes before one without. */
export const chosen = (words: Learned[], drawn: (pl: string) => boolean): Learned[] => {
  const shown = words.filter(({ pl }) => drawn(pl));
  return (shown.length ? shown : words).slice(0, 3);
};

/** 1 минута, 2 минуты, 5 минут. */
export function many(n: number, one: string, few: string, lots: string) {
  const [last, teens] = [n % 10, n % 100];
  if (last === 1 && teens !== 11) return one;
  return last > 1 && last < 5 && (teens < 12 || teens > 14) ? few : lots;
}

/** A short word stays with the next one: „к семи“ and „в расписании“ are not torn apart. */
export const tied = (text: string) =>
  text
    .split(' ')
    .reduce((line, word) => line + (/(^|\s)\p{L}{1,2}$/u.test(line) ? '\u00a0' : ' ') + word);
