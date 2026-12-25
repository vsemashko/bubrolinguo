import type { GestureResponderEvent } from 'react-native';

/** Phones and tablets have no shortcuts. The browser version lives in keys.web.ts. */
export type KeyHandler = (key: string) => boolean | void;
export const hasKeys = false;
export function useKeys(_handler: KeyHandler, _above?: boolean) {}
export const focus = (): 'text' | 'control' | 'none' => 'none';
export function release() {}
/** Where a word was pressed, from the corner of the page. */
export const pressedAt = ({ nativeEvent: { pageX, pageY } }: GestureResponderEvent) => [
  pageX,
  pageY,
];
