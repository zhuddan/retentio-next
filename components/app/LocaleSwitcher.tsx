import { setLocale } from '@/actions/locale';
import { useLocale } from 'next-intl';
import { useTransition } from 'react';

export default function LocaleSwitcher() {
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();

  const handleSwitch = (newLocale: string) => {
    startTransition(async () => {
      console.log('Switching locale to', newLocale);
      await setLocale(newLocale);
    });
  };

  return (
    <select
      onChange={(e) => handleSwitch(e.target.value)}
      disabled={isPending}
      defaultValue={locale}
    >
      <option value="en">English</option>
      <option value="zh">中文</option>
    </select>
  );
}
