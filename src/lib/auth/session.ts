import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { hasSupabasePublicConfig } from '@/lib/env'
import { hasDatabaseConfig } from '@/db'
import { createClient } from '@/lib/supabase/server'
import { getLocalUserByEmail } from '@/lib/auth/local-users'
import { getDbUserByEmail } from '@/lib/auth/db-users'
import { LOCAL_USER_EMAIL_COOKIE } from '@/lib/auth/constants'
import { verifySessionToken } from '@/lib/auth/session-token'

export type CurrentUser = {
  name: string
  email: string
  role: 'member' | 'admin'
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get(LOCAL_USER_EMAIL_COOKIE)?.value
  const localEmail = await verifySessionToken(sessionToken)

  if (hasDatabaseConfig() && localEmail) {
    const dbUser = await getDbUserByEmail(localEmail)
    if (!dbUser) return null

    return {
      name: dbUser.name,
      email: dbUser.email,
      role: dbUser.role,
    }
  }

  if (hasSupabasePublicConfig()) {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    const user = data.user
    if (!user?.email) return null

    const metadataName = user.user_metadata?.name
    return {
      name: typeof metadataName === 'string' && metadataName.trim() ? metadataName.trim() : user.email,
      email: user.email,
      role: user.user_metadata?.role === 'admin' ? 'admin' : 'member',
    }
  }

  if (!localEmail) return null

  const localUser = await getLocalUserByEmail(localEmail)
  if (!localUser) return null

  return {
    name: localUser.name,
    email: localUser.email,
    role: 'member',
  }
}

export async function requireCurrentUser() {
  const user = await getCurrentUser()
  if (!user) {
    redirect('/login?message=로그인이 필요합니다.')
  }

  return user
}

export async function requireAdminUser() {
  const user = await requireCurrentUser()
  if (user.role !== 'admin') {
    redirect('/home')
  }

  return user
}
