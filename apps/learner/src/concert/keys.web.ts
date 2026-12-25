import { useEffect, useRef } from 'react';
import type { KeyHandler } from './keys';

export const hasKeys = typeof matchMedia === 'function' && matchMedia('(pointer: fine)').matches;

/** What the keyboard is talking to. A focused control keeps its own Enter and Space. */
export function focus(): 'text' | 'control' | 'none' {
  const el = document.activeElement;
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement)
    return el.readOnly || el.disabled ? 'none' : 'text';
  return !el || el === document.body ? 'none' : 'control';
}
/** Gives the keyboard back to the lesson. */
export function release() {
  if (document.activeElement instanceof HTMLElement && focus() === 'control')
    document.activeElement.blur();
}
// A control that was clicked stays focused and would swallow the next Enter. Whoever presses it on
// the keyboard needs to stay there: such a click has no count.
globalThis.addEventListener?.('click', ({ detail }) => void (detail && release()), true);

/** In the order in which they are asked. */
const handlers: { current: KeyHandler }[] = [];
function onKey(e: KeyboardEvent) {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.isComposing || e.repeat) return;
  if (e.shiftKey && e.key === 'Enter') return;
  if (handlers.some(({ current }) => current(e.key))) e.preventDefault();
}
// Capture phase: a text field stops keydown from bubbling up to the window.
globalThis.addEventListener?.('keydown', onKey, true);

/**
 * Lesson shortcuts. The handler returns true for the keys it used, and nobody else gets them.
 * What lies `above` a lesson is asked first.
 */
export function useKeys(handler: KeyHandler, above = false) {
  const latest = useRef(handler);
  useEffect(() => {
    latest.current = handler;
  });
  useEffect(() => {
    if (above) handlers.unshift(latest);
    else handlers.push(latest);
    return () => void handlers.splice(handlers.indexOf(latest), 1);
  }, [above]);
}
