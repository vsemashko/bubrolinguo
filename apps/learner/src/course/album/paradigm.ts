import { bi, type Label } from '../../concert/schema.ts';
import { formsIn, type Forms } from '../dictionary.ts';
import type { Word } from '../vocabulary.ts';

/** One form where people use it: "nie ma *okienka*". Several forms are equally usual. */
export type Cell = { before: string; forms: string[]; after?: string };
export type Row = {
  /** The questions a noun answers in this place. What goes before it is the same for one and many. */
  ask?: string;
  cells: (Cell | undefined)[];
};
export type Table = { title: Label; note?: Label; columns?: Label[]; rows: Row[] };

/** "Z" gets a vowel where nobody could say it: "ze ślubem", but "z szachami". */
const withZ = (form: string) =>
  /^(?:(?:[śźż]|sz|rz|[sz](?!z))[bcćdfghjklłmnńprstwz]|wszyst|mną|sobą)/.test(form) ? 'ze' : 'z';
/** When a noun stands in each form. The words before it say it better than the name of a case. */
const cases: { ask: string; before: (form: string, many: boolean) => string }[] = [
  { ask: 'kto? co?', before: (_, many) => (many ? 'to są' : 'to jest') },
  { ask: 'kogo? czego?', before: () => 'nie ma' },
  { ask: 'komu? czemu?', before: () => 'dzięki' },
  { ask: 'kogo? co?', before: () => 'mam' },
  { ask: 'z kim? z czym?', before: (form) => 'kłopot ' + withZ(form) },
  { ask: 'o kim? o czym?', before: () => 'mówię o' },
];

/** The same for a pronoun or a number: nobody says „to są dwa” to show what it is. */
const after = [
  () => '',
  () => 'bez',
  () => 'dzięki',
  () => 'na',
  (form: string) => withZ(form),
  () => 'o',
];
/** What stands under each head of a column. */
function heads(columns: string[][]): Label[] | undefined {
  const same = (l: string) => bi(l, l);
  if (columns.length === 3) return [bi('он', 'he'), bi('она', 'she'), bi('они', 'they')];
  if (columns.length === 2) return [same(columns[0][0] + ' domy'), same(columns[1][0] + ' kawy')];
  return undefined;
}

/** "Zacząłem" and "zaczęłam" are not in the table, but this is what one says most often. */
function aboutMe({ also = [] }: Forms, whole: (form: string) => string): Label | undefined {
  const [he, she] = ['łem', 'łam'].map((end) => also.find((f) => f.split(' ')[0].endsWith(end)));
  if (!he || !she) return undefined;
  const [his, hers] = [whole(he), whole(she)];
  return bi(
    'О себе: ' + his + ' или ' + hers + '.',
    'About yourself: ' + his + ' or ' + hers + '.'
  );
}

/** All forms of a word in tables that need no grammar book. */
export function tables(f: Forms, name = ''): Table[] {
  // In "nie dam rady" only one word changes, and the others stand around it.
  const [, not = '', tail = ''] = /^(nie) \S+ (.+)$/.exec(name) ?? [];
  const cell = (before: string, form: string): Cell => ({
    before: [before, not].filter(Boolean).join(' '),
    forms: form.split('/'),
    ...(tail && { after: tail }),
  });
  if (f.kind === 'noun')
    return [
      {
        title: bi('Все формы', 'All forms'),
        columns: [
          ...(f.sg ? [bi('один', 'one')] : []),
          f.sg ? bi('много', 'many') : bi('всегда «они»', 'always “they”'),
        ],
        rows: cases.map(({ ask, before }, i) => ({
          ask,
          cells: [
            ...(f.sg ? [cell(before(f.sg[i], false), f.sg[i])] : []),
            cell(before(f.pl[i], true), f.pl[i]),
          ],
        })),
      },
    ];
  if (f.kind === 'cases') {
    const columns = heads(f.cases);
    const short = f.short?.join(', ');
    return [
      {
        title: bi('Все формы', 'All forms'),
        ...(columns && { columns }),
        ...(short && {
          note: bi('Коротко, без предлога: ' + short + '.', 'Short, with no preposition: ' + short),
        }),
        rows: after
          .map((before, i) => ({
            cells: f.cases.map((all) => (all[i] ? cell(before(all[i]), all[i]) : undefined)),
          }))
          .filter(({ cells }) => cells.some(Boolean)),
      },
    ];
  }
  if (f.kind === 'adjective' && f.pointing) {
    const beside = (form: string, noun: string): Cell => ({ ...cell('', form), after: noun });
    const [ten, ta, to, ci, te] = f.forms;
    return [
      {
        title: bi('С кем и с чем', 'What it stands with'),
        note: bi(
          'Ci ludzie – если среди них есть хоть один мужчина.',
          'Ci ludzie is for a group with a man in it.'
        ),
        rows: [
          { cells: [beside(ten, 'dom'), beside(ci, 'ludzie')] },
          { cells: [beside(ta, 'kawa'), beside(te, 'domy')] },
          { cells: [beside(to, 'miejsce'), undefined] },
        ],
      },
    ];
  }
  if (f.kind === 'adjective') {
    const [ten, ta, to, ci, te] = f.forms;
    return [
      {
        title: bi('Он, она, оно, они', 'He, she, it and they'),
        note: bi(
          'Ci – если среди них есть хоть один мужчина.',
          'Ci is for a group with a man in it.'
        ),
        rows: [
          { cells: [cell('ten', ten), cell('ci', ci)] },
          { cells: [cell('ta', ta), cell('te', te)] },
          { cells: [cell('to', to), undefined] },
        ],
      },
      ...(f.more
        ? [
            {
              title: bi('Ещё сильнее', 'Even more so'),
              rows: [{ cells: [cell('jeszcze', f.more)] }],
            },
          ]
        : []),
    ];
  }
  // „Powinien” has no past of its own, and he and she say it differently.
  if (!f.past.length) {
    const people = ['ja', 'ty', 'on', 'my', 'wy', 'oni'];
    const her: Record<string, string> = { on: 'ona', oni: 'one' };
    return [
      {
        title: bi('Все формы', 'All forms'),
        columns: [bi('он', 'he'), bi('она', 'she')],
        rows: people.map((who, i) => {
          const [his, hers] = f.now[i].split('/');
          return { cells: [cell(who, his), cell(her[who] ?? who, hers)] };
        }),
      },
    ];
  }
  const [ja, ty, on, my, wy, oni] = f.now;
  const [he, she, it, they, women] = f.past;
  const once = f.aspect === 'perf';
  // „Zabraknie” is said of things only: nobody can say it about himself.
  const some = (who: string, form: string) => (form ? cell(who, form) : undefined);
  const { future } = f;
  const all: Table[] = [
    {
      title: once ? bi('В будущем', 'In the future') : bi('Сейчас или обычно', 'Now or usually'),
      ...(once && {
        note: bi(
          'Это готовый результат: что сделаю, а не что делаю сейчас.',
          'A finished result: what I’ll have done, not what I’m doing now.'
        ),
      }),
      rows: [
        { cells: [some('ja', ja), some('my', my)] },
        { cells: [some('ty', ty), some('wy', wy)] },
        { cells: [some(ja ? 'on, ona' : 'ono', on), some('oni, one', oni)] },
      ],
    },
    ...(future
      ? [
          {
            title: bi('В будущем', 'In the future'),
            rows: [
              { cells: [cell('ja', future[0]), cell('my', future[3])] },
              { cells: [cell('ty', future[1]), cell('wy', future[4])] },
              { cells: [cell('on, ona', future[2]), cell('oni, one', future[5])] },
            ],
          },
        ]
      : []),
    {
      title: bi('Уже было', 'In the past'),
      note: aboutMe(f, (form) => [not, form, tail].filter(Boolean).join(' ')),
      rows: [
        { cells: [some('on', he), some('oni', they)] },
        { cells: [some('ona', she), some('one', women)] },
        { cells: [some('ono', it), undefined] },
      ],
    },
    {
      title: bi('Попросить или предложить', 'To ask or suggest'),
      rows: [
        { cells: [some('ty', f.order[0]), some('wy', f.order[2])] },
        { cells: [undefined, some('my', f.order[1])] },
      ],
    },
  ];
  return all
    .map((table) => ({ ...table, rows: table.rows.filter(({ cells }) => cells.some(Boolean)) }))
    .filter(({ rows }) => rows.length);
}

/** Half a phone has room for about nineteen letters. */
const ROOM = 19;
/** Whether some phrase of a table does not fit beside another one. */
export const isLong = ({ rows }: Table) =>
  rows.some(
    ({ ask, cells }) =>
      !ask &&
      cells.length > 1 &&
      cells.some((c) => c && [c.before, c.forms[0], c.after].join(' ').trim().length > ROOM)
  );

/** Splits every word of a form into the part that stays and the part that changes. */
export function ending(f: Forms) {
  const all = formsIn({ ...f, also: [] }).map((form) => form.split(' '));
  const stems = all[0].map((first, i) => {
    let n = first.length;
    for (const words of all) while (n && words[i]?.slice(0, n) !== first.slice(0, n)) n--;
    return n;
  });
  return (form: string) =>
    form.split(' ').map((w, i): [string, string] => [w.slice(0, stems[i]), w.slice(stems[i])]);
}

const genders = {
  m: { label: bi('он', 'a he-word'), before: 'ten ' },
  f: { label: bi('она', 'a she-word'), before: 'ta ' },
  n: { label: bi('оно', 'an it-word'), before: 'to ' },
  pl: { label: bi('всегда «они»', 'always “they”'), before: 'te ' },
};
const aspects = {
  imperf: bi('что делать?', 'in progress or often'),
  perf: bi('что сделать?', 'done once'),
};

/** What a word is, for people who have never heard of genders and aspects. */
export function kindOf(
  { pl, kind, pair, expansion }: Pick<Word, 'pl' | 'kind' | 'pair' | 'expansion'>,
  forms: Record<string, Forms>
): { label: Label; sample?: string; pair?: { pl: string; label: Label } } {
  if (expansion) return { label: bi('по-польски', 'in Polish'), sample: expansion };
  const f = forms[pl];
  if (kind === 'noun' && f?.kind === 'noun') {
    const { label, before } = genders[f.gender];
    return { label, sample: before + pl };
  }
  if (kind === 'verb' && f?.kind === 'verb') {
    const other = pair ? forms[pair] : undefined;
    return {
      label: aspects[f.aspect],
      ...(pair && other?.kind === 'verb' && { pair: { pl: pair, label: aspects[other.aspect] } }),
    };
  }
  if (f?.kind === 'verb') return { label: bi('меняется как глагол', 'changes like a verb') };
  if (f?.kind === 'cases') {
    const some = [...new Set(formsIn({ ...f, short: [], also: [] }))].slice(0, 3);
    return { label: bi('меняется', 'it changes'), sample: some.join(', ') };
  }
  if (f?.kind === 'adjective')
    return { label: bi('какой?', 'what kind?'), sample: f.forms.slice(0, 3).join(', ') };
  return pl.includes(' ')
    ? { label: bi('готовая фраза', 'a ready-made phrase') }
    : { label: bi('не меняется', 'never changes') };
}
