import GuideContent from '@/components/guide/GuideContent'
import LayoutSidebar from '@/components/layout/LayoutSidebar'
import { SidebarProvider } from '@/components/layout/SidebarContext'
import { guideSidebarConfig } from '@/config/sidebar'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider items={guideSidebarConfig}>
      <div className="flex max-w-content mx-auto flex-1">
        <LayoutSidebar />
        <GuideContent>
          {children}
        </GuideContent>
      </div>
    </SidebarProvider>
  )
}
