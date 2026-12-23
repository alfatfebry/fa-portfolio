export const locales = ['en', 'id'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function resolveLocale(value: string | null): Locale{
  return locales.find((locale) => locale === value) ?? defaultLocale;
}

export function pick<T extends string | null>(
  locale: Locale,
  en: T,
  id: T,
): T {
  if (locale === 'id' && id) return id;
  return en;
}