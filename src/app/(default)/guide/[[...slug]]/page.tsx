import AnchorScroll from '@/components/MDX/AnchorScroll'
import MDXPage from '@/components/MDX/MDXPage'
import GuideLocaleFallbackNotice from '@/components/guide/GuideLocaleFallbackNotice'
import { APP_DESC, APP_NAME } from '@/config'
import type { Locale } from '@/lib/locale'
import { getLocale } from '@/lib/locale'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import GuidePage from '@/components/guide/GuidePage'
import Footer from '@/components/layout/Footer'
import { Suspense } from 'react'
import { createPortal } from 'react-dom'

const DEFAULT_LOCALE: Locale = 'en'

interface Frontmatter {
  title?: string
  description?: string
}

interface DocModule {
  default: React.ComponentType
  frontmatter?: Frontmatter
}

function getDocPath(slug: string[]) {
  return slug.length === 0 ? 'index' : slug.join('/')
}

async function tryImportDoc(locale: Locale, slug: string[]) {
  try {
    const path = getDocPath(slug)
    return (await import(`@/content/${locale}/${path}.mdx`)) as DocModule
  } catch {
    return null
  }
}

async function resolveDocWithFallback(locale: Locale, slug: string[]) {
  const localizedDoc = await tryImportDoc(locale, slug)
  if (localizedDoc?.default) {
    return {
      doc: localizedDoc,
      isFallback: false,
    }
  }

  if (locale !== DEFAULT_LOCALE) {
    const defaultDoc = await tryImportDoc(DEFAULT_LOCALE, slug)
    if (defaultDoc?.default) {
      return {
        doc: defaultDoc,
        isFallback: true,
      }
    }
  }
  return null
}

function getMetadataFromFrontmatter(frontmatter?: Frontmatter): Metadata {
  if (!frontmatter) {
    return {
      title: APP_NAME,
      description: APP_DESC,
    }
  }

  return {
    title: frontmatter.title ? `${frontmatter.title} | ${APP_NAME}` : APP_NAME,
    description: frontmatter.description || APP_DESC,
  }
}

export default async function Page(props: PageProps<'/guide/[[...slug]]'>) {
  const slug = (await props.params).slug ?? []
  const locale = await getLocale()
  const resolvedDoc = await resolveDocWithFallback(locale, slug)

  if (!resolvedDoc) {
    notFound()
  }

  const Context = resolvedDoc.doc.default

  return (
    <GuidePage>
      <MDXPage>
        <AnchorScroll />
        {resolvedDoc.isFallback && <GuideLocaleFallbackNotice />}
        <Context />
      </MDXPage>
    </GuidePage>

  )
}


export async function generateMetadata(
  { params }: PageProps<'/guide/[[...slug]]'>,
): Promise<Metadata> {
  const slug = (await params).slug ?? []
  const locale = await getLocale()
  const resolvedDoc = await resolveDocWithFallback(locale, slug)
  return getMetadataFromFrontmatter(resolvedDoc?.doc.frontmatter)
}
