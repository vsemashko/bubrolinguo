import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const s = JSON.parse(
  execFileSync('node_modules/.bin/supabase', ['status', '-o', 'json'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  })
);
if (s.API_URL !== 'http://127.0.0.1:55431') throw Error('Unexpected backend');
const r = await fetch(s.API_URL + '/rest/v1/rpc/schema_readiness', {
  method: 'POST',
  headers: {
    apikey: s.ANON_KEY,
    Authorization: 'Bearer ' + s.ANON_KEY,
    'Content-Type': 'application/json',
  },
  body: '{}',
  signal: AbortSignal.timeout(5000),
});
const result = await r.json();
if (!r.ok || !result.ready) throw Error('Database or schema not ready');
const fixture = JSON.parse(readFileSync('supabase/fixture.json', 'utf8'));
for (const m of fixture.media) {
  const file = 'apps/learner/dist' + m.uri;
  const bytes = readFileSync(file);
  if (bytes.length !== m.bytes || createHash('sha256').update(bytes).digest('hex') !== m.sha256)
    throw Error('Mandatory media missing or corrupt');
}
if (!existsSync('apps/learner/dist/sw.js') || !existsSync('apps/learner/dist/index.html'))
  throw Error('Offline shell not built');
console.log(
  'PASS database, schema, required media and exported shell readiness; not OAuth/device acceptance.'
);
