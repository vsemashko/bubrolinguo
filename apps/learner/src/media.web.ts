import type { Media } from '@bubrolinguo/content-contracts';
import { sha256 } from './hash';
const cacheName = 'bubrolinguo-active-media-v1';
export async function ensureMedia(media: Media[], download: boolean) {
  const cache = await caches.open(cacheName);
  const result: Record<string, string> = {};
  for (const m of media) {
    const uri = new URL(m.uri, window.location.origin).href;
    let response = await cache.match(uri);
    if (!response) {
      if (!download)
        throw new Error('Downloaded media was removed. Reconnect and repair downloads.');
      response = await fetch(uri, { cache: 'no-store' });
      if (!response.ok) throw new Error('Required media download failed');
    }
    const bytes = new Uint8Array(await response.clone().arrayBuffer());
    if (bytes.length !== m.bytes || (await sha256(bytes)) !== m.sha256) {
      await cache.delete(uri);
      throw new Error('Media checksum mismatch. Retry the download.');
    }
    if (download) await cache.put(uri, response.clone());
    result[m.mediaId] = uri;
  }
  return result;
}
export async function shellReady() {
  if (!('serviceWorker' in navigator)) return false;
  const registration = await navigator.serviceWorker.getRegistration();
  if (!registration?.active || !navigator.serviceWorker.controller) return false;
  return new Promise<boolean>((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(false), 3000);
    channel.port1.onmessage = (e) => {
      clearTimeout(timer);
      resolve(e.data === true);
    };
    registration.active!.postMessage('CHECK_SHELL', [channel.port2]);
  });
}
