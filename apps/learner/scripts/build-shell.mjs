import { readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';

/** The app is built beside the folder that the server gives out, and takes its place when it is whole. */
const place = (name) => new URL('../' + name + '/', import.meta.url).pathname;
const root = place('dist-next');
async function files(dir) {
  return (
    await Promise.all(
      (await readdir(dir, { withFileTypes: true })).map((d) =>
        d.isDirectory() ? files(join(dir, d.name)) : [join(dir, d.name)]
      )
    )
  ).flat();
}
// A retuned voice gets new filenames. Only precache takes in the current pack.
const allFiles = await files(root);
const index = join(root, 'concert-audio/index.json');
const voiceFiles = allFiles.includes(index)
  ? new Set(Object.values(JSON.parse(await readFile(index, 'utf8'))))
  : null;
const paths = allFiles.filter((path) => {
  if (path.endsWith('.map') || path.endsWith('/sw.js')) return false;
  const url = '/' + relative(root, path);
  return !voiceFiles || !url.startsWith('/concert-audio/') || path === index || voiceFiles.has(url);
});
const manifest = await Promise.all(
  paths.map(async (path) => ({
    url: '/' + relative(root, path),
    sha256: createHash('sha256')
      .update(await readFile(path))
      .digest('hex'),
  }))
);
const version = createHash('sha256').update(JSON.stringify(manifest)).digest('hex').slice(0, 16);
const script = `const SHELL='bubrolinguo-app-${version}';const FILES=${JSON.stringify(manifest)};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function valid(response,expected){return !!response && response.ok && hex(await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer()))===expected;}
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(SHELL);for(const file of FILES){const response=await fetch(file.url,{cache:'reload'});if(!await valid(response,file.sha256))throw Error('Incomplete shell download');await cache.put(file.url,response);}await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();const old=keys.filter(k=>k!==SHELL&&/^bubrolinguo-(app|shell)-/.test(k));await Promise.all(old.map(k=>caches.delete(k)));await self.clients.claim();
// Earlier workers opened the saved copy first, so their pages are out of date. Waiting for the reload here would block it.
if(old.some(k=>k.startsWith('bubrolinguo-shell-')))for(const page of await self.clients.matchAll({type:'window'}))page.navigate(page.url).catch(()=>{});})()));
// Online, a page is always the current one. Offline, or when the server is slow, it is the saved copy.
async function open(request){const saved=await (await caches.open(SHELL)).match('/index.html');const fresh=fetch(request).then(r=>{if(!r.ok)throw Error('No page');return r;});if(!saved)return fresh;return Promise.race([fresh,new Promise((_,late)=>setTimeout(late,2500))]).catch(()=>saved);}
self.addEventListener('message',event=>{if(event.data==='CHECK_SHELL')event.waitUntil((async()=>{const cache=await caches.open(SHELL);const checks=await Promise.all(FILES.map(async f=>valid(await cache.match(f.url),f.sha256)));event.ports[0]?.postMessage(checks.every(Boolean));})());});
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin||event.request.cache==='no-store')return;if(url.pathname.startsWith('/media/')){event.respondWith((async()=>await(await caches.open('bubrolinguo-active-media-v1')).match(event.request)||fetch(event.request))());return;}if(event.request.mode==='navigate'){event.respondWith(open(event.request));return;}
// The list of recordings has to fit the page, and that is always the current one.
if(url.pathname.endsWith('/index.json')){event.respondWith((async()=>{const saved=await (await caches.open(SHELL)).match(url.pathname);const fresh=fetch(event.request).then(r=>{if(!r.ok)throw Error('No list');return r;});return saved?fresh.catch(()=>saved):fresh;})());return;}
if(FILES.some(f=>f.url===url.pathname))event.respondWith((async()=>await(await caches.open(SHELL)).match(url.pathname)||fetch(event.request))());});
`;
await writeFile(join(root, 'sw.js'), script);
const sizes = await Promise.all(paths.map(async (path) => (await readFile(path)).length));
await rm(place('dist-old'), { recursive: true, force: true });
await rename(place('dist'), place('dist-old')).catch(() => undefined);
await rename(root, place('dist'));
await rm(place('dist-old'), { recursive: true, force: true });
console.log(
  JSON.stringify({
    shellVersion: version,
    files: manifest.length,
    bytes: sizes.reduce((a, b) => a + b, 0),
  })
);
