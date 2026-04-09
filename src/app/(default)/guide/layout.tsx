'use client'

import { useState } from 'react'
import GuideSidebar from '@/components/guide/GuideSidebar'
import GuideContent from '@/components/guide/GuideContent'

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex max-w-content mx-auto">
      <GuideSidebar mobileOpen={mobileOpen} onMobileOpenChange={setMobileOpen} />
      <GuideContent onOpenMenu={() => setMobileOpen(true)}>
        {children}
      </GuideContent>
    </div>
  )
}
