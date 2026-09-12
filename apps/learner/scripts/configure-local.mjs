import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync, copyFileSync } from 'node:fs';
const status = JSON.parse(
  execFileSync('node_modules/.bin/supabase', ['status', '-o', 'json'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  })
);
if (status.API_URL !== 'http://127.0.0.1:55431')
  throw Error('Unexpected backend: refuse remote/legacy configuration');
const path = 'apps/learner/.env.local';
if (!existsSync(path))
  writeFileSync(
    path,
    `EXPO_PUBLIC_SUPABASE_URL=${status.API_URL}\nEXPO_PUBLIC_SUPABASE_ANON_KEY=${status.ANON_KEY}\nEXPO_PUBLIC_MEDIA_BASE_URL=http://127.0.0.1:8086\n`,
    { mode: 0o600 }
  );
copyFileSync('supabase/fixture-tone.wav', 'apps/learner/public/media/fixture-tone.wav');
console.log('Preserved existing env; configured isolated public client and deterministic media.');
