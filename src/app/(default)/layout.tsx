import TopNav from '@/components/layout/TopNav'
import AppContent from '@/components/app/AppContent'
import AppFooter from '@/components/app/AppFooter'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <TopNav />
      <AppContent>
        {children}
      </AppContent>
      <AppFooter />
    </section>
  )
}




