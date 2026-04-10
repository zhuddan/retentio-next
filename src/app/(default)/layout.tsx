'use client'
import Footer from '@/components/layout/Footer'
import TopNav from '@/components/layout/TopNav'


export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <TopNav />
      {children}
      <Footer />
    </section>
  )
}
