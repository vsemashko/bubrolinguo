export const load = (key: string) => localStorage.getItem(key);
export const save = (key: string, value: string) => localStorage.setItem(key, value);

/** Tells what another tab has saved. A tab that has been asleep looks for it when it wakes up. */
export function onSaved(key: string, act: (value: string) => void) {
  const hear = (e: StorageEvent) => {
    if (e.key === key && e.newValue !== null) act(e.newValue);
  };
  const look = () => {
    const value = document.hidden ? null : load(key);
    if (value !== null) act(value);
  };
  window.addEventListener('storage', hear);
  document.addEventListener('visibilitychange', look);
  return () => {
    window.removeEventListener('storage', hear);
    document.removeEventListener('visibilitychange', look);
  };
}
