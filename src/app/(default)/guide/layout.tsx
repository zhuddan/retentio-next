import GuideContent from '@/components/guide/GuideContent'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <GuideContent>
      {children}
    </GuideContent>
  )
}
