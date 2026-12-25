import test from 'node:test';
import assert from 'node:assert/strict';
import { tileRows } from '../src/concert/tile-rows.ts';

const short = 'Nie wierz kotu, on już jadł śniadanie.';
const long =
  'Znalazłam okienko na siłownię, ale dopiero w przyszłym roku i tylko jeśli nie będzie padać.';
const bank = (answer: string, spare: string) => [...answer.split(' '), ...spare.split(' ')];

test('two rows wait for a short sentence on a phone, and more for a long one', () => {
  assert.equal(tileRows(bank(short, 'kota jeść'), [short], 358).rows, 2);
  assert.equal(tileRows(bank(long, 'rok siłownią'), [long], 358).rows, 4);
  assert.equal(tileRows(['Cześć'], ['Cześć'], 358).rows, 2);
});

test('the longest accepted answer counts', () => {
  assert.equal(tileRows(bank(long, ''), [short, long], 358).rows, 4);
});

test('many tiles are set smaller on a phone, but not on a laptop', () => {
  assert.equal(tileRows(bank(short, 'kota jeść'), [short], 358).small, false);
  assert.equal(tileRows(bank(long, 'rok siłownią'), [long], 358).small, true);
  assert.deepEqual(tileRows(bank(long, 'rok siłownią'), [long], 744), { small: false, rows: 2 });
});

test('a low screen has room for two rows of usual tiles', () => {
  const three = 'Nikt nas dziś nie wciśnie, chodźmy do domu.';
  const words = bank(three, 'dom nikogo nam');
  assert.equal(tileRows(words, [three], 358).small, false);
  assert.equal(tileRows(words, [three], 358, true).small, true);
  assert.equal(tileRows(words, [three], 358, true).rows, 2);
  assert.equal(
    tileRows(['Pasuje', 'mi', 'czwartek'], ['Pasuje mi czwartek'], 358, true).small,
    false
  );
  assert.equal(
    tileRows(bank(long, 'rok siłownią'), [long], 358, true).rows,
    3,
    'more rows come when they are needed'
  );
});
