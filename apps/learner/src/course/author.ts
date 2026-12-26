import { bank } from '../concert/grade.ts';
import { readInstead } from '../concert/pause.ts';
import { companion } from '../concert/voice-profiles.ts';
import {
  bi,
  type Actor,
  type Lesson,
  type LessonKind,
  type Line,
  type Reply,
  type Speaker,
  type Task,
} from '../concert/schema.ts';
import type { Unit } from './course.ts';
import { aims } from './continuations.ts';
import { targets } from './listening.ts';
import { FACT, UNKNOWN } from './story-check.ts';

/** Russian and English. */
export type Pair = readonly [string, string];
type Without<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type Draft = Without<Task, 'id'>;
/** What the learner reads or hears: a sentence, a dialogue, or a recording. */
type Scene = { context: string } | { lines: Line[] } | { listen: string; actor: Actor };

const both = ([ru, en]: Pair) => bi(ru, en);

export const group = (id: string, drafts: Draft[]) =>
  drafts.map((d, i) => {
    const place = String(i + 1).padStart(2, '0');
    return { ...d, id: id + (id.endsWith('.s') ? '' : '.') + place } as Task;
  });

export function lesson(
  id: string,
  kind: LessonKind,
  actor: Actor,
  title: Pair,
  goal: Pair,
  drafts: Draft[],
  more: Pick<Lesson, 'glossary' | 'once' | 'bye'> = {}
): Lesson {
  return {
    id,
    kind,
    actor,
    title: both(title),
    goal: both(goal),
    tasks: group(id, drafts),
    ...more,
  };
}

/** An exercise for a learner who is still shaky here. */
export const easier = (d: Draft): Draft => ({ ...d, level: 1 });
/** An exercise for a learner who finds the lesson easy. */
export const harder = (d: Draft): Draft => ({ ...d, level: 3 });

/** Pick the Polish definition. The expression itself has no tap translation. */
export const meaning = (
  prompt: string,
  scene: Scene,
  hide: string,
  options: string[],
  correct: number,
  hint: Pair,
  why: Pair
): Draft => ({
  part: 'meaning',
  kind: 'choice',
  prompt,
  ...scene,
  noGloss: [hide],
  options,
  correct: [correct],
  hint: both(hint),
  why: both(why),
});

/** Names keep their capital letter. On another tile it would show where to start. */
const named = /^(?:Karolin|Teodor|Rud[ek]|Szarlot|Bocian|Dzejson|Bart[ek]|Mar[ek]k)/;
const small = (sentence: string) =>
  sentence.replace(/(^|[.!?…]\s+)(\p{Lu}\p{L}*)/gu, (whole, space, word) =>
    named.test(word) ? whole : space + word.toLocaleLowerCase('pl')
  );

/** Build the translation. */
export function tiles(
  source: Pair,
  answers: string | string[],
  spare: string,
  hint: Pair,
  why: Pair
): Draft {
  const all = [answers].flat();
  return {
    part: 'tiles',
    kind: 'order',
    prompt: bi('Собери перевод из слов.', 'Build the translation.'),
    context: both(source),
    words: bank(all[0], small(all[0]), spare.split(' ')),
    answers: all,
    hint: both(hint),
    why: both(why),
  };
}

export const gap = (
  context: string,
  options: string[],
  correct: number,
  hint: Pair,
  why: Pair
): Draft => ({
  part: 'form',
  kind: 'choice',
  prompt: bi('Выбери подходящее слово.', 'Choose the word that fits.'),
  context,
  options,
  correct: [correct],
  hint: both(hint),
  why: both(why),
});

/** Word order without a translation. */
export function sort(answers: string | string[], hint: Pair, why: Pair): Draft {
  const all = [answers].flat();
  return {
    part: 'form',
    kind: 'order',
    prompt: bi('Расставь слова по порядку.', 'Put the words in order.'),
    words: bank(all[0], small(all[0]), []),
    answers: all,
    hint: both(hint),
    why: both(why),
  };
}

export const scene = (
  prompt: string | Pair,
  what: Scene,
  options: string[],
  correct: number,
  hint: Pair,
  why: Pair
): Draft => ({
  part: 'context',
  kind: 'choice',
  prompt: typeof prompt === 'string' ? prompt : both(prompt),
  ...what,
  options,
  correct: [correct],
  hint: both(hint),
  why: both(why),
});

type Said = [who: Speaker, text: string];
const nextOf: Record<Actor | 'narrator', string> = {
  narrator: 'Co będzie dalej?',
  karolina: 'Co odpowie Karolina?',
  teodor: 'Co odpowie Teodor?',
  rudek: 'Co odpowie pan Rudek?',
  professor: 'Co odpowie profesor?',
  szarlotka: 'Co odpowie Szarlotka?',
  bociana: 'Co odpowie Bociana?',
  dzejson: 'Co odpowie Dzejson?',
};
/** In a story: the right option is the next line, and `who` says it. */
export const next = (
  lines: Line[],
  who: keyof typeof nextOf,
  options: string[],
  correct: number,
  hint: Pair,
  why: Pair
): Draft => ({ ...scene(nextOf[who], { lines }, options, correct, hint, why), fill: [who, '___'] });

/** In a story: a word is missing in the next line. */
export const missing = (
  lines: Line[],
  fill: Said,
  options: string[],
  correct: number,
  hint: Pair,
  why: Pair
): Draft => ({
  ...scene(
    options.some((o) => o.includes(' ')) ? 'Czego tu brakuje?' : 'Którego słowa brakuje?',
    { lines },
    options,
    correct,
    hint,
    why
  ),
  fill,
});

/** Is it so? With „unknown” among the answers the learner also has to notice what nobody says. */
export const fact = (
  statement: string,
  lines: Line[],
  answer: boolean | 'unknown',
  hint: Pair,
  why: Pair,
  third = answer === 'unknown'
): Draft =>
  scene(
    'Prawda czy fałsz? ' + statement,
    { lines },
    third ? [...FACT, UNKNOWN] : FACT,
    answer === 'unknown' ? 2 : answer ? 0 : 1,
    hint,
    why
  );

/** The last lines of a story, and the words that are worth taking along. */
export const finale = (lines: Line[], pairs: [string, ...Pair][]): Draft => ({
  kind: 'pairs',
  prompt: bi('Составь пары.', 'Match the pairs.'),
  lines,
  pairs: pairs.map(([pl, ru, en]) => [pl, bi(ru, en)]),
  hint: bi('Все эти слова были в истории.', 'All of these words were in the story.'),
  why: bi('Все эти слова были в истории.', 'All of these words were in the story.'),
});

export const translate = (source: Pair, answers: string[], hint: Pair, why: Pair): Draft => ({
  part: 'own',
  kind: 'type',
  prompt: bi('Как это по-польски?', 'How do you say it in Polish?'),
  context: both(source),
  answers,
  hint: both(hint),
  why: both(why),
});

/** A line of the learner in a talk: what to say is given in the learner's language. */
export const reply = (
  prompt: Pair,
  lines: Line[],
  answers: string[],
  hint: Pair,
  why: Pair
): Draft => ({
  part: 'own',
  kind: 'type',
  prompt: both(prompt),
  lines,
  answers,
  hint: both(hint),
  why: both(why),
});

/** Words and their translations. */
export const match = (pairs: [string, ...Pair][], hint: Pair, why: Pair): Draft => ({
  kind: 'pairs',
  prompt: bi('Составь пары.', 'Match the pairs.'),
  pairs: pairs.map(([pl, ru, en]) => [pl, bi(ru, en)]),
  hint: both(hint),
  why: both(why),
});

/** Before a broadcast: four expressions that will be heard, in the form in which they are said. */
export const tuneIn = (...pairs: [string, ...Pair][]): Draft =>
  match(
    pairs,
    ['Всё это сейчас прозвучит в эфире.', 'You’ll hear all of these on the air in a moment.'],
    ['Всё это сейчас прозвучит в эфире.', 'You’ll hear all of these on the air in a moment.']
  );

/** A free answer. AI compares it with the goal, and the sample is shown without AI. */
export const write = (
  prompt: Pair,
  sample: string,
  goal: string,
  hint: Pair,
  why: Pair,
  /** What the learner answers. */
  lines?: Line[]
): Draft => ({
  part: 'own',
  kind: 'write',
  prompt: both(prompt),
  ...(lines && { lines }),
  sample,
  goal,
  hint: both(hint),
  why: both(why),
});

/** One turn of a chat. The character answers, and nothing blocks the next turn. */
export const talk = (
  prompt: Pair,
  sample: string,
  goal: string,
  hint: Pair,
  why: Pair,
  lines: Line[],
  /** What a caller answers when there is no tutor. */
  replies?: Reply[]
): Draft => ({
  kind: 'talk',
  prompt: both(prompt),
  lines,
  ...(replies && { replies }),
  sample,
  goal,
  hint: both(hint),
  why: both(why),
});

/** A word card for the optional practice after a unit. */
export const card = (source: Pair, answers: string[], hint: Pair, why: Pair): Draft => ({
  kind: 'flash',
  prompt: both(source),
  answers,
  hint: both(hint),
  why: both(why),
});

/** A phrase to say aloud. Typing it is fine too. */
export const say = (source: Pair, answers: string[], hint: Pair, why: Pair): Draft => ({
  kind: 'speak',
  prompt: bi('Скажи вслух по-польски.', 'Say it aloud in Polish.'),
  context: both(source),
  answers,
  hint: both(hint),
  why: both(why),
});

const plain = (text: string) =>
  ' ' + (text.toLocaleLowerCase('pl').match(/[\p{L}\p{N}]+/gu) ?? []).join(' ') + ' ';

/** The words of the key that the learner has to come up with. A scene checks understanding only. */
function needed(t: Task): string {
  if (t.part === 'meaning') return (t.noGloss ?? []).join(' ');
  if (t.part === 'form' && t.kind === 'choice' && typeof t.context === 'string') {
    // The word goes into the gap, and its neighbours show the phrase it belongs to.
    const [left, right = ''] = t.context.split(/_{2,}/);
    const around = [plain(left).trim().split(' ').slice(-2), plain(right).trim().split(' ')];
    return [...around[0], t.options[t.correct[0]], ...around[1].slice(0, 2)].join(' ');
  }
  return 'answers' in t ? t.answers[0] : '';
}
/** Which expressions an exercise needs. Their forms are prepared once for hundreds of exercises. */
export function about(expressions: Unit['expressions']) {
  const names = Object.keys(expressions).map(
    (name) => [name, expressions[name].map(plain)] as const
  );
  return (t: Task | string) => {
    const words = plain(typeof t === 'string' ? t : needed(t));
    return names.flatMap(([name, forms]) => (forms.some((f) => words.includes(f)) ? name : []));
  };
}

/** Mark every exercise with the expressions it needs. */
export function unit(u: Unit): Unit {
  const find = about(u.expressions);
  const mark = (t: Task): Task => ({ ...t, about: t.about ?? find(t) });
  return {
    ...u,
    lessons: u.lessons.map((l) => ({
      ...l,
      tasks: l.tasks.map(mark),
      ...(l.debut && { debut: l.debut.map(mark) }),
      ...(l.variants && { variants: l.variants.map((row) => row.map(mark)) }),
    })),
    reserve: u.reserve.map(mark),
    ...(u.extra && { extra: { ...u.extra, tasks: u.extra.tasks.map(mark) } }),
  };
}

/** The first performance of a lesson: ten exercises that tell one small story. */
export type Debut = {
  title: Pair;
  goal: Pair;
  tasks: Draft[];
  /** Exercise numbers in the story and in the later rounds, counting from one. */
  listening?: { first: [number, number]; again: [number, number] };
  /** Words that mean something else in this story. */
  glossary?: Lesson['glossary'];
};

/** A listening question needs a complete scene the learner can also read. */
function byEar(t: Task): Task {
  if (t.kind !== 'choice' || t.fill) return t;
  const hearing = { byEar: true, transcribe: targets[t.id] } as const;
  if (t.lines || t.listen) return { ...t, ...hearing };
  if (typeof t.context !== 'string') return t;
  return { ...t, ...hearing, listen: t.context, actor: companion(t), context: undefined };
}

/** All variants at the same place have the same listening or reading mode. */
function present(t: Task, i: number, places?: number[]): Task {
  if (!places) return t;
  if (places.includes(i + 1)) return byEar(t);
  return t.listen ? readInstead(t) : t;
}

/** The fixed review and the reserve each have their own comprehension questions. */
const reviewQuestion = (t: Task) => (t.part === 'context' ? byEar(t) : t);

/**
 * Give a lesson its first performance, and every place of its later rounds more exercises to pick
 * from: an easier, a similar and a harder one.
 */
export const vary = (
  u: Unit,
  stock: Record<string, Draft[][]>,
  /** Words that have another meaning in one of the lessons. */
  glossaries: Record<string, Lesson['glossary']> = {},
  debuts: Record<string, Debut> = {}
): Unit =>
  unit({
    ...u,
    reserve: u.reserve.map(reviewQuestion),
    lessons: u.lessons.map((l) => {
      const { title, goal, tasks, glossary: own, listening } = debuts[l.id] ?? {};
      const again = (t: Task, i: number) => present(t, i, listening?.again);
      const id = (i: number, n: number) => l.tasks[i]?.id + 'abcdef'[n];
      const variants = stock[l.id]?.map((row, i) =>
        row.map((d, n) => again({ ...d, id: id(i, n) } as Task, i))
      );
      const more = glossaries[l.id] ?? own;
      const glossary = more && { ...l.glossary, ...glossaries[l.id], ...own };
      return {
        ...l,
        ...(title && { title: both(title) }),
        ...(goal && { goal: both(goal) }),
        ...(tasks && {
          debut: group(l.id + '.s', tasks).map((t, i) => {
            if (t.kind === 'write' && aims[l.id])
              return {
                ...t,
                about: [aims[l.id]],
                ...(!l.id.endsWith('l6') && { byVoice: true as const }),
              };
            return present(t, i, listening?.first);
          }),
        }),
        tasks: l.tasks.map(l.kind === 'review' && !tasks ? reviewQuestion : again),
        ...(glossary && { glossary }),
        ...(variants && { variants }),
      };
    }),
  });
