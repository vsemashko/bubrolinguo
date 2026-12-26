/** What a card is called on the page, so that the one in the middle can be found. */
export const cardId = (name: string) => 'card-' + name;

/** The Russian noun follows the number: 1 слово, 2 слова, 5 слов. */
export function agree(n: number, one: string, few: string, many: string) {
  const [last, two] = [n % 10, n % 100];
  if (two > 10 && two < 20) return many;
  return last === 1 ? one : last > 1 && last < 5 ? few : many;
}
/** With a space that never ends a line. */
export const counted = (n: number, one: string, few: string, many: string) =>
  n + '\u00a0' + agree(n, one, few, many);
