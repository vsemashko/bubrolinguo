import { addressed } from './check.ts';
import type { Word } from './vocabulary.ts';

/** Endings come from the grammatical dictionary, see scripts/word-forms.py. Two usual forms: a/b. */
export type Forms = {
  /** Forms that no table shows, so that a tap on any of them finds the page. */
  also?: string[];
} & (
  | {
      kind: 'noun';
      /** Masculine, feminine, neuter, or a word without a singular. */
      gender: 'm' | 'f' | 'n' | 'pl';
      /** Kto? co? – kogo? czego? – komu? czemu? – kogo? co? – z kim? z czym? – o kim? o czym? */
      sg?: string[];
      pl: string[];
    }
  | {
      kind: 'verb';
      aspect: 'perf' | 'imperf';
      /** Ja, ty, on, my, wy, oni: the present, or the future of a finished action. */
      now: string[];
      /** Only „być” has one beside the present: będę. */
      future?: string[];
      /** On, ona, ono, oni, one. */
      past: string[];
      /** Ty, my, wy. */
      order: string[];
    }
  /**
   * Ten, ta, to, ci, te, and the comparative if there is one. `pointing`: it stands before a noun as
   * „ten” does, and not after „ten”.
   */
  | { kind: 'adjective'; forms: string[]; more?: string; pointing?: true }
  /**
   * A pronoun or a number: the six forms of a noun, as they are after a preposition. Several columns
   * when he, she and they differ. `short`: those that stand without a preposition, as „mi”.
   */
  | { kind: 'cases'; cases: string[][]; short?: string[] }
);

export type Phrase = { pl: string; ru: string; en: string };

/** A page of the dictionary. A form of the word stands between asterisks: 'Nie mam *okienka*.' */
export type Entry = {
  /** What it is, said simply: in easy Polish and in the learner's language. */
  plain: Phrase;
  /** Short phrases that show how the word changes and what it takes. */
  uses: Phrase[];
  /** The word in life: three sentences from three different situations. */
  examples: Phrase[];
  /** What it usually stands with. */
  together?: Phrase[];
  /** The trap: a false friend, a neighbour in meaning, a wrong preposition. */
  careful?: { ru: string; en: string };
};

/** Every form of a word, two usual ones apart. */
export function formsIn(f: Forms): string[] {
  const all =
    f.kind === 'noun'
      ? [...(f.sg ?? []), ...f.pl]
      : f.kind === 'verb'
        ? [...f.now, ...(f.future ?? []), ...f.past, ...f.order]
        : f.kind === 'cases'
          ? [...f.cases.flat(), ...(f.short ?? [])]
          : [...f.forms, ...(f.more ? [f.more] : [])];
  return [...all, ...(f.also ?? [])].filter(Boolean).flatMap((form) => form.split('/'));
}

/** The text before the marked form, the form, and the text after it. */
export const marked = (pl: string) => pl.split('*') as [string, string, string];

/**
 * Finds the page for any form the learner taps. A basic form leads to its own word, and a word's own
 * page comes before its partner's.
 */
export function lookup(words: Word[], forms: Record<string, Forms>) {
  const pages = new Map<string, string>();
  const every = (name?: string) =>
    name ? [name, ...(forms[name] ? formsIn(forms[name]) : [])] : [];
  const add = (all: string[], page: string) => {
    for (const form of all) if (!pages.has(form)) pages.set(form, page);
  };
  for (const { pl } of words) add([pl], pl);
  for (const { pl } of words) add(every(pl), pl);
  for (const { pl, pair } of words) add(every(pair), pl);
  // „Się” often stands somewhere else in the sentence.
  for (const [form, page] of [...pages]) add([form.replace(/ się$/, '')], page);
  return (text: string) => pages.get(text.toLocaleLowerCase('pl'));
}

const cyrillic = /[а-яё]/i;
/** What keeps a page from being clear and right. Each line starts with the word to fix. */
export function problemsOf(
  words: Word[],
  entries: Record<string, Entry>,
  forms: Record<string, Forms>
): string[] {
  const names = new Set(words.map((w) => w.pl));
  const extra = Object.keys(entries).filter((name) => !names.has(name));
  return [
    ...extra.map((name) => name + ': is not a word of this unit'),
    ...words.flatMap((w) =>
      entries[w.pl]
        ? pageProblems(w, entries[w.pl], forms).map((p) => w.pl + ': ' + p)
        : [w.pl + ': has no page']
    ),
  ];
}

/** How many forms a page shows. The plural of patience would be there for the number only. */
const enough = (f: Forms) =>
  f.kind === 'adjective'
    ? 3
    : Math.min(
        4,
        f.kind === 'noun' && f.sg
          ? new Set(f.sg).size
          : f.kind === 'cases'
            ? new Set(f.cases[0].filter(Boolean)).size
            : 4
      );

function pageProblems(w: Word, e: Entry, forms: Record<string, Forms>): string[] {
  const found: string[] = [];
  const phrases = [...e.uses, ...e.examples, ...(e.together ?? [])];
  const texts = [e.plain, ...phrases];
  const locals = [...texts, ...(e.careful ? [e.careful] : [])];
  if (!locals.every((p) => p.ru.trim() && p.en.trim()) || !texts.every((p) => p.pl.trim()))
    found.push('something is not in all languages');
  if (texts.some((p) => cyrillic.test(p.pl))) found.push('Russian letters in a Polish text');
  if (locals.some((p) => addressed.test(p.ru)))
    found.push('gender: the Russian text assumes who the learner is');
  if ([e.plain, e.careful].some((p) => p && Math.max(p.ru.length, p.en.length) > 190))
    found.push('keep the explanation short, up to 190 characters');
  const unmarked = phrases.find((p) => marked(p.pl).length !== 3);
  if (unmarked) return [...found, 'mark one form in "' + unmarked.pl + '"'];

  const own = [w.pl, w.pair].flatMap((name) =>
    name && forms[name] ? [name, ...formsIn(forms[name])] : []
  );
  const single = own.length > 0 && !w.pl.includes(' ');
  for (const p of phrases) {
    const form = marked(p.pl)[1].toLocaleLowerCase('pl');
    if (single && !own.includes(form)) found.push('"' + form + '" is not a form of the word');
  }
  if (e.uses.length < 4 || e.uses.length > 6) found.push('needs four to six short phrases');
  const shown = new Set(e.uses.map((p) => marked(p.pl)[1].toLocaleLowerCase('pl')));
  const wanted = single ? enough(forms[w.pl]) : 1;
  if (e.uses.length >= 4 && shown.size < wanted)
    found.push('show at least ' + wanted + ' different forms');
  if (e.examples.length !== 3) found.push('needs three examples');
  for (const { pl } of e.examples) {
    const length = pl.split(/\s+/).length;
    if (pl === w.example) found.push('the example from the story is on the page anyway');
    else if (length < 4 || length > 18) found.push('an example has 4 to 18 words: "' + pl + '"');
  }
  return found;
}
