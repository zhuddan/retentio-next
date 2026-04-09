import MDXPage from '@/components/MDX/MDXPage'
import { APP_DESC, APP_NAME } from '@/config'
import { getLocale } from '@/lib/locale'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
export default async function Page(props: PageProps<'/guide/[[...slug]]'>) {
  const slug = (await props.params).slug ?? []
  const locale = await getLocale()
  let Context: React.ComponentType | null = null
  try {
    if(slug.length === 0) {
      const data = (await import(`@/content/${locale}/index.mdx`)) as {
        default: React.ComponentType;
      }
      Context = data.default
    }else{
      const data = (await import(`@/content/${locale}/${slug.join('/')}.mdx`)) as {
        default: React.ComponentType;
      }
      Context = data.default
    }
    if(!Context) {
      notFound()
    }
    return (
      <MDXPage >
        <Context />
      </MDXPage>
    )
  } catch {
    notFound()
  }
}


export async function generateMetadata(
  { params }: PageProps<'/guide/[[...slug]]'>,
): Promise<Metadata> {
  const slug = (await params).slug ?? []
  const locale = await getLocale()
  try {
    let frontmatter: Record<string, unknown> | null = null
    if(slug.length === 0) {
      const data = (await import(`@/content/${locale}/index.mdx`)) as {
        frontmatter: Record<string, unknown>;
      }
      frontmatter = data.frontmatter
    }else{
      const data = (await import(`@/content/${locale}/${slug.join('/')}.mdx`)) as {
        frontmatter: Record<string, unknown>;
      }
      frontmatter = data.frontmatter
    }
    if(!frontmatter) {
      return {
        title: APP_NAME,
        description: APP_DESC,
      }
    }
    return {
      title: frontmatter?.title ? `${frontmatter?.title} | ${APP_NAME}` : APP_NAME,
      description: frontmatter?.description? `${frontmatter?.description}`: APP_DESC,
    }
  } catch {
    return {
      title: APP_NAME,
      description: APP_DESC,
    }
  }
}
