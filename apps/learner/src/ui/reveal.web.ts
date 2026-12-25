import type { View } from 'react-native';

/** Scrolls the list around it only as far as needed, once the layout has settled. */
export function reveal(view: View | null) {
  const el = view as unknown as HTMLElement | null;
  setTimeout(() => el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 300);
}
