import { split } from './grade.ts';
import { bi, type Task } from './schema.ts';

/** Use a complete sentence. Keep the lead-in to short replies such as "Z nożyczkami!". */
function missingWord(text: string, word: string) {
  const masked = text.replace(/[\p{L}\p{M}]+/gu, (token) => (token === word ? '___' : token));
  const parts = masked.replace(/([.!?…]+”?\.?)\s+/gu, '$1\n').split('\n');
  const index = parts.findIndex((part) => part.includes('___'));
  if (index < 0) return;
  const before = parts[index - 1];
  const sentence = parts[index];
  const context = before && split(sentence).length < 3 ? before + ' ' + sentence : sentence;
  return context.includes('„') === context.includes('”') ? context : context.replace(/[„”]/gu, '');
}

function instruction(index: number, count: number) {
  if (count === 1) return bi('Запиши, что слышишь.', 'Write what you hear.');
  if (index === count - 1) return bi('Запиши последнюю реплику.', 'Write down the last line.');
  if (!index) return bi('Запиши первую реплику.', 'Write down the first line.');
  return bi('Запиши реплику № ' + (index + 1) + '.', 'Write down line ' + (index + 1) + '.');
}

/** The stored choice remains available as a reading question when sound is unavailable. */
export function transcription(t: Task): Task {
  if (!t.byEar || !t.transcribe || t.kind !== 'choice') return t;
  const { line: index, word, meaning } = t.transcribe;
  const line = t.lines?.[index]?.[1] ?? (index === 0 ? t.listen : undefined);
  if (!line) return t;
  const context = word && missingWord(line, word);
  if (word && !context) return t;
  const answer = word ?? line;
  const prompt = word
    ? bi('Впиши пропущенное слово.', 'Type the missing word.')
    : instruction(index, t.lines?.length ?? 1);
  const initials = split(answer)
    .map((w) => w[0] + '·'.repeat(w.length - 1))
    .join(' ');
  const hint = word
    ? bi('Первая буква и длина слова · ' + initials, 'First letter and word length · ' + initials)
    : bi('Первые буквы слов · ' + initials, 'First letters · ' + initials);
  const { options: _, correct: _key, ...rest } = t;
  return { ...rest, kind: 'type', answers: [answer], prompt, context, hint, why: meaning };
}
