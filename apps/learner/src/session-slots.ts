import type { Bundle } from '@bubrolinguo/content-contracts';
export type SessionSlot = 'learning' | 'practice';
export const slotForKind = (kind: Bundle['kind']): SessionSlot =>
  kind === 'practice' ? 'practice' : 'learning';
export function sessionStorageKey(accountId: string, slot: SessionSlot): string {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(accountId))
    throw new Error('Invalid account identity');
  // Keep every existing learning record at its original key.
  return slot === 'practice' ? `${accountId}:practice` : accountId;
}
