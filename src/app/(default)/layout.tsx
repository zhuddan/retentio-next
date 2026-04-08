import TopNav from '@/components/layout/TopNav'
import Footer from '@/components/layout/Footer'
import AppContent from '@/components/app/AppContent'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex flex-col min-h-screen">
      <TopNav />
      <AppContent>
        {children}
      </AppContent>
      <Footer />
    </section>
  )
}



