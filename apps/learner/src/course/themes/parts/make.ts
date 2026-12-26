import type { Word } from '../../vocabulary.ts';

type More = Pick<Word, 'also' | 'like' | 'pair' | 'expansion' | 'readingInText'>;
const word =
  (kind: Word['kind']) =>
  (pl: string, ru: string, en: string, example: string, more: More = {}): Word => ({
    ...{ pl, ru, en, example, kind },
    ...more,
  });
/** One word in one row: Polish, Russian, English, and a sentence with it. */
export const noun = word('noun');
export const verb = word('verb');
export const other = word('other');
