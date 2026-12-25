import Storage from 'expo-sqlite/kv-store';

export const load = (key: string) => Storage.getItemSync(key);
export const save = (key: string, value: string) => Storage.setItemSync(key, value);

/** Nobody else writes into the store of an app. */
export const onSaved = (_key: string, _act: (value: string) => void) => () => undefined;
