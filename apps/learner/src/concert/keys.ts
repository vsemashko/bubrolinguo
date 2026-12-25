/** Phones and tablets have no shortcuts. The browser version lives in keys.web.ts. */
export type KeyHandler = (key: string) => boolean | void;
export const hasKeys = false;
export function useKeys(_handler: KeyHandler, _above?: boolean) {}
export const focus = (): 'text' | 'control' | 'none' => 'none';
export function release() {}
