'use client'

import { Menu } from 'lucide-react'
import { useTranslations } from 'next-intl'

export default function GuideContent({
  children,
  onOpenMenu,
}: {
  children: React.ReactNode
  onOpenMenu: () => void
}) {
  const t = useTranslations('guide-sidebar')

  return (
    <div className="flex-1 min-w-0 ">
      <button
        type="button"
        onClick={onOpenMenu}
        className="sm:hidden flex items-center gap-2 w-full px-4 py-2.5 border-b border-gray-200 dark:border-gray-700 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
      >
        <Menu className="size-4" />
        <span>{t('menu')}</span>
      </button>
      <div className="p-4">
        {children}
      </div>
    </div>
  )
}
