import { kin, twins } from './twins.ts';

/** Local, instant grading. AI is only asked about answers this file cannot accept. */
export type Note = 'marks' | 'typo' | 'form';
export type Graded = { ok: boolean; note?: Note; answer: string };

/** Some sentences have a thousand right answers, and a phone meets each of them at every attempt. */
function once<T>(work: (text: string) => T) {
  const known = new Map<string, T>();
  return (text: string) => {
    let result = known.get(text);
    if (result === undefined) {
      if (known.size > 20_000) known.clear();
      known.set(text, (result = work(text)));
    }
    return result;
  };
}

const plain = once((word) => word.replace(/ł/g, 'l').normalize('NFD').replace(/\p{M}/gu, ''));

/** Either word can be the prompt. Only the learner's spelling may omit Polish marks. */
function wordPairs() {
  const pairs = new Set<string>();
  for (const [word, others] of Object.entries(twins))
    for (const other of others.split(' ')) {
      pairs.add(word + ' ' + plain(other));
      pairs.add(other + ' ' + plain(word));
    }
  return pairs;
}
let pairs: Set<string> | undefined;

/** The words of a sentence without case and punctuation. */
export const split = once((text): readonly string[] =>
  text
    .normalize('NFC')
    .toLocaleLowerCase('pl')
    .split(/[^\p{L}\p{N}.:]+/u)
    .map((word) => word.replace(/^[.:]+|[.:]+$/g, ''))
    .filter(Boolean)
);

/** One inserted, missing, replaced or swapped letter. */
function oneSlip(a: string, b: string) {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length === b.length)
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
    );
  const [long, short] = a.length > b.length ? [a, b] : [b, a];
  return long.length - short.length === 1 && long.slice(i + 1) === short.slice(i);
}

function compareWord(
  typed: string,
  expected: string,
  sentence: readonly string[]
): Note | 'same' | null {
  if (typed === expected) return 'same';
  const [a, b] = [plain(typed), plain(expected)];
  const numeric = /\p{N}/u.test(typed + expected);
  // Marks may be left out. A different marked letter (sobotą for sobotę) is a different form.
  const omitted =
    a === b && [...typed].every((c, i) => c === [...expected][i] || c === plain([...expected][i]));
  if (omitted) return 'marks';
  if (numeric || expected.length < 4 || sentence.includes(typed)) return null;
  if (a !== b && !oneSlip(a, b)) return null;
  pairs ??= wordPairs();
  if (pairs.has(expected + ' ' + a)) return null;
  if (kin[expected]?.split(' ').some((word) => plain(word) === a)) return 'form';
  // Polish marks its forms at the end of a word, so a changed tail is a form and not a slip.
  if (a === b + b.at(-1)) return 'typo';
  let shared = 0;
  while (shared < a.length && a[shared] === b[shared]) shared++;
  return shared >= b.length - 1 || (shared >= b.length - 2 && a.at(-1) !== b.at(-1)) || a === b
    ? 'form'
    : 'typo';
}

/** One word for byłem and byłam, mieliśmy and miałyśmy. The grader does not know who is speaking. */
const anyone = (word: string) =>
  plain(word)
    .replace('szedl', 'szl')
    .replace(/[ae]?l[ae]?(by)?([ms])$/, '*$1$2')
    .replace(/[ae]?l[iy](by)?(smy|scie)$/, '*$1$2');
const byGender = (a: string, b: string) => plain(a) !== plain(b) && anyone(a) === anyone(b);

/** Letter case and punctuation make no difference to the ear. */
export const sameWords = (a: string, b: string) => split(a).join(' ') === split(b).join(' ');

/**
 * `strict` is for exercises about a word form: a slip in the stem passes, a changed ending does not.
 */
export function gradeAnswer(input: string, accepted: string[], strict = false): Graded {
  const typed = split(input);
  const rank = { same: 0, marks: 1, typo: 2, form: 3 };
  let best: { cost: number; note?: Note; answer: string } | undefined;
  for (const answer of accepted) {
    const expected = split(answer);
    if (!typed.length || typed.length !== expected.length) continue;
    const notes = typed.map((word, i) => {
      if (!byGender(word, expected[i])) return compareWord(word, expected[i], expected);
      return strict ? 'form' : 'same';
    });
    const slips = notes.filter((n) => n === 'typo' || n === 'form').length;
    if (notes.includes(null) || slips > Math.max(1, Math.floor(expected.length / 3))) continue;
    if (strict && notes.includes('form')) continue;
    const note = notes.reduce<Note | 'same'>((a, b) => (rank[b!] > rank[a] ? b! : a), 'same');
    const cost = rank[note] * 10 + slips;
    if (!best || cost < best.cost)
      best = { cost, note: note === 'same' ? undefined : note, answer };
  }
  if (!best) return { ok: false, answer: accepted[0] ?? '' };
  return { ok: true, ...(best.note && { note: best.note }), answer: best.answer };
}

const letters = (text: string) => plain(text.toLocaleLowerCase('pl'));
/** Whether two words differ in their Polish marks at most, as „zadania” and „żądania” do. */
export const sameLetters = (a: string, b: string) => letters(a) === letters(b);
/** Whether the typed word can still become this tile. */
export const begins = (word: string, typed: string) => letters(word).startsWith(letters(typed));

/**
 * The unused tile typed on the keyboard, or -1 while the word is not complete.
 * "po" waits for a space when "potem" is also on the board.
 */
export function matchWord(typed: string, words: string[], used: number[], done = false) {
  const exact = typed.toLocaleLowerCase('pl');
  const word = plain(exact);
  const free = words.map((w, i) => (used.includes(i) ? '' : split(w).join(' ')));
  if (!word || (!done && free.some((w) => plain(w) !== word && plain(w).startsWith(word))))
    return -1;
  const alike = [...new Set(free.filter((w) => plain(w) === word))];
  // „druga” and „drugą” can both be on the board, and there may be no ą on the keyboard.
  if (!done && alike.length > 1 && exact === word) return -1;
  return free.indexOf(alike.includes(exact) ? exact : alike[0]);
}

/** Tiles for an answer that is normally typed. The same exercise always gets the same bank. */
export function bank(id: string, answer: string, others: string[], most = 3) {
  const words = answer
    .split(/\s+/)
    .map((word) => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
    .filter(Boolean);
  const known = new Set(words.map((w) => w.toLocaleLowerCase('pl')));
  let seed = [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const next = (limit: number) => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed % limit;
  };
  const pool = [...new Set(others)].filter((w) => !known.has(w.toLocaleLowerCase('pl')));
  const extra: string[] = [];
  while (pool.length && extra.length < most) extra.push(pool.splice(next(pool.length), 1)[0]);
  const all = [...words, ...extra];
  for (let i = all.length - 1; i > 0; i--) {
    const j = next(i + 1);
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}
