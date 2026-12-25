import { palette, themeCss, type Paint, type Theme } from './palette';

const style = document.createElement('style');
style.textContent = themeCss();
document.head.append(style);

/** Every colour is a variable of the page, so nothing has to be drawn again for another theme. */
export const c = Object.fromEntries(
  Object.keys(palette).map((name) => [name, `var(--${name})`])
) as Record<Paint, string>;
export const face = {
  fontFamily: 'Nunito, ui-rounded, system-ui, sans-serif',
  // No word stands alone in the last line.
  textWrap: 'pretty',
};
/** Titles, verdicts and the main keys. Sentences are read in the other face. */
export const display = {
  fontFamily: 'Geologica, Nunito, ui-rounded, system-ui, sans-serif',
  fontWeight: '800',
  textWrap: 'balance',
} as const;
/** The same below 20 px, where the heavy cut closes the letters. */
export const displaySmall = { ...display, fontWeight: '700' } as const;
export const hasThemes = true;

const dark = matchMedia('(prefers-color-scheme: dark)');
export function follow(changed: () => void) {
  dark.addEventListener('change', changed);
  return () => dark.removeEventListener('change', changed);
}
export const systemTheme = (): Theme => (dark.matches ? 'dark' : 'light');

export function showTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  // One tag for each theme of the system. The bar of the browser takes the colour on the screen.
  for (const bar of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]'))
    bar.content = palette.page[theme === 'dark' ? 1 : 0];
}
