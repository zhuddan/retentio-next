import { guideSidebarConfig } from '@/config/sidebar'
import MDXContent from '@/components/MDX/MDXContent'
import LayoutSidebar from '@/components/layout/LayoutSidebar'
import { SidebarProvider } from '@/components/layout/SidebarContext'
import TopNav from '../layout/TopNav'
// import AppFooter from '../app/AppFooter'

export default function GuidePage({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <TopNav />
      <SidebarProvider items={guideSidebarConfig}>
        <LayoutSidebar />
        <MDXContent>
          {children}
        </MDXContent>
      </SidebarProvider>
      {/* <AppFooter /> */}
    </section>
  )
}
