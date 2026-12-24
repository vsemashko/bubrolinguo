import type { Label, Lesson, Option, Part, Task } from '../concert/schema.ts';
import { glossParts, wordKey } from '../concert/words.ts';
import type { Topic, Unit } from './course.ts';
import { courseWords } from './vocabulary.ts';

type Mix = Record<Part, number>;
const mix = (meaning: number, tiles: number, form: number, context: number, own: number): Mix => ({
  ...{ meaning, tiles, form, context, own },
});
/** Allowed mixes by the place of a lesson in its unit. An empty review is filled when it opens. */
const [STORY, RADIO, REVIEW] = [1, 3, 4];
const plan: Mix[][] = [
  [mix(4, 4, 1, 1, 0), mix(3, 4, 3, 0, 0)],
  [mix(0, 0, 0, 5, 0)],
  [mix(0, 5, 3, 2, 0)],
  [mix(0, 0, 0, 6, 0)],
  [mix(0, 0, 0, 0, 0), mix(0, 4, 2, 2, 2)],
  [mix(0, 5, 1, 2, 2)],
];
const kinds: Record<Part, Task['kind'][]> = {
  meaning: ['choice'],
  tiles: ['order'],
  form: ['choice', 'type', 'order'],
  context: ['choice'],
  own: ['type', 'write', 'speak', 'respond'],
};
const cyrillic = /[а-яё]/i;
const addressed =
  /(?<![а-яё])ты\s+(?:(?:не|уже|ещё|всё|верно|правильно)\s+)*(?:[а-яё]+(?:л|ла|лся|лась)|готова?|прав|права|должен|должна|уверена?)(?![а-яё])/i;
const he = /\p{L}(?:łem|łbym)(?!\p{L})/u;
const she = /\p{L}(?:łam|łabym)(?!\p{L})/u;

const both = (label: Label) => typeof label !== 'string' && !!label.ru.trim() && !!label.en.trim();
const read = (label: Label | Option) =>
  typeof label === 'string' ? label : 'ru' in label ? label.ru + ' / ' + label.en : '';
const spoken = (t: Task) => [
  read(t.context ?? ''),
  t.listen ?? '',
  ...(t.lines ?? []).map(([, line]) => line),
];

function counts(tasks: Task[]) {
  const n = mix(0, 0, 0, 0, 0);
  for (const t of tasks) if (t.part) n[t.part]++;
  return n;
}
const same = (a: Mix, b: Mix) => (Object.keys(a) as Part[]).every((k) => a[k] === b[k]);
const show = (n: Mix) => Object.values(n).join('/');

/** Tiles that make up the answer, or nothing when it cannot be built. */
function build(answer: string, words: string[]): number[] | undefined {
  const rest = wordKey(answer.replace(/[.,!?;:]+(?=\s|$)/g, ''));
  function next(left: string, used: number[]): number[] | undefined {
    if (!left) return used;
    for (const [i, word] of words.entries()) {
      const key = wordKey(word);
      if (used.includes(i) || !(left === key || left.startsWith(key + ' '))) continue;
      const found = next(left.slice(key.length).trim(), [...used, i]);
      if (found) return found;
    }
  }
  return next(rest, []);
}
/** Forms of one word share their beginning: środa, środę. */
function related(a: string, b: string) {
  const [x, y] = [wordKey(a), wordKey(b)];
  let n = 0;
  while (n < Math.min(x.length, y.length) && x[n] === y[n]) n++;
  return x !== y && n >= 2 && n >= Math.min(x.length, y.length) * 0.5;
}

function taskProblems(t: Task): string[] {
  const found: string[] = [];
  if (t.part && !kinds[t.part].includes(t.kind))
    found.push('kind ' + t.kind + ' does not train ' + t.part);
  const polish = typeof t.prompt === 'string' && !!t.prompt.trim() && !cyrillic.test(t.prompt);
  if (!both(t.hint) || !both(t.why) || !(both(t.prompt) || polish))
    found.push('prompt, hint and why need both languages');
  if (t.part === 'context' && !polish)
    found.push('ask a Polish question, so that the text alone shows the answer');
  if ([t.prompt, t.hint, t.why, t.context ?? ''].some((l) => addressed.test(read(l))))
    found.push('gender: the Russian text assumes who the learner is');
  if (t.kind === 'choice') {
    const n = t.options.length;
    const different = new Set(t.options.map((o) => JSON.stringify(o))).size === n;
    if (!different || (t.part === 'form' ? n < 2 || n > 4 : n !== 3))
      found.push('options must be three different ones');
    if (t.correct.length !== 1 || !t.options[t.correct[0]]) found.push('one key is needed');
  }
  if (t.kind === 'order') {
    const used = t.answers.map((a) => build(a, t.words));
    const broken = t.answers.find((_, i) => !used[i]);
    if (broken) found.push('"' + broken + '" cannot be built from the tiles');
    else {
      const spare = t.words.length - used[0]!.length;
      if (spare > 4 || (t.part === 'tiles' && spare < 2)) found.push('two to four spare tiles');
    }
  }
  if ('answers' in t && t.kind !== 'order') {
    if (t.answers.some((a) => he.test(a)) !== t.answers.some((a) => she.test(a)))
      found.push('gender: accept both forms');
  }
  if (t.part === 'meaning') {
    const text = wordKey([read(t.prompt), ...spoken(t)].join(' ')).toLocaleLowerCase('pl');
    if (!t.noGloss?.length || !t.noGloss.every((k) => text.includes(wordKey(k))))
      found.push('noGloss must hide the expression in question');
  }
  return found.map((p) => t.id + ': ' + p);
}

function lessonProblems(l: Lesson, i: number): string[] {
  const found: string[] = [];
  const n = counts(l.tasks);
  const size = Object.values(plan[i][0]).reduce((a, b) => a + b, 0) || 10;
  if (l.tasks.length !== size && !(i === REVIEW && !l.tasks.length))
    found.push('has ' + l.tasks.length + ' tasks instead of ' + size);
  else if (!plan[i].some((m) => same(m, n))) found.push('has the mix ' + show(n));
  if (!both(l.title) || !both(l.goal)) found.push('title and goal need both languages');
  if ([STORY, RADIO].includes(i) !== !!l.once) found.push('only a story and radio run once');
  const lines = l.tasks.reduce((sum, t) => sum + (t.lines?.length ?? 0), 0);
  if (i === STORY && (lines < 24 || lines > 28))
    found.push('has ' + lines + ' lines, 24-28 expected');
  const text = l.tasks.flatMap(spoken).map((s) => ' ' + words(s) + ' ');
  for (const key of Object.keys(l.glossary ?? {})) {
    if (key !== wordKey(key)) found.push('glossary key "' + key + '" is not normalised');
    else if (!text.some((s) => s.includes(' ' + key + ' ')))
      found.push('glossary entry "' + key + '" is never used');
  }
  return found.map((p) => l.id + ': ' + p);
}
const words = (text: string) =>
  (text.toLocaleLowerCase('pl').match(/[\p{L}\p{N}]+/gu) ?? []).join(' ');

/** What keeps a unit from being playable and fair. Each line starts with the id to fix. */
export function problems(unit: Unit): string[] {
  const { lessons, reserve } = unit;
  if (lessons.length !== plan.length) return [unit.id + ': needs six lessons'];
  const found = lessons.flatMap(lessonProblems);
  const spare = counts(reserve);
  if (reserve.length < 10 || spare.own < 4 || spare.tiles + spare.form < 6)
    found.push(unit.id + 'r: needs at least 10 tasks, 4 of them own');

  const seen = new Set<string>();
  const groups = [
    ...lessons.map((l) => [l.id, l.tasks] as const),
    [unit.id + 'r', reserve] as const,
    [unit.id + 'x', unit.extra?.tasks ?? []] as const,
  ];
  for (const [id, tasks] of groups) {
    for (const t of tasks) {
      if (seen.has(t.id) || !t.id.startsWith(id + '.'))
        found.push(t.id + ': id is wrong or repeated');
      seen.add(t.id);
    }
  }
  const all = groups.flatMap(([, tasks]) => tasks);
  found.push(...all.flatMap(taskProblems));
  for (const i of [STORY, RADIO])
    for (const t of lessons[i].tasks)
      if (!t.lines?.length) found.push(t.id + ': has no lines of its own');

  const choices = all.filter((t) => t.kind === 'choice');
  for (const place of [0, 1, 2]) {
    const n = choices.filter((t) => 'correct' in t && t.correct[0] === place).length;
    if (n > choices.length / 2)
      found.push(unit.id + ': the key is in place ' + (place + 1) + ' in ' + n + ' choices');
  }
  const tiles = all.filter((t) => t.kind === 'order' && t.part === 'tiles');
  const tricky = tiles.filter((t) => {
    if (t.kind !== 'order') return false;
    const used = build(t.answers[0], t.words) ?? [];
    const spares = t.words.filter((_, i) => !used.includes(i));
    return spares.some((s) => used.some((i) => related(s, t.words[i])));
  });
  if (tricky.length < (tiles.length * 2) / 3)
    found.push(unit.id + ': too few spare tiles are another form of a word in the answer');
  return found;
}

/** What the learner can tap: questions in Polish, sentences, dialogues and transcripts. */
const tappable = (t: Task) => [
  ...[t.prompt, t.context].filter((l) => typeof l === 'string'),
  ...(t.listen ? [t.listen] : []),
  ...(t.lines ?? []).map(([, line]) => line),
];

/** Words without a translation, and translations nobody can open. */
export function wordProblems(topic: Topic): string[] {
  const { id, units, words: dictionary } = topic;
  const found: string[] = [];
  const missing = new Set<string>();
  const used = new Set<string>();
  const lessons = units.flatMap((u) => [
    ...u.lessons,
    { ...u.lessons[0], glossary: undefined, tasks: u.reserve },
    ...(u.extra ? [u.extra] : []),
  ]);
  const examples = courseWords([topic]).map((w) => w.tasks.meaning);
  if (examples.length)
    lessons.push({ ...units[0].lessons[0], glossary: undefined, tasks: examples });
  for (const l of lessons) {
    for (const t of l.tasks) {
      // The expression in question stays hidden only until the answer.
      for (const task of [t, { ...t, noGloss: undefined }]) {
        for (const text of tappable(t)) {
          for (const part of glossParts(text, l, task, dictionary)) {
            if (part.key) used.add(part.key);
            else if (task !== t)
              for (const word of words(part.text).split(' ')) if (word) missing.add(word);
          }
        }
      }
    }
  }
  if (missing.size)
    found.push(
      'no translation for ' +
        [...missing]
          .sort()
          .map((w) => '"' + w + '"')
          .join(', ')
    );
  for (const [key, pair] of Object.entries(dictionary)) {
    if (key !== wordKey(key)) found.push('"' + key + '" is not normalised');
    else if (!used.has(key)) found.push('"' + key + '" is never used');
    if (!pair.every((s) => s.trim())) found.push('"' + key + '" needs both languages');
  }
  return found.map((p) => id + ': ' + p);
}
