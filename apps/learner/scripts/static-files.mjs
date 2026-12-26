import { readFile, stat } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { promisify } from 'node:util';
import { gzip } from 'node:zlib';

const pack = promisify(gzip);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.png': 'image/png',
  '.css': 'text/css',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
};
/** Everything else is packed already. */
const texts = new Set(['.html', '.js', '.json', '.css', '.ttf']);
/** Only content-addressed bundles may come from the previous export. */
const bundle = /^\/_expo\/static\/(?:[\w-]+\/)*[\w.-]+-[a-f0-9]{6,}\.(js|css)$/;

/** The part of a file that a player asks for. Nothing when it wants all of it. */
function part(range, size) {
  const [, from, to] = /^bytes=(\d*)-(\d*)$/.exec(range ?? '') ?? [];
  if (!from && !to) return undefined;
  const first = from ? Number(from) : Math.max(0, size - Number(to));
  return { first, last: from && to ? Math.min(Number(to), size - 1) : size - 1 };
}

/**
 * Gives away the files of the exported app. The code is large, so it travels packed. `live`: folders
 * that grow between two exports, by the beginning of their address.
 */
export function createFiles(root, live = {}, previous) {
  const packed = new Map();
  async function smaller(file, { mtimeMs, size }) {
    const known = packed.get(file);
    if (known?.mtimeMs === mtimeMs && known.size === size) return known.body;
    const prepared = /\/(?:index|library)-[a-f0-9]+\.js$/.test(file)
      ? await readFile(file + '.gz').catch(() => undefined)
      : undefined;
    const body = prepared ?? (await pack(await readFile(file)));
    packed.set(file, { mtimeMs, size, body });
    return body;
  }
  return async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const path = decodeURIComponent(url.pathname);
      const lead = Object.keys(live).find((x) => path.startsWith(x)) ?? '/';
      // The offline installer verifies the files that shipped with this build.
      const base = url.search === '?export' ? resolve(root, '.' + lead) : (live[lead] ?? root);
      let file = resolve(base, './' + path.slice(lead.length));
      if (file !== base && !file.startsWith(base + '/')) {
        res.writeHead(403);
        res.end();
        return;
      }
      if ((await stat(file).catch(() => null))?.isDirectory()) file = resolve(file, 'index.html');
      const kind = extname(file);
      const small = texts.has(kind) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '');
      const read = async (name) => (small ? smaller(name, await stat(name)) : readFile(name));
      const body = await read(file).catch((error) => {
        if (error.code !== 'ENOENT' || !previous || !bundle.test(path)) throw error;
        return read(resolve(previous, '.' + path));
      });
      const { length } = body;
      const asked = small ? undefined : part(req.headers.range, length);
      if (asked && asked.first > asked.last) {
        res.writeHead(416, { 'Content-Range': 'bytes */' + length });
        res.end();
        return;
      }
      const sent = asked ? body.subarray(asked.first, asked.last + 1) : body;
      res.writeHead(asked ? 206 : 200, {
        'Content-Type': types[kind] || 'application/octet-stream',
        // Without it Safari plays no sound.
        'Content-Length': sent.length,
        'Accept-Ranges': 'bytes',
        ...(asked && { 'Content-Range': `bytes ${asked.first}-${asked.last}/${length}` }),
        // A new export gives new names to the files in this folder.
        'Cache-Control': path.startsWith('/_expo/static/')
          ? 'public, max-age=31536000, immutable'
          : 'no-cache',
        ...(texts.has(kind) && { Vary: 'Accept-Encoding' }),
        ...(small && { 'Content-Encoding': 'gzip' }),
      });
      res.end(sent);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  };
}
