// The progress of the learner, shared by their devices, kept in a folder on this computer only.
import { createHash } from 'node:crypto';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readJson, sameOrigin } from './local-request.mjs';

const place = fileURLToPath(new URL('../course-progress/', import.meta.url));
/** Open lessons carry their exercises, so this is far more than the names of finished lessons. */
const LIMIT = 8 * 1024 * 1024;
/** So many days can be brought back by hand. */
const DAYS = 14;

const isRows = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const isProfile = (v) =>
  isRows(v) &&
  ['ru', 'en'].includes(v.lang) &&
  Array.isArray(v.completed) &&
  Array.isArray(v.mistakes) &&
  isRows(v.drafts) &&
  isRows(v.sessions);
const valid = (data) =>
  isRows(data) &&
  Object.keys(data).every((key) => ['known', 'profile'].includes(key)) &&
  (data.known === null || typeof data.known === 'string') &&
  (data.profile === undefined || isProfile(data.profile));

const nameOf = (text) => createHash('sha256').update(text).digest('hex').slice(0, 32);

/**
 * Gives the copy to a device that does not know it, and takes a new one only from a device that does:
 * the devices put their progress together themselves, see src/concert/merge.ts.
 */
export function createProgress(folder = place, now = Date.now) {
  const file = join(folder, 'now.json');
  function read() {
    if (!existsSync(file)) return { rev: null };
    const text = readFileSync(file, 'utf8');
    return { rev: nameOf(text), profile: JSON.parse(text) };
  }
  /** The first change of a day leaves the progress of the day before beside it. */
  function keep() {
    const day = new Date(now());
    const name = [day.getFullYear(), day.getMonth() + 1, day.getDate()]
      .map((n) => String(n).padStart(2, '0'))
      .join('-');
    const copy = join(folder, name + '.json');
    if (!existsSync(file) || existsSync(copy)) return;
    copyFileSync(file, copy);
    const old = readdirSync(folder).filter((x) => /^\d{4}-\d\d-\d\d\.json$/.test(x));
    for (const x of old.sort().slice(0, -DAYS)) unlinkSync(join(folder, x));
  }
  function write(profile) {
    const text = JSON.stringify(profile);
    mkdirSync(folder, { recursive: true });
    keep();
    writeFileSync(file + '.new', text);
    renameSync(file + '.new', file);
    return nameOf(text);
  }

  return async (req, res) => {
    const respond = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(data && JSON.stringify(data));
    };
    if (req.method !== 'POST') return respond(405);
    if (!sameOrigin(req)) return respond(403);
    const { status, data } = await readJson(req, LIMIT);
    if (status) return respond(status);
    if (!valid(data)) return respond(400);
    try {
      // Without a pause from here on, so nobody comes between reading and writing.
      const kept = read();
      if (data.known !== kept.rev) return respond(200, kept);
      if (!data.profile) return respond(204);
      respond(200, { rev: write(data.profile) });
    } catch {
      respond(500);
    }
  };
}
