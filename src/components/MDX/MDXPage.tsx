'use client'
import clsx from 'clsx'
import { useTheme } from 'next-themes'
import './github-markdown.css'
import ClientOnly from '../app/ClientOnly'

export function MDXPageClient({ children }: { children?: React.ReactNode }) {
  const { resolvedTheme } = useTheme()
  return (
    <>
      <article
        className={clsx('markdown-body w-full py-12 px-4', resolvedTheme)}
      >
        {children}
      </article>
    </>
  )
}


export default function MDXPage({ children }: { children?: React.ReactNode }) {
  return (
    <ClientOnly>
      <MDXPageClient>
        {children}
      </MDXPageClient>
    </ClientOnly>
  )
}
