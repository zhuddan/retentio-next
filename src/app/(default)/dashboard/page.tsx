import { redirect } from 'next/navigation'
import { LOGIN_PATH } from '@/config'
import Dashboard from '@/components/retentio/Dashboard'
import { getProfileService } from '@/modules/auth/auth.service'

export default async function Page() {
  const user = await getProfileService()
  if (!user) {
    redirect(LOGIN_PATH)
  }
  return <Dashboard user={user} />
}
