// What the learner says, taken down on this computer. The recording never leaves it and is not kept.
// `npm run speech:install --workspace @bubrolinguo/learner` puts the listener into `.speech`.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { sameOrigin } from './local-request.mjs';

const path = (name) => fileURLToPath(new URL(name, import.meta.url));
const python = path('../.speech/venv/bin/python');
const model = path('../.speech/model');
/** A minute of speech is about half a megabyte. */
const LIMIT = 4 * 1024 * 1024;
/** Loading the model takes a few seconds, everything else is a second's work. */
const PATIENCE = 20_000;
/** The model holds two gigabytes of memory. */
const IDLE = 15 * 60_000;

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
  launch = start,
  limit = LIMIT,
} = {}) {
  let child;
  let idle;
  let last = 0;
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
    createInterface({ input: own.stdout }).on('line', (line) => {
      const { id, text } = JSON.parse(line);
      waiting.get(id)?.resolve(text);
    });
    return own;
  }
  async function takeDown(sound) {
    const own = open();
    const id = ++last;
    const answer = Promise.withResolvers();
    waiting.set(id, answer);
    const timer = setTimeout(close, PATIENCE);
    try {
      own.stdin.write(JSON.stringify({ id, audio: sound.toString('base64') }) + '\n');
      return await answer.promise;
    } finally {
      clearTimeout(timer);
      waiting.delete(id);
    }
  }

  const handler = async (req, res) => {
    const respond = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(data && JSON.stringify(data));
    };
    if (req.method !== 'POST') return respond(405);
    if (!sameOrigin(req)) return respond(403);
    if (!installed()) return respond(404);
    if (req.url.endsWith('/ready')) return respond(204);
    if (req.url.endsWith('/warm')) {
      open();
      return respond(204);
    }
    if (!/^audio\//.test(req.headers['content-type'] ?? '')) return respond(415);
    try {
      const { status, sound } = await readSound(req, limit);
      if (status) return respond(status);
      respond(200, { text: await takeDown(sound) });
    } catch {
      respond(503);
    }
  };
  return Object.assign(handler, { close });
}
