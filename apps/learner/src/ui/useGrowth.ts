import type { RefObject } from 'react';
import type { View } from 'react-native';

/** Browsers let a box grow to its new height. Elsewhere it has it at once. */
export const useGrowth = (_box: RefObject<View | null>, _content: unknown) => undefined;
