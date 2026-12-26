import test from 'node:test';
import assert from 'node:assert/strict';
import { ending, isLong, kindOf, tables, type Cell } from '../src/course/album/paradigm.ts';
import { formsIn, type Forms } from '../src/course/dictionary.ts';
import { more } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { local, type Label } from '../src/concert/schema.ts';

const forms = topic01.forms!;
const say = (cell?: Cell) => cell && [cell.before, cell.forms.join('/')].filter(Boolean).join(' ');
const cells = (f: Forms) =>
  tables(f).map((t) => t.rows.map((r) => r.cells.map((cell) => say(cell))));
const latin =
  /nomin|genit|dativ|accus|instr|locat|imperf|perfect|именит|родительн|датель|винит|творит|предложн|соверш/i;

test('a noun stands in short phrases that show when each form is used', () => {
  const [[first, second, third, , fifth, sixth]] = cells(forms.okienko);
  assert.deepEqual(first, ['to jest okienko', 'to są okienka']);
  assert.deepEqual(second, ['nie ma okienka', 'nie ma okienek']);
  assert.deepEqual(third, ['dzięki okienku', 'dzięki okienkom']);
  assert.deepEqual(fifth, ['kłopot z okienkiem', 'kłopot z okienkami']);
  assert.deepEqual(sixth, ['mówię o okienku', 'mówię o okienkach']);
  assert.equal(tables(forms.okienko)[0].rows[1].ask, 'kogo? czego?');
});

test('before two consonants "z" gets its vowel', () => {
  assert.deepEqual(cells(forms.ślub)[0][4], ['kłopot ze ślubem', 'kłopot ze ślubami']);
  assert.deepEqual(cells(forms.szachy)[0][4], ['kłopot z szachami']);
  assert.deepEqual(cells(forms.zasada)[0][4], ['kłopot z zasadą', 'kłopot z zasadami']);
});

test('a word without a singular has one column', () => {
  const [table] = tables(forms.szachy);
  assert.equal(table.columns?.length, 1);
  assert(table.rows.every((r) => r.cells.length === 1));
  assert.equal(say(table.rows[0].cells[0]), 'to są szachy');
});

test('a verb has the present, the past and a request, with the people who do it', () => {
  const [now, past, order] = cells(forms.strzyc);
  assert.deepEqual(now, [
    ['ja strzygę', 'my strzyżemy'],
    ['ty strzyżesz', 'wy strzyżecie'],
    ['on, ona strzyże', 'oni, one strzygą'],
  ]);
  assert.deepEqual(past[0], ['on strzygł', 'oni strzygli']);
  assert.deepEqual(past[1], ['ona strzygła', 'one strzygły']);
  assert.deepEqual(past[2], ['ono strzygło', undefined]);
  assert.deepEqual(order, [
    ['ty strzyż', 'wy strzyżcie'],
    [undefined, 'my strzyżmy'],
  ]);
  const title = (f: Forms) => local(tables(f)[0].title, 'ru');
  assert.notEqual(title(forms.strzyc), title(forms.ostrzyc), 'a finished action has no present');
});

test('an adjective goes with he, she, it and both kinds of them', () => {
  const [[he, she, it]] = cells(forms.zajęty);
  assert.deepEqual(he, ['ten zajęty', 'ci zajęci']);
  assert.deepEqual(she, ['ta zajęta', 'te zajęte']);
  assert.deepEqual(it, ['to zajęte', undefined]);
  const more = Object.values(forms).find((f) => f.kind === 'adjective' && f.more)!;
  assert.equal(tables(more).length, 2);
  assert.deepEqual(
    tables(more)[1].rows.map((r) => r.cells.length),
    [1],
    'the only phrase has the whole line'
  );
});

test('„powinien” has one tense, and he and she say it differently', () => {
  const should = topic02.forms!.powinien;
  assert.deepEqual(cells(should), [
    [
      ['ja powinienem', 'ja powinnam'],
      ['ty powinieneś', 'ty powinnaś'],
      ['on powinien', 'ona powinna'],
      ['my powinniśmy', 'my powinnyśmy'],
      ['wy powinniście', 'wy powinnyście'],
      ['oni powinni', 'one powinny'],
    ],
  ]);
  assert.deepEqual(
    tables(should)[0].columns?.map((label) => local(label, 'ru')),
    ['он', 'она']
  );
  assert(formsIn(should).includes('powinno'));
  const { label, sample } = kindOf({ pl: 'powinien', kind: 'other' }, topic02.forms!);
  assert.doesNotMatch(local(label, 'ru'), /не меняется/);
  assert.equal(sample, undefined);
});

test('a word made from a verb, and shoes of which one is missing, have all their forms', () => {
  const { umeblowany, kapcie, słuchawki } = topic02.forms!;
  assert.deepEqual(cells(umeblowany)[0][0], ['ten umeblowany', 'ci umeblowani']);
  assert(formsIn(umeblowany).includes('umeblowanego'));
  assert(!formsIn(umeblowany).some((form) => form.startsWith('nie')));
  assert.equal(tables(kapcie)[0].columns?.length, 1);
  assert(formsIn(kapcie).includes('kapcia'));
  assert(formsIn(słuchawki).includes('słuchawkę'));
});

test('a table with long phrases is told apart, because half a phone is narrow', () => {
  const long = (name: string) => isLong(tables(forms[name], name)[0]);
  assert.equal(long('dać radę'), false);
  assert.equal(long('okienko'), false);
  assert.equal(long('przydać się'), true);
  assert.equal(long('nie dam rady'), true);
  assert.equal(long('nieporozumienie'), false, 'what goes before a noun has a line of its own');
});

test('the past tells what to say about oneself, in the words of the dictionary', () => {
  const note = (name: string) => tables(forms[name], name)[1].note;
  assert.equal(local(note('zacząć')!, 'ru'), 'О себе: zacząłem или zaczęłam.');
  assert.equal(
    local(note('obrazić się')!, 'en'),
    'About yourself: obraziłem się or obraziłam się.'
  );
  assert.equal(local(note('nie dam rady')!, 'ru'), 'О себе: nie dałem rady или nie dałam rady.');
  const [[first]] = tables(forms['nie dam rady'], 'nie dam rady').map((t) => t.rows[0].cells);
  assert.deepEqual(first, { before: 'ja nie', forms: ['dam'], after: 'rady' });
});

test('two usual forms stand apart, and no form is lost', () => {
  for (const [name, f] of Object.entries(forms)) {
    const shown = tables(f).flatMap((t) =>
      t.rows.flatMap((r) => r.cells.flatMap((c) => c?.forms ?? []))
    );
    assert.deepEqual(
      [...new Set(shown)].sort(),
      [...new Set(formsIn({ ...f, also: [] }))].sort(),
      name
    );
    assert(shown.every((form) => !form.includes('/')));
  }
});

test('nothing in a table needs a grammar book', () => {
  const text = (l: Label) => local(l, 'ru') + ' ' + local(l, 'en');
  for (const [name, f] of Object.entries(forms))
    for (const t of tables(f)) assert.doesNotMatch(text(t.title) + text(t.note ?? ''), latin, name);
  for (const w of topic01.units.flatMap((u) => u.vocabulary!))
    assert.doesNotMatch(text(kindOf(w, forms).label), latin, w.pl);
});

test('the changing end of a form is told apart from the rest', () => {
  const of = (name: string, form: string) => ending(forms[name])(form);
  assert.deepEqual(of('okienko', 'okienkiem'), [['okien', 'kiem']]);
  assert.deepEqual(of('pączek', 'pączkowi'), [['pącz', 'kowi']]);
  assert.deepEqual(of('dać radę', 'dadzą radę'), [
    ['da', 'dzą'],
    ['radę', ''],
  ]);
  assert.deepEqual(of('obrazić się', 'obraziła się'), [
    ['obra', 'ziła'],
    ['się', ''],
  ]);
  for (const [name, f] of Object.entries(forms))
    for (const form of formsIn(f))
      assert.equal(
        ending(f)(form)
          .map((part) => part.join(''))
          .join(' '),
        form,
        name
      );
});

test('a word tells what it is in a friendly way', () => {
  const words = topic01.units.flatMap((u) => u.vocabulary!);
  const kind = (pl: string) => kindOf(words.find((w) => w.pl === pl)!, forms);
  assert.deepEqual(
    ['próba', 'termin', 'okienko', 'szachy'].map((pl) => kind(pl).sample),
    ['ta próba', 'ten termin', 'to okienko', 'te szachy']
  );
  assert.equal(local(kind('próba').label, 'ru'), 'она');
  assert.equal(local(kind('zaczynać').label, 'ru'), 'что делать?');
  assert.deepEqual(kind('zaczynać').pair, {
    pl: 'zacząć',
    label: kindOf({ pl: 'zacząć', kind: 'verb' }, forms).label,
  });
  assert.equal(local(kind('zacząć'.length ? 'odpocząć' : '').label, 'ru'), 'что сделать?');
  assert.equal(kind('dopiero').sample, undefined);
  assert.equal(kind('zajęty').sample, 'zajęty, zajęta, zajęte');
});

test('a verb that lives in one person only shows nothing but that', () => {
  const zabraknąć: Forms = {
    kind: 'verb',
    aspect: 'perf',
    now: ['', '', 'zabraknie', '', '', ''],
    past: ['', '', 'zabrakło', '', ''],
    order: ['', '', ''],
    also: ['zabrakłoby'],
  };
  assert.deepEqual(cells(zabraknąć), [
    [['ono zabraknie', undefined]],
    [['ono zabrakło', undefined]],
  ]);
  assert(!formsIn(zabraknąć).includes(''));
  assert.deepEqual(ending(zabraknąć)('zabrakło'), [['zabrak', 'ło']]);
});

test('the course has no empty place in any table', () => {
  for (const [name, f] of Object.entries({ ...topic01.forms, ...topic02.forms, ...more.forms }))
    for (const table of tables(f, name))
      for (const { cells } of table.rows) {
        assert(cells.some(Boolean), name);
        for (const cell of cells) assert(!cell || cell.forms.every(Boolean), name);
      }
});

const byCase = (cases: string[][], rest = {}): Forms => ({ kind: 'cases', cases, ...rest });
const ja = byCase([['ja', 'mnie', 'mnie', 'mnie', 'mną', 'mnie']], { short: ['mi'] });
const dwa = byCase([
  ['dwa', 'dwóch', 'dwóm', 'dwa', 'dwoma', 'dwóch'],
  ['dwie', 'dwóch', 'dwóm', 'dwie', 'dwiema', 'dwóch'],
]);

test('a pronoun stands after the words that call for each form', () => {
  assert.deepEqual(cells(ja), [
    [['ja'], ['bez mnie'], ['dzięki mnie'], ['na mnie'], ['ze mną'], ['o mnie']],
  ]);
  const [table] = tables(ja);
  assert.equal(table.columns, undefined);
  assert.match(local(table.note!, 'ru'), /mi/);
  assert(formsIn(ja).includes('mi'));
  const siebie = byCase([['', 'siebie', 'sobie', 'siebie', 'sobą', 'sobie']]);
  assert.deepEqual(cells(siebie)[0][0], ['bez siebie'], '„siebie” has no basic form');
  assert.deepEqual(cells(siebie)[0][3], ['ze sobą']);
});

test('a number shows both of its genders, and a pronoun all of its people', () => {
  const [table] = tables(dwa);
  assert.deepEqual(
    table.columns?.map((l) => local(l, 'ru')),
    ['dwa domy', 'dwie kawy']
  );
  assert.deepEqual(cells(dwa)[0][4], ['z dwoma', 'z dwiema']);
  const on = byCase([
    ['on', 'niego', 'niemu', 'niego', 'nim', 'nim'],
    ['ona', 'niej', 'niej', 'nią', 'nią', 'niej'],
    ['oni/one', 'nich', 'nim', 'nich/nie', 'nimi', 'nich'],
  ]);
  assert.equal(tables(on)[0].columns?.length, 3);
  assert.deepEqual(cells(on)[0][1], ['bez niego', 'bez niej', 'bez nich']);
});

test('a word that points at things stands before them', () => {
  const ten: Forms = {
    kind: 'adjective',
    forms: ['ten', 'ta', 'to', 'ci', 'te'],
    pointing: true,
  };
  const texts = tables(ten).flatMap((t) =>
    t.rows.flatMap((r) => r.cells.map((cell) => cell && [cell.before, cell.forms[0], cell.after]))
  );
  assert.deepEqual(texts, [
    ['', 'ten', 'dom'],
    ['', 'ci', 'ludzie'],
    ['', 'ta', 'kawa'],
    ['', 'te', 'domy'],
    ['', 'to', 'miejsce'],
    undefined,
  ]);
});

test('„być” is the only verb with a future of its own', () => {
  const być: Forms = {
    kind: 'verb',
    aspect: 'imperf',
    now: ['jestem', 'jesteś', 'jest', 'jesteśmy', 'jesteście', 'są'],
    future: ['będę', 'będziesz', 'będzie', 'będziemy', 'będziecie', 'będą'],
    past: ['był', 'była', 'było', 'byli', 'były'],
    order: ['bądź', 'bądźmy', 'bądźcie'],
  };
  assert.deepEqual(cells(być)[1], [
    ['ja będę', 'my będziemy'],
    ['ty będziesz', 'wy będziecie'],
    ['on, ona będzie', 'oni, one będą'],
  ]);
  assert.equal(local(tables(być)[1].title, 'ru'), 'В будущем');
  assert(formsIn(być).includes('będą'));
});

test('a little word that changes says so, and shows how', () => {
  const kind = kindOf({ pl: 'dwa', kind: 'other' }, { dwa });
  assert.equal(local(kind.label, 'ru'), 'меняется');
  assert.equal(kind.sample, 'dwa, dwóch, dwóm');
});
