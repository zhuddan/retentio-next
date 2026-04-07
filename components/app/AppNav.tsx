'use client';
import LocaleSwitcher from './LocaleSwitcher';
import ThemeSwitcher from './ThemeSwitcher';

export default function AppNavClient() {
  return (
    <header className="shadow dark:border-b dark:border-gray-700 h-16 ">
      <div className="max-w-5xl mx-auto flex items-center h-full px-3.5">
        <div className="flex-1 flex justify-start">
          Next
        </div>
        <div className="flex-1 flex justify-center">
        </div>
        <div className="flex-1 flex justify-end gap-2">
          <LocaleSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
