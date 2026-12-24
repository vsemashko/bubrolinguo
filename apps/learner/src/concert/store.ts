import Storage from 'expo-sqlite/kv-store';

export const load = (key: string) => Storage.getItemSync(key);
export const save = (key: string, value: string) => Storage.setItemSync(key, value);
