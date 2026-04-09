'use client'

export default function AppContent({ children }: { children?: React.ReactNode }) {
  return (
    <main className="">
      {children}
    </main>
  )
}
