import { sameLetters } from '../concert/grade.ts';
import type { Forms } from './dictionary.ts';

/** So many false tiles lie beside a phrase of so many words. A long one needs the room itself. */
export const falseTiles = (words: number) => (words < 5 ? 4 : 3);

/** What is easily taken for a little word. None of them says the same. */
const swaps: Record<string, string> = {
  w: 'na o',
  we: 'na o',
  na: 'w o',
  z: 'od w',
  ze: 'od w',
  do: 'na za',
  od: 'z po',
  o: 'na za',
  za: 'na po',
  po: 'za na',
  pod: 'nad przed',
  nad: 'pod przed',
  przed: 'pod nad',
  przy: 'na po',
  przez: 'przed od',
  dla: 'do od',
  bez: 'od dla',
  u: 'w przy',
  się: 'sobie siebie',
  sobie: 'się siebie',
  nie: 'ani bez',
  że: 'żeby co',
  żeby: 'że co',
  co: 'kto czego',
  to: 'ten tego',
  jak: 'jaki kiedy',
  mi: 'mnie ja',
};
/** Words that make another right answer, found by reading the tiles of every phrase. */
export const alsoRight: Record<string, string> = {
  'na dole': 'w',
  'na górze': 'w',
  'w środku': 'na',
  'z tyłu': 'od',
  'w lewo': 'na',
  'czy ten autobus jedzie do centrum': 'na',
  'wolne od zaraz': 'wolny wolna',
  'przejąć inicjatywę': 'podjąć',
  'odegrać rolę': 'spełnić',
  'już idę': 'zaraz',
  'no raczej': 'chyba',
  'wyrobić się w czasie': 'o',
  'wyślij pinezkę': 'wyślijcie',
  'wbijaj do nas': 'wbijajcie',
  'nie czekaj na mnie': 'czekajcie',
  'daj lajka': 'dajcie',
  'zostaw serduszko': 'zostawcie',
};
/** For a phrase whose neighbours have nothing to lend. */
const usual = ['do', 'na', 'się', 'z', 'od', 'nie', 'co', 'jak'];

/** The forms that can be mistaken for each other: of one number, and of one time. */
function rowsOf(f: Forms): string[][] {
  if (f.kind === 'noun') return [f.sg ?? [], f.pl];
  if (f.kind === 'verb') return [f.now, f.past, f.order];
  if (f.kind === 'cases') return f.cases;
  // „Stali klient” would only look strange, so the form for a group of men stands apart.
  const [ten, ta, to, ci, te] = f.forms;
  return [
    [ten, ta, to, te],
    [ci, te],
  ];
}
/** „Umówić się” stands in a phrase as two words. */
const single = (form: string) => form.replace(/ się$/, '');

/**
 * Finds the other forms of a word. „Panu” and „panowi” are one form, so neither is a mistake for the
 * other. `among`: the only words anybody will ask about, because all forms together are too many.
 */
export function slipsIn(forms: Record<string, Forms>, among?: Set<string>) {
  const found = new Map<string, string[]>();
  const words = (cell: string) => cell.split('/').map(single);
  const fits = (word: string) => /^\p{L}+$/u.test(word);
  const add = (word: string, others: string[]) => {
    if ((among && !among.has(word)) || found.has(word) || !fits(word)) return;
    const wrong = others.flatMap(words).filter((o) => fits(o) && !sameLetters(o, word));
    found.set(word, [...new Set(wrong)]);
  };
  for (const [name, f] of Object.entries(forms)) {
    // An infinitive stands in no row. It is taken for the present.
    if (f.kind === 'verb') add(single(name), f.now);
    for (const row of rowsOf(f))
      for (const cell of row)
        for (const word of words(cell))
          if (!among || among.has(word))
            add(
              word,
              row.filter((other) => !words(other).includes(word))
            );
  }
  return (word: string) => found.get(word.toLocaleLowerCase('pl')) ?? [];
}

const wordsOf = (phrase: string) => phrase.match(/[\p{L}\p{N}]+/gu) ?? [];
/** A word that means something by itself. */
const full = (word: string) => word.length > 2 && !swaps[word];
const infinitive = (word: string) => /[ćc]$/.test(word);

/**
 * False tiles for a phrase: its own words with another ending, a little word that asks for another
 * case, and words of its neighbours. `answers` are all wordings that are accepted, and none of their
 * words is false. Neighbours close in meaning have to be left out before.
 */
export function decoysFor(
  answers: string[],
  neighbours: string[],
  slips: (word: string) => string[]
): string[] {
  const own = wordsOf(answers[0]);
  const right = [...answers, alsoRight[answers[0]] ?? ''].flatMap(wordsOf);
  const count = falseTiles(own.length);
  const seed = [...answers[0]].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const out: string[] = [];
  const take = (list: string[], most: number) => {
    for (const word of list) {
      if (!most || out.length === count) return;
      if ([...right, ...out].some((w) => sameLetters(w, word))) continue;
      out.push(word);
      most--;
    }
  };
  /** The same list from another place, so that the phrases do not all lend the same form. */
  const turned = (list: string[]) => {
    const from = list.length ? seed % list.length : 0;
    return [...list.slice(from), ...list.slice(0, from)];
  };
  // The longest words first: they have the endings that are worth knowing.
  const long = own.filter(full).sort((a, b) => b.length - a.length);
  for (const word of long.slice(0, 2)) take(turned(slips(word)), 1);
  for (const word of own.filter((w) => swaps[w]).slice(-1)) {
    const list = swaps[word].split(' ');
    // Every fourth phrase ends in „się”, and always the same tile would soon be ignored.
    take(word === 'się' ? turned(list) : list, 1);
  }
  const verb = own.some((w) => full(w) && infinitive(w));
  const strangers = neighbours.flatMap((n) =>
    wordsOf(n)
      .filter((w) => w.length > 3 && full(w))
      .slice(0, 2)
  );
  // A verb among nouns would give itself away.
  take(
    strangers.filter((w) => verb && infinitive(w)),
    1
  );
  take(
    strangers.filter((w) => !verb || !infinitive(w)),
    count
  );
  take([...strangers, ...usual], count);
  return out;
}
