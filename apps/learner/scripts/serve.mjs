import http from 'node:http';
import { createReviewer, createTutor } from './concert-tutor.mjs';
import { createLog } from './course-log.mjs';
import { createEar } from './speech.mjs';
import { createFiles } from './static-files.mjs';

const port = Number(process.env.PORT || 8086);
const host = process.env.HOST || '127.0.0.1';
const reviewer = createReviewer();
const tutor = createTutor(reviewer);
const log = createLog();
const ear = createEar();
const folder = (path) => new URL(path, import.meta.url).pathname;
const files = createFiles(folder('../dist'), {
  '/course-audio/': folder('../public/course-audio'),
});
http
  .createServer((req, res) => {
    if (/^\/concert\/tutor(\/warm)?$/.test(req.url)) return tutor(req, res);
    if (req.url === '/course/log') return log(req, res);
    if (/^\/speech(\/(ready|warm))?$/.test(req.url)) return ear(req, res);
    return files(req, res);
  })
  // The same address as in the documents: a browser keeps separate progress for „localhost”.
  .listen(port, host, () => console.log(`Learner: http://${host}:${port}`));
// The process of the tutor would live on and leave its folder behind.
for (const signal of ['SIGINT', 'SIGTERM'])
  process.once(signal, () => {
    setTimeout(process.exit, 1500);
    ear.close();
    void Promise.resolve(reviewer.close()).then(() => process.exit());
  });
