import { NextResponse, type NextRequest } from 'next/server'
import { LOCAL_USER_EMAIL_COOKIE } from '@/lib/auth/constants'
import { verifySessionToken } from '@/lib/auth/session-token'

const protectedPrefixes = ['/home', '/lookup', '/schedule', '/announcements', '/rooms', '/groups', '/admin']

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const needsAuth = protectedPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))

  if (!needsAuth) {
    return NextResponse.next()
  }

  const hasSession = Boolean(await verifySessionToken(request.cookies.get(LOCAL_USER_EMAIL_COOKIE)?.value))
  if (hasSession) {
    return NextResponse.next()
  }

  const loginUrl = new URL('/login', request.url)
  loginUrl.searchParams.set('message', '로그인이 필요합니다.')
  return NextResponse.redirect(loginUrl)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
