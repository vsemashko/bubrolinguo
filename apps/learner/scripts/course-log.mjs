// Lesson times and reported exercises, kept in a file on this computer only.
import { appendFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readJson, sameOrigin } from './local-request.mjs';

const place = fileURLToPath(new URL('../course-log.jsonl', import.meta.url));
/** An exercise about a word has the word in its name: „t01u3w.dobrze rozumiem, że.card”. */
const id = (v) => typeof v === 'string' && /^[\p{L}\p{N}][\p{L}\p{N} ,.-]{0,59}$/u.test(v);
const count = (v) => Number.isInteger(v) && v >= 0;
const text = (v) => typeof v === 'string' && v.length <= 2000;
const shapes = {
  task: {
    task: id,
    answer: text,
    verdict: (v) => ['correct', 'retry', 'compare'].includes(v),
    lang: (v) => ['ru', 'en'].includes(v),
  },
  /** What was said aloud, as the browser and as Whisper have taken it down. */
  speech: { task: id, expected: text, browser: text, own: text },
  lesson: {
    lesson: id,
    ms: count,
    tasks: count,
    wrong: (v) => Array.isArray(v) && v.length <= 60 && v.every(id),
  },
};
function valid(data) {
  const known = typeof data?.kind === 'string' && Object.hasOwn(shapes, data.kind);
  const shape = known ? shapes[data.kind] : null;
  const keys = shape && Object.keys(shape);
  return (
    !!shape &&
    Object.keys(data).length === keys.length + 1 &&
    keys.every((key) => Object.hasOwn(data, key) && shape[key](data[key]))
  );
}

export function createLog(file = place, now = Date.now) {
  return async (req, res) => {
    const respond = (status) => {
      res.writeHead(status, { 'Cache-Control': 'no-store' });
      res.end();
    };
    if (req.method !== 'POST') return respond(405);
    if (!sameOrigin(req)) return respond(403);
    const { status, data } = await readJson(req, 4096);
    if (status) return respond(status);
    if (!valid(data)) return respond(400);
    try {
      await appendFile(file, JSON.stringify({ at: new Date(now()).toISOString(), ...data }) + '\n');
      respond(204);
    } catch {
      respond(500);
    }
  };
}

const row = (name, { ms, tasks, wrong }) =>
  name.padEnd(12) +
  (ms / 60000).toFixed(1).padStart(6) +
  (Math.round((100 * wrong) / Math.max(1, tasks)) + '%').padStart(8);

const plain = (said) => (said.toLocaleLowerCase('pl').match(/[\p{L}\p{N}]+/gu) ?? []).join(' ');
/** Which listener understands this learner better, by the sentences that were known beforehand. */
function heard(entries) {
  const known = entries.filter((e) => e.kind === 'speech' && e.expected);
  const right = (who) => known.filter((e) => plain(e[who]) === plain(e.expected)).length;
  return [
    'spoken sentences: ' + known.length,
    '  the browser got right: ' + right('browser'),
    '  Whisper got right:     ' + right('own'),
    ...known
      .filter((e) => plain(e.browser) !== plain(e.own))
      .map((e) => `  ${e.expected}\n    browser: ${e.browser}\n    Whisper: ${e.own}`),
  ];
}

export function summary(entries) {
  const lessons = entries.filter((e) => e.kind === 'lesson');
  const units = {};
  for (const { lesson, ms, tasks, wrong } of lessons) {
    const unit = lesson.replace(/l\d+$/, '');
    const total = (units[unit] ??= { ms: 0, tasks: 0, wrong: 0 });
    total.ms += ms;
    total.tasks += tasks;
    total.wrong += wrong.length;
  }
  return [
    'lesson         min   wrong',
    ...lessons.map((e) => row(e.lesson, { ...e, wrong: e.wrong.length })),
    '',
    'unit           min   wrong',
    ...Object.entries(units).map(([unit, total]) => row(unit, total)),
    '',
    'wrong at the first try: ' + (lessons.flatMap((e) => e.wrong).join(', ') || 'none'),
    '',
    'reported exercises:',
    ...entries
      .filter((e) => e.kind === 'task')
      .map((e) => e.task + ' (' + e.verdict + ') ' + e.answer),
    '',
    ...heard(entries),
  ].join('\n');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const lines = existsSync(place) ? readFileSync(place, 'utf8').trim().split('\n') : [];
  process.stdout.write(summary(lines.filter(Boolean).map((line) => JSON.parse(line))) + '\n');
}
