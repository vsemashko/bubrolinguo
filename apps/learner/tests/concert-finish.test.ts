import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, initial, start, type Profile, type Session } from '../src/concert/engine.ts';
import {
  caption,
  chosen,
  comesBack,
  endingOf,
  factsOf,
  firstTries,
  fitting,
  learnedIn,
  many,
  moodOf,
  slipsOf,
  type Fact,
} from '../src/concert/finish/finish-facts.ts';
import { headline, headlines, moods } from '../src/concert/finish/finish-lines.ts';
import { remember } from '../src/concert/memory.ts';
import { actors, bi, type Actor, type Lesson, type Task } from '../src/concert/schema.ts';
import { addressed } from '../src/course/check.ts';

const now = Date.UTC(2027, 0, 5, 12);
const texts = { hint: 'Kiedy?', why: bi('Потому что.', 'Because.') };
const gap = (id: string, about?: string[]): Task => ({
  ...texts,
  id,
  about,
  kind: 'choice',
  prompt: bi('Выбери слово.', 'Choose the word.'),
  context: 'Mam ___ o szóstej.',
  options: ['okienko', 'okno'],
  correct: [0],
});
const own = (id: string, about?: string[]): Task => ({
  ...texts,
  id,
  about,
  kind: 'type',
  prompt: bi('Скажи это по-польски.', 'Say it in Polish.'),
  context: bi('Я занят.', 'I’m busy.'),
  answers: ['Jestem zajęty.'],
});
const story = (id: string): Task => ({
  ...texts,
  id,
  kind: 'choice',
  prompt: 'Kto śpi?',
  lines: [
    ['rudek', 'Cicho, śpię.'],
    ['karolina', 'O dwunastej?'],
  ],
  options: ['Rudek', 'Karolina'],
  correct: [0],
});
const talk = (id: string): Task => ({
  ...texts,
  id,
  kind: 'talk',
  prompt: bi('Ответь.', 'Answer.'),
  lines: [['karolina', 'Kiedy?']],
  sample: 'W piątek.',
  goal: 'Any day.',
});
const lesson = (tasks: Task[], more: Partial<Lesson> = {}): Lesson => ({
  id: 'l1',
  kind: 'mixed',
  actor: 'karolina',
  title: 'Lekcja',
  goal: 'Lekcja',
  tasks,
  ...more,
});

type Move = 'yes' | 'no' | 'hint' | 'later';
/** Plays a lesson to its end. The profile before it and after it are both of interest. */
function play(l: Lesson, moves: Move[], before: Profile = initial('ru'), text = '') {
  let session: Session = { ...start(l, before), ms: 170_000 };
  let after = before;
  for (const move of moves) {
    const verdict = move === 'no' ? 'retry' : move === 'later' ? 'compare' : 'correct';
    const input = { picks: [0], text, helped: move === 'hint' };
    const task = session.lesson.tasks.find((t) => t.id === session.queue[0])!;
    const out = advance(after, { ...session, input }, { verdict });
    after = remember(out.profile, task, verdict, now);
    session = out.session;
  }
  assert.deepEqual(session.queue, [], 'the lesson is over');
  return { session, before, after };
}
const facts = ({ session, before, after }: ReturnType<typeof play>, talked = 0) =>
  factsOf(session, before, after, talked).map(({ kind, value, of }) =>
    [kind, value, of].filter((x) => x !== undefined)
  );

test('only an answer that was right at once and without a hint counts', () => {
  const l = lesson([gap('a'), gap('b'), gap('c'), own('d')]);
  const { session } = play(l, ['yes', 'no', 'hint', 'later', 'yes']);
  assert.deepEqual(firstTries(session), { right: 1, of: 3 }, 'nobody has checked the last one');
  const stopped = { ...session, log: session.log.slice(0, 1), queue: ['b', 'c'], expired: true };
  assert.deepEqual(firstTries(stopped), { right: 1, of: 3 }, 'the clock was faster');
});

test('the host sees whether it went without a mistake, well, or hard', () => {
  const l = lesson([gap('a'), gap('b'), gap('c'), gap('d')]);
  assert.equal(moodOf(play(l, ['yes', 'yes', 'yes', 'yes']).session), 'clean');
  assert.equal(moodOf(play(l, ['yes', 'yes', 'yes', 'no', 'yes']).session), 'good');
  assert.equal(moodOf(play(l, ['yes', 'no', 'no', 'no', 'yes', 'yes', 'yes']).session), 'rough');
  assert.equal(moodOf(play(lesson([own('a')], { kind: 'writing' }), ['later']).session), 'good');
  assert.equal(moodOf(play(lesson([talk('a')], { kind: 'call' }), ['yes']).session), 'talk');
});

test('the numbers are what this lesson has changed', () => {
  const known = { okienko: { step: 1, due: 0 } };
  const before = { ...initial('ru'), mistakes: ['a', 'z'], memory: known };
  const l = lesson([gap('a', ['okienko']), gap('b', ['zajęty']), own('c', ['zajęty', 'dopiero'])]);
  assert.deepEqual(facts(play(l, ['yes', 'yes', 'no', 'yes'], before)), [
    ['first', 2, 3],
    ['minutes', 3],
    ['fresh', 2],
  ]);
  const review = lesson([gap('a', ['okienko']), gap('z')], { kind: 'review' });
  assert.deepEqual(facts(play(review, ['yes', 'yes'], before)).at(-1), ['gone', 2]);
  assert.deepEqual(facts(play(review, ['hint', 'yes'], before)).at(-1), ['gone', 1]);
});

test('without new words or old mistakes there is something else to be proud of', () => {
  const told = lesson([story('a'), story('b')], { kind: 'story', once: true });
  assert.deepEqual(facts(play(told, ['yes', 'no'])).at(-1), ['read', 8]);
  const radio = lesson([story('a')], { kind: 'radio', once: true });
  assert.deepEqual(facts(play(radio, ['yes'])).at(-1), ['heard', 4]);
  const chat = lesson([talk('a'), talk('b')], { kind: 'roleplay' });
  const said = play(chat, ['yes', 'yes'], undefined, 'Może w piątek?');
  assert.deepEqual(facts(said).at(-1), ['wrote', 6]);
  const call = play(lesson([talk('a')], { kind: 'call' }), ['yes'], undefined, 'W piątek!');
  assert.deepEqual(
    facts(call, 125_000),
    [
      ['minutes', 2],
      ['said', 2],
    ],
    'nobody is graded in it'
  );
  const long = lesson(['a', 'b', 'c', 'd', 'e'].map((id) => gap(id)));
  const moves: Move[] = ['no', 'yes', 'yes', 'yes', 'yes', 'yes'];
  assert.deepEqual(facts(play(long, moves)).at(-1), ['run', 5]);
  assert.equal(
    facts(play(long, ['yes', 'yes', 'yes', 'yes', 'yes'])).length,
    2,
    'the ring says it'
  );
  assert.deepEqual(facts(play(lesson([gap('a')]), ['no', 'yes'])), [['minutes', 3]], 'no zero');
});

test('a time that is not known is not shown, and a call has its own clock', () => {
  const { session, before, after } = play(lesson([gap('a')]), ['yes']);
  const kinds = (ms?: number, talked = 0, kind: Lesson['kind'] = 'mixed') =>
    factsOf({ ...session, ms, lesson: { ...session.lesson, kind } }, before, after, talked)
      .filter((f) => ['minutes', 'seconds'].includes(f.kind))
      .map((f) => f.kind + ' ' + f.value);
  assert.deepEqual(kinds(undefined), []);
  assert.deepEqual(kinds(42_300), ['seconds 42']);
  assert.deepEqual(kinds(60_000), ['minutes 1']);
  assert.deepEqual(kinds(5000, 200_000, 'call'), ['minutes 3']);
  assert.deepEqual(kinds(5000, 0, 'call'), [], 'a call that was read later');
});

test('a mistake comes with its question, the right answer and the reason', () => {
  const heard: Task = { ...gap('b'), context: undefined, listen: 'okienko' };
  const l = lesson([gap('a'), heard, own('c'), story('d')], { kind: 'review' });
  const { session } = play(l, ['no', 'no', 'no', 'no', 'no', 'yes', 'yes', 'yes', 'yes']);
  const why = 'Потому что.';
  assert.deepEqual(slipsOf(session, 'ru'), [
    { id: 'a', text: ['Mam ', 'okienko', ' o szóstej.'], polish: true, why },
    { id: 'b', ask: 'okienko', text: ['', 'okienko', ''], polish: true, why },
    { id: 'c', ask: 'Я занят.', text: ['', 'Jestem zajęty.', ''], polish: true, why },
    { id: 'd', ask: 'Kto śpi?', text: ['', 'Rudek', ''], polish: true, why },
  ]);
  const [translated] = slipsOf(
    play(
      lesson([{ ...gap('a'), context: undefined, options: [bi('окно', 'window'), 'x'] } as Task]),
      ['no', 'yes']
    ).session,
    'en'
  );
  assert.deepEqual(translated.text, ['', 'window', '']);
  assert(!translated.polish, 'a translation is not read aloud');
});

test('a mistake about what somebody has said shows these words again', () => {
  const slip = (t: Partial<Task>) =>
    slipsOf(
      play(lesson([{ ...gap('a'), context: undefined, ...t } as Task]), ['no', 'yes']).session,
      'ru'
    )[0];
  const prompt = 'Kto śpi?';
  const said = slip({ prompt, lines: [['rudek', 'Śpię.']] });
  assert.deepEqual([said.heard, said.ask], ['Śpię.', 'Kto śpi?']);
  const talk = slip({
    prompt,
    lines: [
      ['karolina', 'Gdzie jest pan Rudek?'],
      ['teodor', 'Śpi.'],
    ],
  });
  assert.equal(talk.heard, undefined, 'a talk is too long for it');
  const line = slip({ prompt, lines: [], fill: ['rudek', 'Mam ___ o szóstej.'] });
  assert.deepEqual(line.text, ['Mam ', 'okienko', ' o szóstej.']);
});

test('a mistake with a picture shows the picture again', () => {
  const shown = (t: Partial<Task>) =>
    slipsOf(
      play(lesson([{ ...gap('a'), context: undefined, ...t } as Task]), ['no', 'yes']).session,
      'ru'
    )[0];
  const picked = shown({ options: [{ shows: 'okienko' }, { shows: 'próba' }] } as Partial<Task>);
  assert.deepEqual([picked.shows, picked.text?.[1], picked.polish], ['okienko', 'okienko', true]);
  assert.equal(shown({ shows: 'próba' }).shows, 'próba');
  assert.equal(shown({}).shows, undefined);
  assert.equal(shown({ options: [{ image: 'bus' }, 'x'] } as Partial<Task>).text, undefined);
});

test('what went wrong comes back tomorrow, as the memory has planned', () => {
  const l = lesson([gap('a', ['okienko']), own('b', ['zajęty', 'dopiero']), gap('c', ['już'])]);
  const { session, after } = play(l, ['no', 'no', 'yes', 'yes', 'yes']);
  assert.deepEqual(comesBack(session, after, now), {
    names: ['okienko', 'zajęty', 'dopiero'],
    days: 1,
  });
  assert.equal(comesBack(play(l, ['yes', 'yes', 'yes']).session, after, now), undefined);
  assert.equal(comesBack({ ...session, preview: true }, initial('ru'), now), undefined);
});

test('the album takes three words that were new, those with a picture first', () => {
  const words = ['okienko', 'zajęty', 'dopiero', 'już', 'jeszcze'].map((name) => ({
    name,
    pl: name,
    ru: name + ' ru',
    en: name + ' en',
  }));
  const before = { ...initial('ru'), memory: { okienko: { step: 0, due: 1 } } };
  const l = lesson([gap('a', ['okienko', 'zajęty', 'dopiero']), own('b', ['już', 'jeszcze'])]);
  const { session, after } = play(l, ['yes', 'yes'], before);
  const learned = learnedIn(words, session, before, after, 'en');
  const names = (drawn: string[]) => chosen(learned, (pl) => drawn.includes(pl)).map((w) => w.name);
  assert.deepEqual(learned[0], { name: 'zajęty', pl: 'zajęty', note: 'zajęty en' });
  assert.equal(learned.length, 4);
  assert.deepEqual(names(['zajęty', 'dopiero', 'już', 'jeszcze']), ['zajęty', 'dopiero', 'już']);
  assert.deepEqual(names(['jeszcze', 'okienko']), ['jeszcze'], 'an empty frame shows nothing');
  assert.deepEqual(names([]), ['zajęty', 'dopiero', 'już'], 'then the words do without');
  assert.deepEqual(learnedIn(words, session, after, after, 'en'), []);
});

test('a short phone shows long expressions on two wider cards without dropping short words', () => {
  const words = ['lepiej późno niż wcale', 'bez pracy nie ma kołaczy', 'kto pyta, nie błądzi'].map(
    (pl) => ({ name: pl, pl, note: 'translation' })
  );
  assert.deepEqual(
    chosen(words, () => false, true),
    words.slice(0, 2)
  );
  assert.deepEqual(
    chosen(words, () => false, false),
    words
  );
  assert.deepEqual(
    chosen(words, () => true, true),
    words
  );
  const short = words.map((w) => ({ ...w, pl: w.pl.split(' ')[0] }));
  assert.deepEqual(
    chosen(short, () => false, true),
    short
  );
});

test('words of another lesson that was done meanwhile do not count', () => {
  const { session, before, after } = play(lesson([gap('a', ['okienko'])]), ['yes']);
  const more = { ...after, memory: { ...after.memory, zajęty: { step: 0, due: 1 } } };
  assert.deepEqual(facts({ session, before, after: more }).at(-1), ['fresh', 1]);
});

test('a number says in a word or two what it is about', () => {
  const says = (kind: Fact['kind'], values: number[], lang: 'ru' | 'en' = 'ru') =>
    values.map((value) => value + ' ' + caption({ kind, value }, lang));
  assert.deepEqual(says('minutes', [1, 3, 5]), ['1 минута', '3 минуты', '5 минут']);
  assert.deepEqual(says('fresh', [1, 3, 5]), ['1 новое слово', '3 новых слова', '5 новых слов']);
  assert.deepEqual(says('gone', [1, 4, 6]), ['1 ошибка ушла', '4 ошибки ушли', '6 ошибок ушло']);
  assert.deepEqual(says('gone', [1, 4], 'en'), ['1 mistake gone', '4 mistakes gone']);
  assert.deepEqual(says('said', [51], 'en'), ['51 words said']);
  assert.deepEqual(says('said', [51, 206]), ['51 слово сказано', '206 слов сказано']);
});

test('the special ends keep their own words', () => {
  const s = start(lesson([gap('a')]), initial('ru'));
  assert.equal(endingOf(s), 'lesson');
  assert.equal(endingOf({ ...s, preview: true }), 'preview');
  assert.equal(endingOf({ ...s, preview: true, expired: true }), 'expired');
  assert.equal(endingOf({ ...s, lesson: { ...s.lesson, id: 'jump' } }), 'jump');
  const duel = { ...s, lesson: { ...s.lesson, id: 'duel' }, expired: true };
  assert.equal(endingOf(duel), 'handoff');
  assert.equal(endingOf({ ...duel, firstScore: 0 }), 'duel');
});

test('Russian counts with three forms', () => {
  const minutes = (n: number) => many(n, 'минута', 'минуты', 'минут');
  assert.deepEqual([1, 21, 101].map(minutes), ['минута', 'минута', 'минута']);
  assert.deepEqual([2, 4, 33].map(minutes), ['минуты', 'минуты', 'минуты']);
  assert.deepEqual([0, 5, 11, 12, 14, 111].map(minutes), Array(6).fill('минут'));
});

test('everybody ends a lesson in their own words, in two languages, for a he and for a she', () => {
  const owners = new Map<string, Actor>();
  for (const actor of Object.keys(actors) as Actor[])
    for (const mood of moods) {
      const lines = headlines[actor][mood];
      assert(lines.length >= (mood === 'talk' ? 2 : 3), actor + ' ' + mood);
      for (const [pl, ru, en] of lines) {
        assert(!owners.has(pl), `“${pl}” is said twice`);
        owners.set(pl, actor);
        assert(ru.trim() && en.trim(), pl);
        assert(pl.length <= 29, `“${pl}” does not fit into one line`);
        assert(
          !/\p{L}(?:łeś|łaś|łbyś|łabyś)(?!\p{L})|gotow[ya]/iu.test(pl),
          `“${pl}” takes a side`
        );
        assert(!addressed.test(ru), ru);
        assert(!/[а-яё]/i.test(pl + en) && !/!!|\?!/.test(pl + ru + en), pl);
      }
    }
});

test('the same words are never said twice in a row', () => {
  for (const chance of [0, 0.3, 0.7, 0.999]) {
    let last: string | undefined;
    for (let i = 0; i < 6; i++) {
      const [pl] = headline('rudek', 'good', last, () => chance);
      assert.notEqual(pl, last);
      last = pl;
    }
  }
});

test('a narrow ticket does without the time, so that no word sticks out of it', () => {
  const parts = ['5 из 5', '1 минута', '187 слов прочитано'];
  assert.deepEqual(fitting(parts, 358), parts);
  assert.deepEqual(fitting(parts, 296), [parts[0], parts[2]]);
  // A call has only its time and its words.
  assert.deepEqual(fitting(parts.slice(1), 296), parts.slice(1));
  // Before it is measured nothing is left out.
  assert.deepEqual(fitting(parts), parts);
});
