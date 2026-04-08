import GuideSidebar from '@/components/guide/GuideSidebar'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <GuideSidebar />
      <div className="flex-1 min-w-0 p-4">
        {children}
      </div>
    </div>
  )
}
