import type { RefObject } from 'react';
import type { ScrollView, View } from 'react-native';

/** Without living pictures there is nothing to hold back, and nothing to play. */
export const useNear = (
  _view: RefObject<View | null>,
  _scroller: RefObject<ScrollView | null>,
  _first: boolean
) => true;
export const usePlaying = (_scroller: RefObject<ScrollView | null>, _content: unknown) => ({
  playing: undefined as string | undefined,
  play: (_name?: string) => undefined as void,
});
export const useStory = (_name: string, wanted: boolean) => wanted;
export const useCover = () => undefined;
export const isIdle = (_page: RefObject<View | null>) => false;
export const returnTo = (_name: string) => undefined as void;
