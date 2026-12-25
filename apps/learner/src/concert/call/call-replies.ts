import type { Reply, Task } from '../schema.ts';

/*
 * The ear of a caller while there is no tutor. A reply begins with the words it listens for:
 *   'jutro|dziś'       one of these words, with or without Polish letters
 *   'park*'            any word that begins so
 *   'nie lubię'        both words, one after the other
 *   'drabin*+lod*'     both, anywhere
 *   '@day', '@hour'    exactly one of them that the question has not named. {} repeats it
 *   '@yes'             the learner agrees
 *   ''                 anything
 */

const bare = (text: string) =>
  text.toLocaleLowerCase('pl').replace(/ł/g, 'l').normalize('NFD').replace(/\p{M}/gu, '');
const wordsOf = (text: string) => bare(text).match(/[\p{L}\p{N}]+/gu) ?? [];
const flat = (text: string) => ' ' + wordsOf(text).join(' ') + ' ';

type Names = Record<string, RegExp>;
const days: Names = {
  Poniedziałek: /^poniedzial/,
  Wtorek: /^wtor/,
  Środa: /^srod[aey]$/,
  // Czwarta and piąta are hours.
  Czwartek: /^czwart(ek|k)/,
  Piątek: /^piat(ek|k)/,
  Sobota: /^sobot/,
  Niedziela: /^niedziel/,
};
const clock =
  'Pierwsza Druga Trzecia Czwarta Piąta Szósta Siódma Ósma Dziewiąta Dziesiąta Jedenasta ' +
  'Dwunasta Trzynasta Czternasta Piętnasta Szesnasta Siedemnasta Osiemnasta Dziewiętnasta Dwudziesta';
const hours: Names = Object.fromEntries(
  clock.split(' ').map((name) => [name, RegExp('^' + bare(name).slice(0, -1) + '(a|i?ej)$')])
);
const names: Record<string, Names> = { '@day': days, '@hour': hours };

/** Speech recognition writes „o 16:00”. A figure without „o” or „do” counts something else. */
const spelled = (text: string) =>
  text.replace(
    /(^|\P{L})(o|do|od|po|przed|około)\s+(\d{1,2})(?::00)?(?![:.]?\d)/giu,
    (all, start: string, before: string, hour: string) => {
      const name = clock.split(' ')[Number(hour) - 1];
      return name ? start + before + ' ' + name : all;
    }
  );
/** Half past seven is wpół do ósmej, so eight would be wrong. */
const between = /\b(wpol|kwadrans|minut)/;

/** The one name that is new in the answer. */
function named(table: Names, answer: string, question: string) {
  const text = table === hours ? spelled(answer) : answer;
  if (table === hours && between.test(bare(answer))) return undefined;
  const found = (from: string) =>
    Object.keys(table).filter((name) => wordsOf(from).some((word) => table[name].test(word)));
  const known = found(question);
  const [name, ...more] = found(text).filter((n) => !known.includes(n));
  return more.length ? undefined : name;
}

const yes =
  /\b(tak|dobrze|dobra|ok|okej|jasne|pewnie|chetnie|zgoda|pasuje|podobaja|super|oczywiscie|spoko|moge|moze byc|dam rade|pomoge|przyjde|wchodze)\b/;
const agrees = (answer: string) => {
  const text = flat(answer).replace(/ (nie ma (problemu|sprawy)|czemu nie|dlaczego nie) /, ' tak ');
  return yes.test(text) && !/\b(nie|niestety)\b/.test(text);
};

const contains = (answer: string, wanted: string) =>
  wanted.split('|').some((one) =>
    one.split('+').every((part) => {
      const beginning = part.endsWith('*');
      return flat(answer).includes(' ' + bare(part).replace('*', '') + (beginning ? '' : ' '));
    })
  );

/** What the caller says to the answer without a tutor, if the author has thought of something. */
export function replyTo(task: Task, answer: string): string | undefined {
  const question = (task.lines ?? []).map(([, line]) => line).join(' ');
  for (const [heard, say] of task.replies ?? []) {
    const name = heard in names && named(names[heard], answer, question);
    if (name) return say.replace('{}', name);
    if (heard in names) continue;
    if (!heard || (heard === '@yes' ? agrees(answer) : contains(answer, heard))) return say;
  }
}

/** Everything replyTo can say, so that every word of it gets a translation. */
export const everyReply = ({ replies = [] }: Task): string[] =>
  replies.flatMap(([heard, say]: Reply) =>
    heard in names ? Object.keys(names[heard]).map((name) => say.replace('{}', name)) : say
  );
