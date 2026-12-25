import assert from 'node:assert/strict';
import { test } from 'node:test';
import { polishIn, tied } from '../src/ui/type.ts';

const shown = (text: string) => tied(text).replaceAll('\u00a0', '~');

test('a short word goes over to the next line with the word it belongs to', () => {
  assert.equal(shown('między drugą a trzecią'), 'między drugą a~trzecią');
  assert.equal(shown('Окно в четверг и в пятницу'), 'Окно в~четверг и~в~пятницу');
  assert.equal(shown('A w piątek? O ósmej!'), 'A~w~piątek? O~ósmej!');
  assert.equal(shown('zamek „u Rudka”'), 'zamek „u~Rudka”');
  assert.equal(shown('Каролина ждёт их к семи.'), 'Каролина ждёт их~к~семи.');
  assert.equal(shown('Three posters'), 'Three posters');
});

test('a particle stays with the word before it', () => {
  assert.equal(shown('Правильно ли это понято?'), 'Правильно~ли это понято?');
  assert.equal(shown('Что же он сказал бы?'), 'Что~же он~сказал~бы?');
});

test('a dash never opens a line, and a short quotation stays in one piece', () => {
  assert.equal(shown('Kolej – это очередь.'), 'Kolej~– это очередь.');
  assert.equal(shown('Co znaczy „mam okienko”?'), 'Co~znaczy „mam~okienko”?');
  const long = '„Złota rączka naprawia wszystko, nawet sprawne rzeczy”';
  assert.equal(shown(long), long);
});

test('nothing else about the text changes, so the voice still finds its place', () => {
  for (const text of ['', 'a', 'Tak.', 'I co? – A nic.', '„a b” c d'])
    assert.equal(tied(text).replaceAll('\u00a0', ' '), text);
});

test('Polish words stand out in a Russian explanation', () => {
  assert.deepEqual(polishIn('Przesunąć o rok: сдвиг всегда с o.'), [
    ['Przesunąć o rok', true],
    [': сдвиг всегда с ', false],
    ['o', true],
    ['.', false],
  ]);
  assert.deepEqual(polishIn('После potrzebować – innego terminu.'), [
    ['После ', false],
    ['potrzebować – innego terminu', true],
    ['.', false],
  ]);
});

test('in a text without Russian nobody can tell the languages apart', () => {
  assert.deepEqual(polishIn('Nieaktualna: Saturday is off.'), [
    ['Nieaktualna: Saturday is off.', false],
  ]);
});
