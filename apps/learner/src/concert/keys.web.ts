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
/** After a mouse click the tile stays focused and would swallow the next Enter. */
export function release() {
  if (document.activeElement instanceof HTMLElement && focus() === 'control')
    document.activeElement.blur();
}

/** Lesson shortcuts. The handler returns true for the keys it used. */
export function useKeys(handler: KeyHandler) {
  const latest = useRef(handler);
  useEffect(() => {
    latest.current = handler;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.isComposing || e.repeat) return;
      if (e.shiftKey && e.key === 'Enter') return;
      if (latest.current(e.key)) e.preventDefault();
    };
    // Capture phase: a text field stops keydown from bubbling up to the window.
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, []);
}
