// What the learner says, taken down on this computer. The recording never leaves it and is not kept.
// `npm run speech:install --workspace @bubrolinguo/learner` puts the listener into `.speech`.
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { sameOrigin } from './local-request.mjs';
import { contrastOf, contrastWait } from '../src/sounds/contrast.ts';

const path = (name) => fileURLToPath(new URL(name, import.meta.url));
const python = path('../.speech/venv/bin/python');
const model = path('../.speech/model');
/** A minute of speech is about half a megabyte. */
const LIMIT = 4 * 1024 * 1024;
/** Loading the model takes a few seconds, everything else is a second's work. */
const PATIENCE = 20_000;
/** The model holds two gigabytes of memory. */
const IDLE = 15 * 60_000;
const ASSESS = '/speech/pronunciation';
const CONTRAST = '/speech/contrast';
export const speechRoute = (url) =>
  ['/speech', '/speech/ready', '/speech/warm', ASSESS, CONTRAST].includes(url);

/** Only this optional route needs the trainer pack. No file names come from a request. */
let groups;
function groupSize(name) {
  if (typeof name !== 'string') return;
  groups ??= JSON.parse(readFileSync(path('../public/sound-audio/index.json'), 'utf8'));
  if (Object.hasOwn(groups, name)) return groups[name].length;
}

/** The synthesizer receives one short Polish phrase, with no markup or control characters. */
function referenceOf(header) {
  if (typeof header !== 'string' || header.length > 320 * 6) return;
  let words;
  try {
    words = decodeURIComponent(header).normalize('NFC');
  } catch {
    return;
  }
  if (words.length > 320 || /[^A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż ]/u.test(words)) return;
  const phrase = words.trim().replace(/ +/g, ' ');
  if (phrase && phrase.split(' ').length <= 50) return phrase;
}

/** Word positions refer only to this request's reference, starting at zero. */
function validAssessment(value, reference) {
  return (
    value &&
    typeof value === 'object' &&
    Object.keys(value).every((key) => ['band', 'word', 'reason'].includes(key)) &&
    ['close', 'fair', 'practice', 'unclear'].includes(value.band) &&
    (value.word === undefined ||
      (Number.isInteger(value.word) &&
        value.word >= 0 &&
        value.word < reference.split(' ').length)) &&
    (value.reason === undefined ||
      ['quiet', 'noise', 'short', 'long', 'different', 'uncertain'].includes(value.reason))
  );
}

const start = () =>
  spawn(python, [path('speech.py'), model], { stdio: ['pipe', 'pipe', 'ignore'] });

async function readSound(req, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > limit) {
      req.resume();
      return { status: 413 };
    }
    chunks.push(chunk);
  }
  return size ? { sound: Buffer.concat(chunks) } : { status: 400 };
}

export function createEar({
  installed = () => existsSync(python) && existsSync(model),
  canPronounce = () => existsSync('/usr/bin/say'),
  launch = start,
  limit = LIMIT,
} = {}) {
  let child;
  let idle;
  let last = 0;
  let comparing = false;
  const waiting = new Map();

  function close() {
    clearTimeout(idle);
    const old = child;
    child = undefined;
    for (const { reject } of waiting.values()) reject(new Error('closed'));
    waiting.clear();
    old?.kill();
  }
  function open() {
    clearTimeout(idle);
    idle = setTimeout(close, IDLE);
    idle.unref?.();
    if (child) return child;
    const own = launch();
    child = own;
    const gone = () => {
      if (child === own) close();
    };
    for (const source of [own, own.stdin, own.stdout]) source.on('error', gone);
    own.once('close', gone);
    createInterface({ input: own.stdout })
      .on('error', gone)
      .on('line', (line) => {
        if (own !== child) return;
        try {
          const reply = JSON.parse(line);
          if (!Number.isSafeInteger(reply?.id)) return gone();
          waiting.get(reply.id)?.resolve(reply);
        } catch {
          gone();
        }
      });
    return own;
  }
  async function listen(sound, reference, contrast) {
    const own = open();
    const id = ++last;
    // A slow optional comparison must not throw away another learner turn in progress.
    const timer = setTimeout(
      () => {
        if (child !== own) return;
        if ((reference || contrast) && waiting.size > 1)
          waiting.get(id)?.reject(new Error('timeout'));
        else close();
      },
      contrast ? contrastWait : PATIENCE
    );
    try {
      return await new Promise((resolve, reject) => {
        waiting.set(id, { resolve, reject });
        own.stdin.write(
          JSON.stringify({ id, audio: sound.toString('base64'), reference, contrast }) + '\n'
        );
      });
    } finally {
      clearTimeout(timer);
      waiting.delete(id);
    }
  }

  const handler = async (req, res) => {
    const respond = (status, data) => {
      if (res.destroyed) return;
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(data && JSON.stringify(data));
    };
    if (req.method !== 'POST') return respond(405);
    if (!sameOrigin(req)) return respond(403);
    if (!speechRoute(req.url) || !installed()) return respond(404);
    if (req.url === '/speech/ready') return respond(204);
    try {
      if (req.url === '/speech/warm') {
        open();
        return respond(204);
      }
      if (!/^audio\//.test(req.headers['content-type'] ?? '')) return respond(415);
      let reference;
      let group;
      let size;
      if (req.url === ASSESS) {
        reference = referenceOf(req.headers['x-polish-reference']);
        if (!reference) return respond(400);
        if (!canPronounce()) return respond(503);
      } else if (req.url === CONTRAST) {
        group = req.headers['x-polish-group'];
        size = groupSize(group);
        if (!size) return respond(400);
        if (!canPronounce()) return respond(503);
      }
      const { status, sound } = await readSound(req, limit);
      if (status) return respond(status);
      if (res.destroyed) return;
      if (reference || group) {
        // The Python worker is sequential. Avoid a backlog of optional comparisons on retries.
        if (comparing) return respond(429);
        comparing = true;
        try {
          const reply = await listen(sound, reference, group);
          if (group) {
            const contrast = contrastOf(reply.contrast, size);
            return contrast ? respond(200, { contrast }) : respond(503);
          }
          const { pronunciation } = reply;
          return validAssessment(pronunciation, reference)
            ? respond(200, { pronunciation })
            : respond(503);
        } finally {
          comparing = false;
        }
      }
      const { text } = await listen(sound);
      return typeof text === 'string' ? respond(200, { text }) : respond(503);
    } catch {
      respond(503);
    }
  };
  return Object.assign(handler, { close });
}
