import type { View } from 'react-native';

/** In a browser this scrolls so far that the view can be seen. Phones do nothing here. */
export function reveal(_view: View | null): (() => void) | undefined {
  return undefined;
}
