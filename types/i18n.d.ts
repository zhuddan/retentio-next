import 'next-intl';
import messages from '@/messages/en.json';
import { Locale } from '@/lib/locale';

declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}

export {};
