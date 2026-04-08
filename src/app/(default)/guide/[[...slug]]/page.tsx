import * as ContentPage from '@/content/en/adding-editing/add-facts.mdx'

export default async function Page(props:PageProps<'/guide/[[...slug]]'>) {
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

// ✅ 加上 [0] 就能拿到正确的 key 类型了
// type TranslateKey = Parameters<ReturnType<typeof useTranslations>>[0]


