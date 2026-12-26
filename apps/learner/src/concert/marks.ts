import { wordKey } from './words.ts';

type Marks = {
  /** Which parts of the answer are right. */
  right: boolean[];
  /** The nearest key, word by word. */
  key: { text: string; missed: boolean }[];
};

/** Once the learner opens the model, keep that exact sentence in place as they speak. */
export function spokenWords(heard: string, answers: string[], revealed: boolean) {
  const { key } = marks([heard], revealed ? [answers[0]] : answers);
  return revealed ? key : key.map((word) => (word.missed ? { text: '___', missed: true } : word));
}

/** The longest row of words that both have in the same order, as places in either of them. */
function common(a: string[], b: string[]): [number, number][] {
  const best = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      best[i][j] =
        a[i] === b[j] ? best[i + 1][j + 1] + 1 : Math.max(best[i + 1][j], best[i][j + 1]);
  const found: [number, number][] = [];
  for (let i = 0, j = 0; i < a.length && j < b.length; )
    if (a[i] === b[j]) found.push([i++, j++]);
    else if (best[i + 1][j] >= best[i][j + 1]) i++;
    else j++;
  return found;
}

/** Compares an answer with the key that is nearest to it, so that only the mistake is marked. */
export function marks(given: string[], answers: string[]): Marks {
  const parts = given.flatMap((part, owner) =>
    part.split(' ').map((word) => ({ word: wordKey(word), owner }))
  );
  const compared = answers.map((answer) => {
    const words = answer.split(' ');
    return {
      words,
      same: common(
        parts.map(({ word }) => word),
        words.map(wordKey)
      ),
    };
  });
  const nearest = compared.reduce((a, b) => (b.same.length > a.same.length ? b : a));
  const kept = new Set(nearest.same.map(([i]) => i));
  const met = new Set(nearest.same.map(([, j]) => j));
  return {
    right: given.map((_, owner) => parts.every((p, i) => p.owner !== owner || kept.has(i))),
    key: nearest.words.map((text, j) => ({ text, missed: !met.has(j) })),
  };
}
