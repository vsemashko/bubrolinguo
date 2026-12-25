import type { View } from 'react-native';

/** Elsewhere a tile is in its new place at once. */
export function useFlight(_seat: (tile: number) => string) {
  return (_place: string) => (_view: View | null) => undefined;
}
