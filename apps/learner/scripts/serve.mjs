import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { createTutor } from './concert-tutor.mjs';
import { createLog } from './course-log.mjs';
const root = resolve(new URL('../dist', import.meta.url).pathname);
const port = Number(process.env.PORT || 8086);
const tutor = createTutor();
const log = createLog();
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.png': 'image/png',
  '.css': 'text/css',
};
http
  .createServer(async (req, res) => {
    if (/^\/concert\/tutor(\/warm)?$/.test(req.url)) return tutor(req, res);
    if (req.url === '/course/log') return log(req, res);
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      let file = resolve(root, '.' + path);
      if (file !== root && !file.startsWith(root + '/')) {
        res.writeHead(403);
        res.end();
        return;
      }
      if ((await stat(file).catch(() => null))?.isDirectory()) file = resolve(file, 'index.html');
      const body = await readFile(file);
      res.writeHead(200, {
        'Content-Type': mime[extname(file)] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
      });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  })
  .listen(port, process.env.HOST || '127.0.0.1', () =>
    console.log('Learner preview: http://localhost:' + port)
  );
