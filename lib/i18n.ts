export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

const dictionaries = {
  en: () => import('@/dictionaries/en.json').then((m) => m.default),
  es: () => import('@/dictionaries/es.json').then((m) => m.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;

// Inglés sin prefijo (/), español con prefijo (/es)
export function localizedPath(locale: Locale, path: string = '/'): string {
  const base = path === '/' ? '' : path;
  return locale === defaultLocale ? base || '/' : `/es${base}`;
}
