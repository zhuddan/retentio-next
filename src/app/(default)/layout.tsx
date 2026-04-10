'use client'
import Footer from '@/components/layout/Footer'
import TopNav from '@/components/layout/TopNav'
import { useEffect } from 'react'


export default function Layout({ children }: { children: React.ReactNode }) {
  useEffect(()=>{
    const fn = ()=>{
      console.log(document.documentElement.scrollTop)

    }
    window.addEventListener('scroll', fn)
    return ()=>{
      window.removeEventListener('scroll', fn)
    }
  }, [])
  return (
    <section>
      <TopNav />
      {children}
      <Footer />
    </section>
  )
}
