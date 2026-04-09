'use client'

import { ChevronDown, Menu } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import AppLink from '@/components/app/AppLink'
import { useSidebar } from '@/components/layout/SidebarContext'
import type { SidebarNavItem, MessageKey } from '@/config/sidebar'
import clsx from 'clsx'
import { Suspense } from 'react'

type SidebarTranslate = (key: MessageKey) => string

function normalizePath(path: string) {
  if (path === '/') return '/'
  return path.replace(/\/index$/, '').replace(/\/$/, '')
}

function flattenItems(items: SidebarNavItem[]): SidebarNavItem[] {
  return items.flatMap((item) => {
    if (item.items?.length) return flattenItems(item.items)
    return item.href ? [item] : []
  })
}

export default function MDXContent({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const t = useTranslations()
  const { setMobileOpen, items } = useSidebar()

  const allItems = flattenItems(items)
  const currentIndex = allItems.findIndex((item) => normalizePath(item.href ?? '') === normalizePath(pathname))
  const previousItem = currentIndex > 0 ? allItems[currentIndex - 1] : null
  const nextItem = currentIndex >= 0 && currentIndex < allItems.length - 1 ? allItems[currentIndex + 1] : null

  return (
    <Suspense fallback={null}>
      <div className="flex-1 min-w-0 min-h-screen">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="sm:hidden flex items-center gap-2 w-full px-4 py-2.5 border-b border-gray-200 dark:border-gray-700 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
        >
          <Menu className="size-4" />
          <span>{t('guide-sidebar.menu')}</span>
        </button>

        <div className="p-4">
          {children}

          {(previousItem || nextItem) && (
            <div className="grid grid-cols-1 gap-4 py-4 mx-auto md:grid-cols-2 md:py-12">
              {previousItem && (
                <AppLink
                  href={previousItem.href!}
                  className="flex items-center w-full px-4 md:px-5 py-6 border-2 border-transparent rounded-lg gap-x-4 md:gap-x-6 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400"
                >
                  <ChevronDown className="size-5 rotate-90 shrink-0" />
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-xs font-bold tracking-wide uppercase text-gray-500 dark:text-gray-400">
                      {t('content.previous')}
                    </span>
                    <span className="text-base wrap-break-word group-hover:underline">
                      {(t as unknown as SidebarTranslate)(previousItem.titleKey)}
                    </span>
                  </div>
                </AppLink>
              )}

              {nextItem && (
                <AppLink
                  href={nextItem.href!}
                  className={clsx(
                    'flex items-center w-full px-4 md:px-5 py-6 border-2 border-transparent rounded-lg gap-x-4 md:gap-x-6 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 md:flex-row-reverse md:justify-self-end md:text-end',
                    !previousItem && 'md:col-start-2',
                  )}
                >
                  <ChevronDown className="size-5 -rotate-90 shrink-0" />
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-xs font-bold tracking-wide uppercase text-gray-500 dark:text-gray-400">
                      {t('content.next')}
                    </span>
                    <span className="text-base wrap-break-word group-hover:underline">
                      {(t as unknown as SidebarTranslate)(nextItem.titleKey)}
                    </span>
                  </div>
                </AppLink>
              )}
            </div>
          )}
        </div>
      </div>
    </Suspense>
  )
}
