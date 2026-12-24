export const load = (key: string) => localStorage.getItem(key);
export const save = (key: string, value: string) => localStorage.setItem(key, value);
