import test from 'node:test';
import assert from 'node:assert/strict';
import { group, lesson, tiles, translate } from '../src/course/author.ts';
import { modeOf, tiles as board } from '../src/concert/engine.ts';

const help = [
  ['Когда?', 'When?'],
  ['В среду.', 'On Wednesday.'],
] as const;

test('exercises are numbered by their place, so an edit never needs a manual id', () => {
  const one = tiles(['В среду.', 'On Wednesday.'], 'W środę', 'środa na', ...help);
  const l = lesson(
    't01u1l1',
    'mixed',
    'karolina',
    ['Среда', 'Wednesday'],
    ['Когда?', 'When?'],
    [one, one]
  );
  assert.deepEqual(
    l.tasks.map((t) => t.id),
    ['t01u1l1.01', 't01u1l1.02']
  );
  assert.equal(group('t01u1r', [one])[0].id, 't01u1r.01');
});

test('tiles hold the answer and every spare word, in an order that stays the same', () => {
  const make = () =>
    tiles(['Мне подходит среда.', 'x'], ['Pasuje mi środa.'], 'mnie środę ja', ...help);
  const t = make();
  assert(t.kind === 'order');
  assert.deepEqual([...t.words].sort(), ['pasuje', 'ja', 'mi', 'mnie', 'środa', 'środę'].sort());
  assert.notDeepEqual(t.words.slice(0, 3), ['pasuje', 'mi', 'środa']);
  assert.deepEqual(make(), t);
});

test('no capital letter gives away the first tile, but a name keeps its own', () => {
  const words = (answer: string) => {
    const t = tiles(['Когда?', 'When?'], answer, 'na środa', ...help);
    assert(t.kind === 'order');
    return t.words;
  };
  assert(words('Leje. Zadzwoń do Teodora!').includes('leje'));
  assert(words('Leje. Zadzwoń do Teodora!').includes('zadzwoń'));
  assert(words('Leje. Zadzwoń do Teodora!').includes('Teodora'));
  assert(words('Rudkowi pasuje środa.').includes('Rudkowi'));
});

test('an answer in own words opens the keyboard and still offers tiles', () => {
  const [t] = group('t01u1r', [
    translate(['Я ещё работаю.', 'I’m still working.'], ['Ja jeszcze pracuję'], ...help),
  ]);
  const input = { picks: [], text: '', helped: false };
  assert.equal(modeOf(t, input), 'keys');
  assert(board(t).length > 3);
  assert.equal(modeOf(t, { ...input, mode: 'bank' }), 'bank');
});
