'use client'

import { useState, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { ChevronDown, Menu, X } from 'lucide-react'
import clsx from 'clsx'
import AppLink from '@/components/app/AppLink'
import type { NavItem } from '@/config/guide'
import { docsConfig } from '@/config/guide'
import type { Messages } from 'next-intl'

type SidebarTranslate = (key: keyof Messages['guide-sidebar']) => string

function isItemActive(item: NavItem, pathname: string): boolean {
  if (item.href && pathname === item.href) return true
  if (item.items) return item.items.some((child) => isItemActive(child, pathname))
  return false
}

function NavItemLink({ item, pathname, t }: {
  item: NavItem
  pathname: string
  t: SidebarTranslate
}) {
  const active = item.href === pathname
  return (
    <AppLink
      href={item.href!}
      isActive={active}
      className={clsx(
        'block py-1.5 px-2 rounded text-sm transition-colors',
        active && 'bg-accent/10',
      )}
    >
      {t(item.titleKey)}
    </AppLink>
  )
}

function NavGroup({
  item, pathname,
}: {
  item: NavItem
  pathname: string
}) {
  const t = useTranslations('guide-sidebar')
  const hasChildren = item.items && item.items.length > 0
  const isActive = isItemActive(item, pathname)
  const [open, setOpen] = useState(isActive)

  const toggle = useCallback(() => setOpen((prev) => !prev), [])

  if (!hasChildren) {
    return <NavItemLink item={item} pathname={pathname} t={t} />
  }

  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        className={clsx(
          'flex items-center justify-between w-full py-1.5 px-2 rounded text-sm font-medium transition-colors cursor-pointer',
          'hover:bg-gray-100 dark:hover:bg-gray-800',
          isActive && 'text-accent',
        )}
      >
        <span>{t(item.titleKey)}</span>
        <ChevronDown
          className={clsx(
            'size-4 transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>
      {open && (
        <div className="ml-2 pl-2 border-l border-gray-200 dark:border-gray-700 mt-1 space-y-0.5">
          {item.items!.map((child) => (
            <NavItemLink key={child.titleKey} item={child} pathname={pathname} t={t} />
          ))}
        </div>
      )}
    </div>
  )
}

function SidebarContent({ pathname }: { pathname: string; }) {
  return (
    <nav className="space-y-1 py-4 px-2">
      {docsConfig.map((item) => (
        <NavGroup key={item.titleKey} item={item} pathname={pathname} />
      ))}
    </nav>
  )
}

export default function GuideSidebar() {
  const pathname = usePathname()
  const t = useTranslations('guide-sidebar')
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Mobile toggle button */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="sm:hidden fixed bottom-4 right-4 z-40 p-3 rounded-full bg-accent text-white shadow-lg cursor-pointer"
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </button>

      {/* Mobile overlay - starts below TopNav (top-16) */}
      {mobileOpen && (
        <div
          className="sm:hidden fixed inset-0 top-16 z-30 bg-black/30"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer - starts below TopNav (top-16) */}
      <aside
        className={clsx(
          'sm:hidden fixed top-16 bottom-0 left-0 z-40 w-64 bg-white dark:bg-gray-900 shadow-lg overflow-y-auto transition-transform duration-300',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between px-3 pt-3">
          <span className="font-semibold text-sm">{t('guide')}</span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
            aria-label="Close menu"
          >
            <X className="size-4" />
          </button>
        </div>
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden sm:block w-56 shrink-0 overflow-y-auto sticky top-16 h-[calc(100vh-4rem)] border-r border-gray-200 dark:border-gray-700">
        <SidebarContent pathname={pathname} />
      </aside>
    </>
  )
}
