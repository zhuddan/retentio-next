'use server';
import { cookies } from 'next/headers';

const locales = ['en', 'zh'] as const;

export type Locale = (typeof locales)[number];

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const locale = (store.get('locale')?.value || 'en') as Locale;
  const fullLocale = locales.includes(locale)
    ? locale
    : 'en';
  return fullLocale;
}
