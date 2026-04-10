import { SidebarNavItem } from '@/config/sidebar'
import Sidebar from '@/components/layout/Sidebar'
import { SidebarProvider } from '@/components/layout/SidebarContext'
import ContentWidthSidebar from './ContentWidthSidebar'

export default function LayoutWithSidebar({
  children,
  sidebarMenus,
}: {
  children: React.ReactNode
  sidebarMenus: SidebarNavItem[];
}) {
  return (
    <SidebarProvider items={sidebarMenus}>
      <Sidebar />
      <ContentWidthSidebar>
        {children}
      </ContentWidthSidebar>
    </SidebarProvider>
  )
}
