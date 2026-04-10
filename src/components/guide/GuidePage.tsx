import { guideSidebarConfig } from '@/config/sidebar'
import MDXContent from '@/components/MDX/MDXContent'
import LayoutSidebar from '@/components/layout/LayoutSidebar'
import { SidebarProvider } from '@/components/layout/SidebarContext'

export default function GuidePage({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider items={guideSidebarConfig}>
      <LayoutSidebar />
      <MDXContent>
        {children}
      </MDXContent>
    </SidebarProvider>
  )
}
