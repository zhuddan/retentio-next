'use client'

import { SidebarNavItem } from '@/config/sidebar'
import { createContext, useContext, useState, type ReactNode } from 'react'

interface SidebarContextType {
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
  items: SidebarNavItem[]

}

const SidebarContext = createContext<SidebarContextType | null>(null)

// eslint-disable-next-line react-refresh/only-export-components
export function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) throw new Error('useSidebar must be used within SidebarProvider')
  return context
}

export function SidebarProvider({
  children,
  items,
}: {
  children: ReactNode
  items: SidebarNavItem[]
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <SidebarContext.Provider
      value={{
        mobileOpen,
        setMobileOpen,
        items,
      }}
    >
      <main className="flex max-w-content mx-auto flex-1">
        {children}
      </main>
    </SidebarContext.Provider>
  )
}

