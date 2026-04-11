// import AppErrorPage from '@/components/app/AppErrorPage'
// import ClientOnly from '@/components/app/ClientOnly'
// import { useTranslations } from 'next-intl'

export default async function NotFound() {
  // const t = useTranslations()
  return (
    // <ClientOnly>
    //   <AppErrorPage
    //     code={404}
    //     message={t('error.not-find')}
    //   />
    // </ClientOnly>
    <>
      404
    </>
  )
}
