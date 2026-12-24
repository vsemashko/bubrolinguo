import type { Lang } from '../concert/schema.ts';

/** "1 ошибка, 2 ошибки, 5 ошибок", or "1 mistake, 2 mistakes". */
export function counted(
  n: number,
  lang: Lang,
  ru: readonly [string, string, string],
  en: readonly [string, string]
) {
  if (lang === 'en') return n + ' ' + en[n === 1 ? 0 : 1];
  const last = n % 10;
  const teen = n % 100 > 10 && n % 100 < 15;
  return n + ' ' + ru[teen || last === 0 || last > 4 ? 2 : last === 1 ? 0 : 1];
}
