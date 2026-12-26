/* global self, caches, crypto, fetch, URL, SHELL, FILES */
/**
 * Keeps the whole app for the time without a connection. build-shell.mjs puts two lines before it:
 * SHELL, the name of this version, and FILES, every file of it with its checksum.
 */
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
async function valid(response, expected) {
  if (!response || !response.ok) return false;
  return (
    hex(await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer())) === expected
  );
}

/** What an earlier version has saved, or this one before its download broke off. */
async function savedOnes() {
  const names = (await caches.keys()).filter((k) => k.startsWith('bubrolinguo-app-'));
  return Promise.all(names.map((name) => caches.open(name)));
}
/** Voices and pictures seldom change. A file that is here already is not brought again. */
async function bring({ url, sha256 }, saved) {
  for (const cache of saved) {
    const response = await cache.match(url);
    if (await valid(response, sha256)) return response;
  }
  const response = await fetch(url, { cache: 'reload' });
  if (!(await valid(response, sha256))) throw Error('Incomplete shell download');
  return response;
}

/** So many files come at the same time. One after another they would wait for each other. */
const LINES = 6;
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const saved = await savedOnes();
      const cache = await caches.open(SHELL);
      const left = [...FILES];
      const line = async () => {
        for (let file = left.shift(); file; file = left.shift())
          await cache.put(file.url, await bring(file, saved));
      };
      // When one of them breaks off, the others still save what they can for the next time.
      const lines = await Promise.allSettled(Array.from({ length: LINES }, line));
      const broken = lines.find((l) => l.status === 'rejected');
      if (broken) throw broken.reason;
      await self.skipWaiting();
    })()
  )
);

self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const old = keys.filter((k) => k !== SHELL && /^bubrolinguo-(app|shell)-/.test(k));
      await Promise.all(old.map((k) => caches.delete(k)));
      await self.clients.claim();
      // Earlier workers opened the saved copy first, so their pages are out of date. Waiting for the
      // reload here would block it.
      if (old.some((k) => k.startsWith('bubrolinguo-shell-')))
        for (const page of await self.clients.matchAll({ type: 'window' }))
          page.navigate(page.url).catch(() => {});
    })()
  )
);

/** Online, a page is always the current one. Offline, or when the server is slow, it is the saved copy. */
async function open(request) {
  const saved = await (await caches.open(SHELL)).match('/index.html');
  const fresh = fetch(request).then((r) => {
    if (!r.ok) throw Error('No page');
    return r;
  });
  if (!saved) return fresh;
  return Promise.race([fresh, new Promise((_, late) => setTimeout(late, 2500))]).catch(() => saved);
}

self.addEventListener('message', (event) => {
  if (event.data !== 'CHECK_SHELL') return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL);
      const checks = await Promise.all(
        FILES.map(async (f) => valid(await cache.match(f.url), f.sha256))
      );
      event.ports[0]?.postMessage(checks.every(Boolean));
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    request.cache === 'no-store'
  )
    return;
  if (url.pathname.startsWith('/media/')) {
    event.respondWith(
      (async () =>
        (await (await caches.open('bubrolinguo-active-media-v1')).match(request)) ||
        fetch(request))()
    );
    return;
  }
  if (request.mode === 'navigate') {
    event.respondWith(open(request));
    return;
  }
  // The list of recordings has to fit the page, and that is always the current one.
  if (url.pathname.endsWith('/index.json')) {
    event.respondWith(
      (async () => {
        const saved = await (await caches.open(SHELL)).match(url.pathname);
        const fresh = fetch(request).then((r) => {
          if (!r.ok) throw Error('No list');
          return r;
        });
        return saved ? fresh.catch(() => saved) : fresh;
      })()
    );
    return;
  }
  if (FILES.some((f) => f.url === url.pathname))
    event.respondWith(
      (async () => (await (await caches.open(SHELL)).match(url.pathname)) || fetch(request))()
    );
});
