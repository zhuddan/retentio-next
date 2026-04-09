import TopNav from '@/components/layout/TopNav'
import Footer from '@/components/layout/Footer'
import { SidebarProvider } from '@/components/layout/SidebarContext'
import GuideSidebar from '@/components/guide/GuideSidebar'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <section className="flex flex-col min-h-screen">
        <TopNav />
        <div className="flex max-w-content mx-auto flex-1">
          <GuideSidebar />
          <div className="flex-1 min-w-0">
            {children}
          </div>
        </div>
        <Footer />
      </section>
    </SidebarProvider>
  )
}



