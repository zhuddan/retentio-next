import BaseLink from '@/components/ui/BaseLink';
import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations();
  return (
    <div className="flex items-center flex-col">
      <h1 className="text-3xl font-bold">{t('home.welcome')}</h1>
      <p className="mt-5">{t('home.hello', { name: 'John' })}</p>
      <nav className="flex gap-2 items-center mt-8 justify-center w-sm">
        <BaseLink href="/" className="px-4 py-2 rounded-full flex-1 text-center bg-primary text-white">{t('nav.home')}</BaseLink>
        <BaseLink href="/about" className="px-4 py-2 rounded-full flex-1 text-center bg-gray-300/10 text-primary">{t('nav.about')}</BaseLink>
      </nav>
    </div>
  );
}
