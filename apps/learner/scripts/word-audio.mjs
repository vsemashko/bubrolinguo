import { createHash } from 'node:crypto';
import { lstatSync, readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lessons, placement, practice, initial, tiles } from '../src/concert/engine.ts';
import { tileWord, wordKey } from '../src/concert/words.ts';

const dir = fileURLToPath(new URL('../public/word-audio/', import.meta.url));

export function collectWords(
  sets = [...lessons, placement, ...practice(initial('ru'), 'preview')]
) {
  const words = new Set();
  function add(text) {
    if (text) words.add(wordKey(text));
  }
  function collect(task) {
    tiles(task).forEach(add);
    for (const option of task.options ?? []) add(tileWord(option));
    for (const option of task.pairs?.flat() ?? []) add(tileWord(option, true));
    if (task.branch) collect({ ...task, ...task.branch.override, branch: undefined });
  }
  for (const lesson of sets) {
    if (lesson.id !== 'jump') Object.keys(lesson.glossary ?? {}).forEach(add);
    lesson.tasks.forEach(collect);
  }
  return [...words].sort((a, b) => a.localeCompare(b, 'pl'));
}

export function validateWords(words = collectWords(), folder = dir) {
  const clips = JSON.parse(readFileSync(join(folder, 'index.json'), 'utf8'));
  if (!clips || typeof clips !== 'object' || Array.isArray(clips))
    throw Error('Invalid word index');
  for (const key of words) {
    const url = clips[key];
    if (!Object.hasOwn(clips, key)) throw Error('Missing word: ' + key);
    const match = typeof url === 'string' && /^\/word-audio\/([0-9a-f]{20})\.m4a$/.exec(url);
    if (!match) throw Error('Invalid word path: ' + key);
    const path = join(folder, basename(url));
    if (!lstatSync(path, { throwIfNoEntry: false })?.isFile()) throw Error('Missing file: ' + key);
    const bytes = readFileSync(path);
    if (
      bytes.toString('ascii', 4, 8) !== 'ftyp' ||
      !bytes.includes('mp4a') ||
      !bytes.includes('mdat') ||
      !bytes.includes('moov')
    )
      throw Error('Invalid M4A: ' + key);
    if (createHash('sha256').update(bytes).digest('hex').slice(0, 20) !== match[1])
      throw Error('Word checksum mismatch: ' + key);
  }
  return words.length;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--missing')) {
    const clips = JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'));
    for (const key of collectWords())
      if (!Object.hasOwn(clips, key)) process.stdout.write(key + '\n');
  } else if (process.argv.includes('--list'))
    process.stdout.write(collectWords().join('\n') + '\n');
  else process.stdout.write('Verified Polish words: ' + validateWords() + '\n');
}
