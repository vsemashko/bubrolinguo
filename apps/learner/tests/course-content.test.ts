import test from 'node:test';
import assert from 'node:assert/strict';
import { problems, wordProblems } from '../src/course/check.ts';
import type { Unit } from '../src/course/course.ts';
import { problemsOf } from '../src/course/dictionary.ts';
import { more } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import {
  bi,
  type Lesson,
  type LessonKind,
  type Line,
  type Stage,
  type Task,
} from '../src/concert/schema.ts';
import type { Words } from '../src/concert/words.ts';

const help = { hint: bi('Когда?', 'When?'), why: bi('В среду.', 'On Wednesday.') };
const talk = (n: number): Line[] =>
  Array.from({ length: n }, () => ['karolina', 'Pasuje mi środa.']);

type Choice = Extract<Task, { kind: 'choice' | 'multi' | 'action' }>;
function make(id: string, part: Task['part'], i: number): Task {
  const base = { ...help, id, part, prompt: bi('Выбери.', 'Choose.') };
  if (part === 'tiles')
    return {
      ...base,
      kind: 'order',
      context: bi('Давай в среду.', 'Let’s do Wednesday.'),
      words: ['Spotkajmy', 'się', 'w', 'środę', 'środa', 'na'],
      answers: ['Spotkajmy się w środę'],
    };
  if (part === 'own') return { ...base, kind: 'type', answers: ['Pasuje mi środa'] };
  return {
    ...base,
    kind: 'choice',
    ...(part === 'context' && { prompt: 'Co mówi Karolina?' }),
    ...(part === 'form' ? { context: 'Umówmy się ___ środę.' } : { lines: talk(1) }),
    ...(part === 'meaning' && { noGloss: ['pasuje mi'] }),
    options: ['na', 'po', 'od'],
    correct: [i % 3],
  };
}
function lesson(id: string, kind: LessonKind, parts: string): Lesson {
  const names = { m: 'meaning', t: 'tiles', f: 'form', c: 'context', o: 'own' } as const;
  return {
    id,
    kind,
    actor: 'karolina',
    title: bi('Среда', 'Wednesday'),
    goal: bi('Договорись о встрече.', 'Arrange to meet.'),
    tasks: [...parts].map((p, i) =>
      make(id + '.' + String(i + 1).padStart(2, '0'), names[p as keyof typeof names], i)
    ),
  };
}
const studio: Stage = { at: 'karolina', on: ['karolina', 'teodor'] };
const visit: Stage = { at: 'karolina', on: ['karolina', 'teodor', 'rudek'] };
/** A story as short as it may be, with every kind of question. */
function tale(id: string): Lesson {
  const l = lesson(id, 'story', 'cccccc');
  l.tasks.forEach((t) => (t.lines = talk(3)));
  const [first, second, third, fourth, fifth, sixth] = l.tasks as Choice[];
  first.lines = [['narrator', 'Karolina i Teodor mają próbę.', studio], ...talk(3)];
  second.fill = ['teodor', '___'];
  second.options = ['Nie pasuje mi.', 'Pasuje mi środa.', 'Jest środa.'];
  third.fill = ['teodor', 'Pasuje ___ środa.'];
  third.options = ['mnie', 'ja', 'mi'];
  third.correct = [2];
  third.lines = talk(8);
  fourth.options = ['Prawda', 'Fałsz'];
  fourth.correct = [0];
  fourth.lines = [['narrator', 'Wchodzi pan Rudek.', visit], ['rudek', 'Jest środa.'], ...talk(1)];
  fifth.lines = [['narrator', 'Jest cicho.'], ...talk(2)];
  sixth.lines = [['narrator', 'Jest cicho.'], ...talk(2)];
  l.tasks.push({
    ...help,
    id: id + '.07',
    kind: 'pairs',
    prompt: bi('Составь пары.', 'Match the pairs.'),
    pairs: ['środa', 'pasuje', 'jest', 'pan'].map((pl) => [pl, bi(pl + '!', pl + '?')]),
    lines: [['narrator', 'Koniec.']],
  });
  return l;
}
function unit(): Unit {
  const story = tale('t01u2l2');
  const radio = lesson('t01u2l4', 'radio', 'cccccc');
  return {
    id: 't01u2',
    title: bi('Время', 'Time'),
    goal: bi('Предложи время.', 'Suggest a time.'),
    lessons: [
      lesson('t01u2l1', 'mixed', 'mtmttcmtfm'),
      { ...story, once: true },
      lesson('t01u2l3', 'mixed', 'ttcftftcft'),
      { ...radio, once: true },
      lesson('t01u2l5', 'review', ''),
      lesson('t01u2l6', 'review', 'tftctotcot'),
    ],
    expressions: {},
    reserve: lesson('t01u2r', 'review', 'tftttfoooo').tasks,
  };
}
/** The sample unit with one thing spoiled. */
function spoil(change: (u: Unit) => void) {
  const u = structuredClone(unit());
  change(u);
  return problems(u);
}
const order = (t: Task) => t as Task & { words: string[]; answers: string[] };
const choice = (t: Task) => t as Task & { options: string[]; correct: number[] };
const typed = (t: Task) => t as Task & { answers: string[] };

function one(change: (u: Unit) => void, id: string, about: RegExp) {
  const found = spoil(change);
  assert.equal(found.length, 1, JSON.stringify(found));
  assert(found[0].startsWith(id + ':'), found[0]);
  assert.match(found[0], about);
}

test('a complete unit has no problems', () => {
  assert.deepEqual(problems(unit()), []);
});

test('counts every lesson and its mix', () => {
  one((u) => u.lessons[0].tasks.pop(), 't01u2l1', /10/);
  one((u) => u.lessons[2].tasks.pop(), 't01u2l3', /10/);
  one((u) => (u.lessons[5].tasks[0].part = 'form'), 't01u2l6', /mix|kind/);
  one((u) => u.reserve.pop(), 't01u2r', /10/);
  one((u) => u.lessons.pop(), 't01u2', /six lessons/);
});

test('ids belong to their lesson and never repeat', () => {
  one((u) => (u.lessons[0].tasks[1].id = 't01u2l1.01'), 't01u2l1.01', /id/);
  one((u) => (u.reserve[0].id = 't01u1r.01'), 't01u1r.01', /id/);
});

test('support is in both languages and questions may be Polish', () => {
  one((u) => (u.lessons[0].tasks[0].why = 'w środę'), 't01u2l1.01', /both languages/);
  one((u) => (u.lessons[0].tasks[0].hint = bi('Когда?', ' ')), 't01u2l1.01', /both languages/);
  one((u) => (u.lessons[0].tasks[0].prompt = 'Выбери.'), 't01u2l1.01', /both languages/);
  assert.deepEqual(
    spoil((u) => (u.lessons[0].tasks[0].prompt = 'Co to znaczy?')),
    []
  );
});

test('a choice has three different options, one key and no favourite place', () => {
  one((u) => (choice(u.lessons[0].tasks[0]).options = ['a', 'b']), 't01u2l1.01', /options/);
  one((u) => (choice(u.lessons[0].tasks[0]).options = ['a', 'b', 'a']), 't01u2l1.01', /options/);
  one((u) => (choice(u.lessons[0].tasks[0]).correct = [3]), 't01u2l1.01', /key/);
  const same = spoil((u) => {
    for (const l of u.lessons) for (const t of l.tasks) if (t.kind === 'choice') t.correct = [1];
  });
  assert(same.some((p) => /place/.test(p)));
});

test('tiles build every answer and carry a few forms that do not fit', () => {
  const at = (u: Unit) => order(u.lessons[0].tasks[1]);
  one((u) => (at(u).words = ['się', 'w', 'środę', 'środa', 'na']), 't01u2l1.02', /cannot be built/);
  one((u) => at(u).answers.push('W środę się spotykamy'), 't01u2l1.02', /cannot be built/);
  one((u) => (at(u).words = ['Spotkajmy', 'się', 'w', 'środę', 'środa']), 't01u2l1.02', /spare/);
  const plain = spoil((u) => {
    for (const t of [...u.lessons.flatMap((l) => l.tasks), ...u.reserve])
      if (t.kind === 'order') t.words = ['Spotkajmy się', 'w środę', 'jutro', 'kot'];
  });
  assert(plain.some((p) => /another form/.test(p)));
});

test('the learner may be a man or a woman', () => {
  const own = (u: Unit) => typed(u.lessons[5].tasks[5]);
  one((u) => (own(u).answers = ['Nie mogłem przyjść']), 't01u2l6.06', /gender/);
  one((u) => (own(u).answers = ['Chętnie poszłabym z wami']), 't01u2l6.06', /gender/);
  assert.deepEqual(
    spoil((u) => (own(u).answers = ['Nie mogłem przyjść', 'Nie mogłam przyjść'])),
    []
  );
  one(
    (u) => (u.lessons[0].tasks[0].hint = bi('Ты уже слышал это слово.', 'You know this word.')),
    't01u2l1.01',
    /gender/
  );
  assert.deepEqual(
    spoil((u) => (u.lessons[0].tasks[0].hint = bi('Теодор опоздал.', 'Teodor is late.'))),
    []
  );
});

test('a definition hides the translation of the expression it asks about', () => {
  one((u) => (u.lessons[0].tasks[0].noGloss = undefined), 't01u2l1.01', /noGloss/);
  one((u) => (u.lessons[0].tasks[0].noGloss = ['daję radę']), 't01u2l1.01', /noGloss/);
});

test('glossary entries are normalised and used in the lesson', () => {
  one((u) => (u.lessons[0].glossary = { Środa: bi('среда', 'Wednesday') }), 't01u2l1', /Środa/);
  one((u) => (u.lessons[0].glossary = { poniedziałek: bi('пн', 'Mon') }), 't01u2l1', /poniedz/);
  assert.deepEqual(
    spoil((u) => (u.lessons[0].glossary = { środa: bi('среда', 'Wednesday') })),
    []
  );
});

test('a choice is made from the Polish text alone', () => {
  const prompt = bi('Ты работаешь до шести. Что ответишь?', 'You work until six. What do you say?');
  one((u) => (u.lessons[2].tasks[2].prompt = prompt), 't01u2l3.03', /Polish question/);
  assert.deepEqual(
    spoil((u) => (u.lessons[2].tasks[2].prompt = 'Która odpowiedź ma sens?')),
    []
  );
});

const [START, NEXT, GAP, FACT, LAST, PAIRS] = [0, 1, 2, 3, 5, 6];
/** The sample story with one thing spoiled. */
const story = (change: (tasks: Choice[]) => void, id: string, what: RegExp) =>
  one((u) => change(u.lessons[1].tasks as Choice[]), id, what);

test('a story has a real length and every question brings its own lines', () => {
  story((t) => (t[LAST].lines = talk(12)), 't01u2l2', /lines/);
  story((t) => (t[LAST].lines = undefined), 't01u2l2.06', /no lines/);
  one((u) => (u.lessons[1].once = false), 't01u2l2', /once/);
  one((u) => (u.lessons[3].tasks[2].lines = undefined), 't01u2l4.03', /lines/);
});

test('a narrator opens the story and says where it is, who is there and who comes', () => {
  story((t) => t[START].lines!.unshift(...talk(1)), 't01u2l2', /narrator/);
  story((t) => (t[START].lines![1] = ['bociana', 'Pasuje mi środa.']), 't01u2l2.01', /bociana/);
  story((t) => (t[FACT].lines![0][1] = 'Jest cicho.'), 't01u2l2.04', /rudek/);
  const crowd: Stage = { ...visit, on: [...visit.on, 'bociana', 'szarlotka'] };
  story(
    (t) => (t[FACT].lines![0] = ['narrator', 'Wchodzą pan Rudek, Bociana i Szarlotka.', crowd]),
    't01u2l2',
    /four/
  );
  const alone: Stage = {
    ...visit,
    on: ['karolina', 'teodor'],
    far: { at: 'rudek', on: ['rudek'] },
  };
  assert.deepEqual(
    spoil((u) => (u.lessons[1].tasks[FACT].lines![0] = ['narrator', 'Dzwoni pan Rudek.', alone])),
    []
  );
});

test('the questions of a story differ, and pairs of its words are the last ones', () => {
  story((t) => (t[NEXT].fill = undefined), 't01u2l2', /next line/);
  story((t) => (t[GAP].fill = undefined), 't01u2l2', /missing word/);
  story((t) => (t[FACT].options = ['Tak', 'Nie', 'Nie wiem']), 't01u2l2', /true or false/);
  story((t) => t.splice(PAIRS, 1), 't01u2l2', /pairs/);
  story((t) => (t[GAP].fill = ['teodor', 'Pasuje mi środa.']), 't01u2l2.03', /one gap/);
  story((t) => (t[FACT].options = ['Fałsz', 'Prawda']), 't01u2l2.04', /Prawda/);
  // The exam asks for a third answer: the text does not say.
  assert.deepEqual(
    spoil((u) => {
      const t = choice(u.lessons[1].tasks[FACT]);
      t.options = ['Prawda', 'Fałsz', 'Nie wiadomo'];
      t.correct = [2];
    }),
    []
  );
});

test('optional tasks are checked too, but have no fixed mix', () => {
  const extra = () => lesson('t01u2x', 'words', 'oo');
  assert.deepEqual(
    spoil((u) => (u.extra = extra())),
    []
  );
  one((u) => ((u.extra = extra()).tasks[1].why = 'w środę'), 't01u2x.02', /both languages/);
  one((u) => ((u.extra = extra()).tasks[1].id = 't01u2l1.01'), 't01u2l1.01', /id/);
});

/** The sample unit with three more exercises for every place of its first lesson. */
function rich(): Unit {
  const u = unit();
  const l = u.lessons[0];
  l.variants = l.tasks.map((t, i) =>
    ([1, 2, 3] as const).map((level, n) => {
      const more = make(t.id + 'abc'[n], t.part, i + n);
      const own = l.id + i + n;
      return {
        ...more,
        level,
        ...(more.kind === 'order' && {
          words: [own, ...order(more).words],
          answers: [own + ' ' + order(more).answers[0]],
        }),
        ...(more.lines && { lines: [['karolina', own + ' pasuje mi środa.']] }),
        ...(typeof more.context === 'string' && { context: own + ' ___ środę.' }),
      } as Task;
    })
  );
  return u;
}

test('a glossary entry may stand in a variant only', () => {
  const u = rich();
  u.lessons[0].glossary = { t01u2l121: bi('слово', 'a word') };
  assert.deepEqual(problems(u), []);
});

test('every place of a lesson has an easier, a similar and a harder exercise', () => {
  assert.deepEqual(problems(rich()), []);
  const bad = (change: (rows: Task[][]) => void) => {
    const u = rich();
    change(u.lessons[0].variants!);
    return problems(u);
  };
  const only = (change: (rows: Task[][]) => void, id: string, about: RegExp) => {
    const found = bad(change);
    assert.equal(found.length, 1, JSON.stringify(found));
    assert(found[0].startsWith(id + ':'), found[0]);
    assert.match(found[0], about);
  };
  only((rows) => rows.pop(), 't01u2l1', /every place/);
  only((rows) => rows[0].pop(), 't01u2l1.01', /level/);
  only((rows) => (rows[0][1].level = 3), 't01u2l1.01', /level/);
  only((rows) => (rows[1][0].part = 'form'), 't01u2l1.02', /trains/);
  only((rows) => (rows[0][0].id = 't01u2l1.02a'), 't01u2l1.02a', /id/);
  only((rows) => (rows[0][0].why = 'w środę'), 't01u2l1.01a', /both languages/);
  only((rows) => (rows[0][0].lines = rows[2][0].lines), 't01u2l1.03a', /already/);
  const u = rich();
  const [place] = u.lessons[0].tasks;
  for (const t of [place, ...u.lessons[0].variants![0]]) t.about = ['pasuje mi'];
  assert.deepEqual(problems(u), []);
  u.lessons[0].variants![0][2].about = ['mieć okienko'];
  assert.match(problems(u).join(), /^t01u2l1\.01: .*same expression/);
});

test('every Polish word that can be tapped has a translation, and none is left over', () => {
  const words = {
    ...{ pasuje: ['подходит', 'works'], mi: ['мне', 'for me'], środa: ['среда', 'Wed'] },
  } satisfies Words;
  const rest = {
    ...{ umówmy: ['давай', 'let’s'], się: ['-ся', 'oneself'], środę: ['среду', 'Wed'] },
    ...{ co: ['что', 'what'], mówi: ['говорит', 'says'], karolina: ['Каролина', 'Karolina'] },
    ...{ teodor: ['Теодор', 'Teodor'], 'pan rudek': ['Рудек', 'Rudek'], i: ['и', 'and'] },
    ...{ jest: ['есть', 'is'], cicho: ['тихо', 'quiet'], koniec: ['конец', 'the end'] },
    ...{ 'mają próbę': ['репетируют', 'rehearse'], wchodzi: ['входит', 'comes in'] },
  };
  const topic = (dictionary: object) => ({
    id: 't01',
    title: bi('Время', 'Time'),
    units: [unit()],
    words: dictionary as Record<string, [string, string]>,
  });
  assert.deepEqual(wordProblems(topic({ ...words, ...rest })), []);
  // The definition hides pasuje mi, but only until it is answered.
  assert.deepEqual(wordProblems(topic({ środa: words.środa, ...rest })), [
    't01: no translation for "mi", "pasuje"',
  ]);
  assert.deepEqual(wordProblems(topic({ ...words, ...rest, kot: ['кот', 'cat'] })), [
    't01: "kot" is never used',
  ]);
  assert.deepEqual(wordProblems(topic({ ...words, ...rest, mi: ['мне', ''] })), [
    't01: "mi" needs both languages',
  ]);
  assert.deepEqual(wordProblems(topic({ ...words, ...rest, Środa: ['среда', 'Wed'] })), [
    't01: "Środa" is not normalised',
  ]);
  // A lesson finds the words of all topics, so a word means the same in each of them.
  const { pasuje, ...fewer } = words;
  const others = { pasuje, kot: ['кот', 'cat'] } satisfies Words;
  assert.deepEqual(wordProblems(topic({ ...fewer, ...rest }), others), []);
  assert.deepEqual(wordProblems(topic({ ...words, ...rest }), { ...others, mi: ['мне', 'me'] }), [
    't01: "mi" is мне / for me here and мне / me in another topic',
  ]);
});

test('every word of the course is translated', () => {
  assert.deepEqual(wordProblems(topic01), []);
  assert.deepEqual(wordProblems(topic02, topic01.words), []);
  assert.deepEqual(wordProblems(more, { ...topic01.words, ...topic02.words }), []);
});

test('every unit of the course is complete', () => {
  for (const { units } of [topic01, topic02])
    for (const u of units) assert.deepEqual(problems(u), []);
});

test('every word of the course has a page in the dictionary, and no sentence stands there twice', () => {
  const seen = new Map<string, string>();
  for (const { id, units, pages = {}, forms = {} } of [topic01, topic02]) {
    const words = units.flatMap((u) => u.vocabulary ?? []);
    assert.deepEqual(problemsOf(words, pages, forms), [], id);
    for (const [name, page] of Object.entries(pages))
      for (const { pl } of [...page.uses, ...page.examples]) {
        assert.equal(seen.get(pl), undefined, name + ': ' + pl);
        seen.set(pl, name);
      }
  }
});
