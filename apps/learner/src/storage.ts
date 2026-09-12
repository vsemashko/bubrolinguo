import * as SQLite from 'expo-sqlite';
import type { ActiveSession } from '@bubrolinguo/content-contracts';
export type StoredSession = { revision: number; value: ActiveSession };
const db = SQLite.openDatabaseAsync('bubrolinguo-learner-v1.db').then(async (d) => {
  await d.execAsync(
    'PRAGMA journal_mode = WAL; CREATE TABLE IF NOT EXISTS active_sessions (account_id TEXT PRIMARY KEY, revision INTEGER NOT NULL, value TEXT NOT NULL)'
  );
  return d;
});
export async function readSession(accountId: string): Promise<StoredSession | null> {
  const row = await (
    await db
  ).getFirstAsync<{ revision: number; value: string }>(
    'SELECT revision,value FROM active_sessions WHERE account_id=?',
    accountId
  );
  return row ? { revision: row.revision, value: JSON.parse(row.value) } : null;
}
export async function saveSession(
  accountId: string,
  value: ActiveSession,
  expectedRevision: number
): Promise<StoredSession> {
  if (value.bundle.accountId !== accountId) throw new Error('Account mismatch');
  const d = await db;
  let revision = 0;
  await d.withExclusiveTransactionAsync(async (tx) => {
    const row = await tx.getFirstAsync<{ revision: number }>(
      'SELECT revision FROM active_sessions WHERE account_id=?',
      accountId
    );
    if ((row?.revision ?? 0) !== expectedRevision)
      throw new Error('Session changed in another window. Reopen to recover.');
    revision = expectedRevision + 1;
    await tx.runAsync(
      'INSERT INTO active_sessions(account_id,revision,value) VALUES(?,?,?) ON CONFLICT(account_id) DO UPDATE SET revision=excluded.revision,value=excluded.value',
      accountId,
      revision,
      JSON.stringify(value)
    );
  });
  return { revision, value };
}
