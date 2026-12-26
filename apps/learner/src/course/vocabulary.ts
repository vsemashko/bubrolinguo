import type { Profile } from '../concert/engine.ts';
import { dueDay } from '../concert/memory.ts';
import { actors, bi, type Actor, type Label, type Task } from '../concert/schema.ts';
import { canSay } from '../concert/tale.ts';
import type { Words } from '../concert/words.ts';
import type { Topic, Unit } from './course.ts';
import { decoysFor, slipsIn } from './decoys.ts';
import type { Forms } from './dictionary.ts';
import { metIn } from './met.ts';
import { isStudied, level } from './study.ts';

/**
 * A sentence with ___ where a word is missing, and the three words to choose from: 'latarkę |
 * suszarkę | wiertarkę'. The first one is right, and the others neither make sense nor give
 * themselves away by their ending. `who` says it, if it is not for anybody.
 */
export type Gap = readonly [text: string, options: string, who?: Actor];
/** A word worth keeping, in its basic form. */
export type Word = {
  pl: string;
  ru: string;
  en: string;
  /** A sentence with the word between asterisks: 'Mam *suszarkę*!' */
  example: string;
  kind: 'noun' | 'verb' | 'other';
  /** The expression of the unit it belongs to, when that is written differently. */
  about?: string;
  /** Polish reading of a short written message, e.g. nwm → nie wiem. */
  expansion?: string;
  /** Reading inside a sentence when the dictionary form would not fit, e.g. PW → pe wu. */
  readingInText?: string;
  /** Other answers to accept. */
  also?: string[];
  /** The same verb in the other aspect. */
  pair?: string;
  /** Words so close in meaning that they cannot stand beside it as a wrong answer. */
  like?: string[];
  gap?: Gap;
};
type Exercise = 'meaning' | 'ear' | 'pick' | 'card';
/**
 * The pictures one could take for the picture of this word. Nothing when it does not say by itself
 * which word it is.
 */
export type Clear = (word: string) => readonly string[] | undefined;
const none: Clear = () => undefined;
export type KnownWord = Word & {
  /** What the memory calls it. */
  name: string;
  unit: Unit;
  /** The lesson that brings it. A word that is only in a theme has none. */
  lesson?: string;
  like: string[];
  /** A word is looked for among pictures only when its own one is clear. */
  tasks: Record<Exercise, Task> & { look?: Task; gap?: Task };
};

const places = [
  [0, 1, 2],
  [1, 2, 0],
  [2, 0, 1],
];

const plain = (example: string) => example.replaceAll('*', '');

const close = (a: Word, b: Word) =>
  a.pl === b.pl || !!a.like?.includes(b.pl) || !!b.like?.includes(a.pl);

/**
 * Two wrong answers of the same kind, from the same unit if it has enough of them. An adjective
 * among adverbs and expressions would be known by its ending.
 */
function others(word: Word, own: Word[], all: Word[], forms: Topic['forms']): Word[] {
  const shape = ({ pl }: Word) => forms?.[pl]?.kind === 'adjective';
  const fits = (list: Word[]) => list.filter((a) => a.kind === word.kind && !close(a, word));
  const alike = (list: Word[]) => fits(list).filter((a) => shape(a) === shape(word));
  // One topic by itself may have too few adjectives.
  const enough = (list: Word[]) => (list.length > 2 ? list : undefined);
  const pool = enough(alike(own)) ?? enough(alike(all)) ?? fits(all);
  const i = own.indexOf(word);
  const first = pool[i % pool.length];
  const rest = pool.filter((a) => a !== first && !first.like?.includes(a.pl));
  return [first, rest[(i * 3 + 1) % rest.length]];
}

/** Four pictures of a unit, and only one of them can be the word. */
function gallery(word: Word, own: Word[], clear: Clear): Word[] | undefined {
  const doubles = clear(word.pl);
  const pool = own.filter((a) => !close(a, word) && !doubles?.includes(a.pl));
  if (!doubles || pool.length < 3) return;
  const from = own.indexOf(word) % pool.length;
  const four = [...pool.slice(from), ...pool.slice(0, from)].slice(0, 3);
  four.splice(word.pl.length % 4, 0, word);
  return four;
}

/** English has one word for both verbs of a pair, so a card has to say which one it wants. */
const wanted = (word: Word, forms?: Forms) =>
  word.pair && forms?.kind === 'verb'
    ? ' (' + (forms.aspect === 'perf' ? 'done once' : 'in progress or often') + ')'
    : '';

/** How a word begins, but never so much of a short one that it would be the answer. */
function begins(pl: string, letters: number): Label {
  const [word, more] = pl.split(' ');
  if (word.length <= 3)
    return bi(
      (more ? 'В первом слове ' : 'В нём ') +
        ['одна буква', 'две буквы', 'три буквы'][word.length - 1] +
        '.',
      (more ? 'The first word has ' : 'It has ') +
        ['one letter', 'two letters', 'three letters'][word.length - 1] +
        '.'
    );
  const start = '„' + pl.slice(0, letters) + '…”';
  return bi('Начинается на ' + start, 'It starts with ' + start);
}

const everyone = Object.keys(actors) as Actor[];
/** The word has to be found in a sentence, by its meaning. */
function missing({ pl, ru, en, gap, expansion }: Word, about: string[], id: string, place: number) {
  if (!gap) return;
  const [context, list, who] = gap;
  const options = list.split(' | ');
  const whole = context.replace('___', options[0]);
  // The words fit the one who says them, and it is not always the same one.
  const fit = everyone.filter((actor) => canSay(actor, whole));
  const task: Task = {
    id: id + 'gap',
    kind: 'choice',
    about,
    actor: who ?? fit[whole.length % fit.length],
    expansion,
    prompt: expansion
      ? bi('Что напишешь в чате?', 'What would you text?')
      : bi('Какое слово здесь пропущено?', 'Which word is missing here?'),
    context,
    options: places[place].map((n) => options[n]),
    correct: [places[place].indexOf(0)],
    hint: bi('Нужно слово со значением «' + ru + '».', 'You need the word for “' + en + '”.'),
    why: bi(pl + ' – ' + ru, pl + ': ' + en),
  };
  return task;
}

function exercises(
  word: Word,
  i: number,
  unit: Unit,
  all: Word[],
  forms: Topic['forms'],
  clear: Clear,
  decoys: Decoys
): KnownWord['tasks'] {
  const { pl, ru, en, also = [], example, expansion } = word;
  const id = unit.id + 'w.' + pl + '.';
  const about = [word.about ?? pl];
  const three = [word, ...others(word, unit.vocabulary!, all, forms)];
  // The right answer has no pattern, and it moves between the exercises of one word.
  const place = [...pl].reduce((n, c) => n * 31 + c.charCodeAt(0), i) % 3;
  /** The three words in one of three orders. The right one stands in another place in each. */
  const turned = (by: number) => places[(place + by) % 3];
  const translated = (by: number) => ({
    options: turned(by).map((n) => bi(three[n].ru, three[n].en)),
    correct: [turned(by).indexOf(0)],
  });
  const full = expansion ? pl + ' → ' + expansion : pl;
  const why = bi(full + ' – ' + ru, full + ': ' + en);
  const seen = bi('В примере: ' + plain(example), 'In a sentence: ' + plain(example));
  const four = gallery(word, unit.vocabulary!, clear);
  const gap = missing(word, about, id, (place + pl.length) % 3);
  return {
    ...(gap && { gap }),
    ...(four && {
      look: {
        id: id + 'look',
        kind: 'choice',
        prompt: bi('Где здесь „' + pl + '”?', 'Which one is „' + pl + '”?'),
        context: plain(example),
        noGloss: [example.split('*')[1]],
        options: four.map((w) => ({ shows: w.pl })),
        correct: [four.indexOf(word)],
        hint: bi('Пример рядом говорит, о чём это слово.', 'The sentence tells what it is about.'),
        why,
      },
    }),
    meaning: {
      id: id + 'meaning',
      kind: 'choice',
      expansion,
      prompt: bi('Что значит „' + pl + '”?', 'What does „' + pl + '” mean?'),
      context: plain(example),
      noGloss: [example.split('*')[1]],
      ...translated(0),
      hint: bi('Подумай, какой перевод подходит к примеру.', 'Which one fits the example?'),
      why,
    },
    // For written shorthand the second recognition exercise asks for its full wording.
    ear: expansion
      ? {
          id: id + 'expand',
          kind: 'choice',
          expansion,
          prompt: bi('Как понять „' + pl + '” в чате?', 'What does “' + pl + '” mean in chat?'),
          options: turned(1).map((n) => three[n].expansion ?? three[n].pl),
          correct: [turned(1).indexOf(0)],
          hint: bi(ru, en),
          why,
        }
      : {
          id: id + 'ear',
          kind: 'choice',
          prompt: bi('Что это значит?', 'What does it mean?'),
          listen: pl,
          noGloss: [pl],
          ...translated(1),
          hint: seen,
          why,
        },
    pick: {
      id: id + 'pick',
      kind: 'choice',
      about,
      expansion,
      prompt: expansion
        ? bi('Как это пишут в чате?', 'How would you text this?')
        : bi('Как это по-польски?', 'How do you say it in Polish?'),
      context: bi(ru, en),
      shows: pl,
      options: turned(2).map((n) => three[n].pl),
      correct: [turned(2).indexOf(0)],
      hint: begins(pl, 1),
      why: expansion ? why : seen,
    },
    card: {
      id: id + 'card',
      kind: 'flash',
      about,
      expansion,
      prompt: expansion
        ? bi('Напиши коротко в чате «' + ru + '»', 'Text “' + en + '” in short form')
        : bi(
            ru[0].toLocaleUpperCase('ru') + ru.slice(1),
            en[0].toUpperCase() + en.slice(1) + wanted(word, forms?.[pl])
          ),
      shows: pl,
      answers: [pl, ...also],
      ...(pl.includes(' ') && { spares: decoys(word, i, unit.vocabulary!) }),
      hint: begins(pl, 2),
      why: expansion ? why : seen,
    },
  };
}

/** The words that a word must not be confused with, whichever of the two has said so. */
function rivals(all: Word[]): (word: Word) => Word[] {
  const [byName, saidBy] = [new Map<string, Word>(), new Map<string, Word[]>()];
  for (const word of all) byName.set(word.pl, word);
  for (const word of all)
    for (const pl of word.like ?? []) saidBy.set(pl, [...(saidBy.get(pl) ?? []), word]);
  return ({ pl, like = [] }) => [
    ...new Set([...like.flatMap((x) => byName.get(x) ?? []), ...(saidBy.get(pl) ?? [])]),
  ];
}

/** So many neighbours are enough to borrow a word or two from. */
const NEAR = 12;
/** The false tiles for a phrase that stands in this place of its unit. */
type Decoys = (phrase: Word, i: number, own: Word[]) => string[];
function decoysAmong(all: Word[], forms: Record<string, Forms>, like: (w: Word) => Word[]): Decoys {
  const asked = new Set(all.flatMap(({ pl }) => (pl.includes(' ') ? pl.split(/[ ,!?.…]+/) : [])));
  const slips = slipsIn(forms, asked);
  return (phrase, i, own) => {
    const near = like(phrase);
    const others = [...own.slice(i + 1), ...own.slice(0, i)]
      .slice(0, NEAR)
      .filter((w) => !near.includes(w));
    return decoysFor(
      [phrase.pl, ...(phrase.also ?? [])],
      others.map((w) => w.pl),
      slips
    );
  };
}

function describe(
  unit: Unit,
  all: Word[],
  forms: Topic['forms'],
  clear: Clear,
  like: (word: Word) => Word[],
  decoys: Decoys
): KnownWord[] {
  const met = metIn(unit, forms);
  return (unit.vocabulary ?? []).map((word, i) => ({
    ...word,
    unit,
    lesson: met[word.pl],
    name: word.about ?? word.pl,
    like: like(word).flatMap((a) => [a.pl, a.ru]),
    tasks: exercises(word, i, unit, all, forms, clear, decoys),
  }));
}

const made = new WeakMap<Topic[], Map<Clear, KnownWord[]>>();
/** Every word of the course with its exercises. They are always the same, so they are made once. */
export function courseWords(topics: Topic[], clear = none): KnownWord[] {
  const known = made.get(topics)?.get(clear);
  if (known) return known;
  const all = topics.flatMap((t) => t.units).flatMap((u) => u.vocabulary ?? []);
  const forms = Object.assign({}, ...topics.map((t) => t.forms));
  const like = rivals(all);
  const decoys = decoysAmong(all, forms, like);
  const words = topics.flatMap((t) =>
    t.units.flatMap((u) => describe(u, all, forms, clear, like, decoys))
  );
  made.set(topics, (made.get(topics) ?? new Map<Clear, KnownWord[]>()).set(clear, words));
  return words;
}

/** The words the learner learns: from finished lessons, and those they have chosen. */
export const knownWords = (
  topics: Topic[],
  p: Pick<Profile, 'completed' | 'memory' | 'study'>,
  clear = none
) => courseWords(topics, clear).filter((w) => isStudied(w, p));

/** Translations of the basic forms, for a tap after the answer. */
export const lemmas = (topics: Topic[]): Words =>
  Object.fromEntries(courseWords(topics).map(({ pl, ru, en }) => [pl.toLowerCase(), [ru, en]]));

/** How many words are new and how many are due. */
export function wordCounts(topics: Topic[], p: Profile, now: number) {
  const words = knownWords(topics, p);
  return {
    all: words.length,
    fresh: words.filter((w) => !level(p, w.name)).length,
    due: words.filter((w) => dueDay(p, w.name, now) !== undefined).length,
  };
}
