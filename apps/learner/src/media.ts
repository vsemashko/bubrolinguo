import { File, Directory, Paths } from 'expo-file-system';
import type { Media } from '@bubrolinguo/content-contracts';
import { sha256 } from './hash';
import { extensionFor } from './media-type';
const folder = new Directory(Paths.document, 'session-media-v1');
export async function ensureMedia(media: Media[], download: boolean) {
  folder.create({ idempotent: true, intermediates: true });
  const result: Record<string, string> = {};
  for (const m of media) {
    const target = new File(folder, m.sha256 + extensionFor(m.mimeType));
    let bytes = target.exists ? await target.bytes() : null;
    if (!bytes || bytes.length !== m.bytes || (await sha256(bytes)) !== m.sha256) {
      if (!download)
        throw new Error(
          'Downloaded media is missing or corrupted. Reconnect and repair downloads.'
        );
      const base = process.env.EXPO_PUBLIC_MEDIA_BASE_URL;
      if (!base)
        throw new Error('Set EXPO_PUBLIC_MEDIA_BASE_URL to a reachable local media server');
      const response = await fetch(new URL(m.uri, base));
      if (!response.ok) throw new Error('Required media download failed');
      bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.length !== m.bytes || (await sha256(bytes)) !== m.sha256)
        throw new Error('Media checksum mismatch');
      const staging = new File(folder, m.sha256 + '.partial');
      staging.write(bytes);
      if (target.exists) target.delete();
      staging.move(target);
    }
    result[m.mediaId] = target.uri;
  }
  return result;
}
export async function shellReady() {
  return true;
}
