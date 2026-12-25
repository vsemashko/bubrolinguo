import type { RefObject } from 'react';
import type { ScrollView, View } from 'react-native';

export type Scroller = RefObject<ScrollView | null>;
export type Target = RefObject<View | null>;
/** Where something is on the whole page. */
export type Measure = (target: Target) => { y: number; height: number } | undefined;
/**
 * How far down the page should be, when so much of it is seen at once. `opens`: nobody has asked for
 * the next step yet, so something else may come first.
 */
export type Where = (at: Measure, height: number, opens: boolean) => number;

/**
 * Opens a page at the right place, and `show` goes back to it. `keep` remembers how far down the page
 * is now: it opens there again as long as `mark` stays the same. Phones cannot measure before the
 * first picture.
 */
export const useOpening = (_scroller: Scroller, _where: Where, _mark: unknown) => ({
  /** It opens where it was, and not at the next step. */
  again: false,
  show: (_smooth: boolean) => undefined as void,
  keep: () => undefined as void,
});

/** Whether something is out of sight, so that it can keep still. */
export const useAway = (_target: Target) => false;

/** Whether something has left the page over its upper edge, or no more than `rest` of it is left. */
export const useGone = (_target: Target, _scroller: Scroller, _rest: number) => false;

/**
 * Which way something lies that is further away than most of a page. `shown` changes when it is
 * another one.
 */
export const useSide = (
  _target: Target,
  _shown: unknown,
  _scroller: Scroller
): 'up' | 'down' | undefined => undefined;
