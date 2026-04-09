import * as ContentPage from '@/content/en/adding-editing/add-facts.mdx'
import { Messages } from 'next-intl'

export default async function Page(props: PageProps<'/guide/[[...slug]]'>) {
  const s = (await props.params).slug ?? []
  return (
    <article>
      <p>
        {s.length > 0 ? `slug: ${s.join('/')}` : 'no slug'}
      </p>
      <ContentPage.default />
    </article>
  )
}

export interface NavItem {
  titleKey: keyof Messages['guide-sidebar'];
  href?: string;
  items?: NavItem[];
}



