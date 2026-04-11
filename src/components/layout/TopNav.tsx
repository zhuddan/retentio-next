'use client'
import { useCallback, useState } from 'react'
import LocaleSwitcher from '@/components/layout/LocaleSwitcher'
import ThemeButton from '@/components/layout/ThemeButton'
import MobileMenuButton from '@/components/layout/MobileMenuButton'
import MobileNavMenu from '@/components/layout/MobileNavMenu'
import AppLogo from '@/components/app/AppLogo'
import useAppNavMenu from '@/hooks/useAppNavMenu'
import { AppButtonLink } from '@/components/app/AppButtonLink'

export default function TopNav() {
  const { navMenu } = useAppNavMenu()
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleMobile = useCallback(() => setMobileOpen((v) => !v), [])
  const closeMobile = useCallback(() => setMobileOpen(false), [])

  return (
    <>
      <header
        className="shadow z-10 dark:border-b bg-background dark:border-gray-700 h-16 sticky top-0"
      >
        <div className="max-w-content mx-auto flex items-center h-full px-3.5">
          <div className="flex-1 flex justify-start gap-4 items-center">
            <AppLogo />
            {/* Desktop nav menu */}
            <ul className="hidden sm:flex gap-2 items-center">
              {navMenu.map((item) => (
                <li key={item.href}>
                  <AppButtonLink
                    href={item.href}
                    style={{ '--radius': '0.1em' }}
                    variant={item.isActive ? 'primary' : 'ghost'}
                  >
                    {item.title}
                  </AppButtonLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 flex justify-end gap-2">
            <LocaleSwitcher />
            <ThemeButton />
            <MobileMenuButton open={mobileOpen} onToggle={toggleMobile} />
          </div>
        </div>
      </header>
      <MobileNavMenu open={mobileOpen} onClose={closeMobile} />
    </>
  )
}
