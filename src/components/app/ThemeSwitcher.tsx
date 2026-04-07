import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useTransition } from 'react';

export default function ThemeSwitcher() {
  const [isPending, startTransition] = useTransition();
  const { theme, setTheme } = useTheme();
  const t = useTranslations();

  const handleSwitch = (newLocale: string) => {
    startTransition(async () => {
      setTheme(newLocale);
    });
  };

  return (
    <select
      onChange={(e) => handleSwitch(e.target.value)}
      disabled={isPending}
      value={theme}
    >
      <option value="light"> {t('theme.light')} </option>
      <option value="dark"> {t('theme.dark')} </option>
      <option value="system"> {t('theme.system')} </option>
    </select>
  );
}
