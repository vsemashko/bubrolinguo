import { palette, type Paint, type Theme } from './palette';

/** Phones have the light theme only. */
export const c = Object.fromEntries(
  Object.entries(palette).map(([name, [light]]) => [name, light])
) as Record<Paint, string>;
export const face = {};
export const display = { fontWeight: '800' } as const;
export const displaySmall = display;
export const hasThemes = false;
export const follow = (_changed: () => void) => () => undefined;
export const systemTheme = (): Theme => 'light';
export const showTheme = (_theme: Theme) => undefined;
