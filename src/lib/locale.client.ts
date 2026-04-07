'use client';
import { Locale } from 'next-intl';

export const locales = [
  {
    name: 'English',
    value: 'en',
  },
  {
    name: '中文',
    value: 'zh',
  },
] satisfies { name: string; value: Locale }[];
