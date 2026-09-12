import type { ActiveSession } from '@bubrolinguo/content-contracts';
export type StoredSession = { revision: number; value: ActiveSession };
let opened: Promise<IDBDatabase> | undefined;
function db() {
  return (opened ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('bubrolinguo-learner-v1', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('sessions');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(new Error('Browser storage unavailable. Allow site storage and retry.'));
  }));
}
export async function readSession(accountId: string): Promise<StoredSession | null> {
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction('sessions', 'readonly');
    const r = tx.objectStore('sessions').get(accountId);
    r.onsuccess = () => resolve(r.result ?? null);
    r.onerror = () => reject(r.error);
  });
}
export async function saveSession(
  accountId: string,
  value: ActiveSession,
  expectedRevision: number
): Promise<StoredSession> {
  if (value.bundle.accountId !== accountId) throw new Error('Account mismatch');
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction('sessions', 'readwrite');
    const store = tx.objectStore('sessions');
    const r = store.get(accountId);
    const result = { revision: expectedRevision + 1, value };
    let conflict = false;
    r.onsuccess = () => {
      if ((r.result?.revision ?? 0) !== expectedRevision) {
        conflict = true;
        tx.abort();
        return;
      }
      store.put(result, accountId);
    };
    tx.oncomplete = () => resolve(result);
    tx.onerror = () =>
      reject(new Error('Unable to save. Storage may be full; your previous session is retained.'));
    tx.onabort = () =>
      reject(
        new Error(
          conflict
            ? 'Session changed in another tab. Reopen to recover.'
            : 'Unable to save session. Free browser storage and retry.'
        )
      );
  });
}
