/** The width of a letter and of the frame around a word with the gap beside it, in pixels. */
const usual = { letter: 9.4, frame: 37 };
const small = { letter: 8.4, frame: 30 };
/** The end of a row stays empty when the next word is too long for it. */
const FILLED = 0.88;

const lengthOf = (words: string[], { letter, frame }: typeof usual) =>
  words.reduce((sum, word) => sum + word.length * letter + frame, 0);

/**
 * How word tiles are set in this width, and how many rows wait for the answer. A `low` screen has
 * room for two rows of tiles in their usual size, any other for three.
 */
export function tileRows(
  words: string[],
  answers: string[],
  width: number,
  low = false,
  minRows = 2
) {
  const row = width * FILLED;
  const size = lengthOf(words, usual) > row * (low ? 2 : 3) ? small : usual;
  const longest = Math.max(...answers.map((answer) => lengthOf(answer.split(' '), size)));
  const rows = Math.max(minRows, Math.ceil(longest / row));
  // On a short screen reserve at most one extra row. The answer can still wrap as needed.
  return { small: size === small, rows: low ? Math.min(rows, minRows + 1) : rows };
}
