'use server'

import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { hasSupabasePublicConfig } from '@/lib/env'
import { hasDatabaseConfig } from '@/db'
import { createClient } from '@/lib/supabase/server'
import { createLocalUser, verifyLocalUser } from '@/lib/auth/local-users'
import { LOCAL_USER_EMAIL_COOKIE } from '@/lib/auth/constants'
import { createDbUser, verifyDbUser } from '@/lib/auth/db-users'
import { createSessionToken, SESSION_COOKIE_MAX_AGE_SECONDS } from '@/lib/auth/session-token'

const MIN_PASSWORD_LENGTH = 6
const genderLabels = new Set(['male', 'female'])

function getFormValue(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function redirectWithError(path: '/login' | '/signup', message: string) {
  redirect(`${path}?error=${encodeURIComponent(message)}`)
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isValidBirthDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false

  const date = new Date(`${value}T00:00:00`)
  return !Number.isNaN(date.getTime()) && date <= new Date()
}

async function setSessionCookie(email: string) {
  const cookieStore = await cookies()
  cookieStore.set(LOCAL_USER_EMAIL_COOKIE, await createSessionToken(email), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: SESSION_COOKIE_MAX_AGE_SECONDS,
    path: '/',
  })
}

export async function login(formData: FormData) {
  const email = getFormValue(formData, 'email')
  const password = getFormValue(formData, 'password')

  if (!isValidEmail(email)) {
    redirectWithError('/login', '이메일 형식을 확인해 주세요.')
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    redirectWithError('/login', '비밀번호는 6자 이상이어야 합니다.')
  }

  if (hasDatabaseConfig()) {
    const isValidDbUser = await verifyDbUser(email, password)
    if (!isValidDbUser) {
      redirectWithError('/login', '이메일 또는 비밀번호가 올바르지 않습니다.')
    }

    await setSessionCookie(email)
    redirect('/home')
  }

  if (!hasSupabasePublicConfig()) {
    const isValidLocalUser = await verifyLocalUser(email, password)
    if (!isValidLocalUser) {
      redirectWithError('/login', '이메일 또는 비밀번호가 올바르지 않습니다.')
    }

    await setSessionCookie(email)
    redirect('/home')
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    redirectWithError('/login', '이메일 또는 비밀번호가 올바르지 않습니다.')
  }

  const cookieStore = await cookies()
  cookieStore.delete(LOCAL_USER_EMAIL_COOKIE)

  redirect('/home')
}

export async function signup(formData: FormData) {
  const name = getFormValue(formData, 'name')
  const gender = getFormValue(formData, 'gender')
  const birthDate = getFormValue(formData, 'birthDate')
  const email = getFormValue(formData, 'email')
  const password = getFormValue(formData, 'password')
  const passwordConfirm = getFormValue(formData, 'passwordConfirm')

  if (!name) {
    redirectWithError('/signup', '이름을 입력해 주세요.')
  }

  if (!genderLabels.has(gender)) {
    redirectWithError('/signup', '성별을 선택해 주세요.')
  }

  if (!isValidBirthDate(birthDate)) {
    redirectWithError('/signup', '생년월일을 확인해 주세요.')
  }

  if (!isValidEmail(email)) {
    redirectWithError('/signup', '이메일 형식을 확인해 주세요.')
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    redirectWithError('/signup', '비밀번호는 6자 이상이어야 합니다.')
  }

  if (password !== passwordConfirm) {
    redirectWithError('/signup', '비밀번호가 서로 일치하지 않습니다.')
  }

  if (hasDatabaseConfig()) {
    const result = await createDbUser({ name, email, gender: gender as 'male' | 'female', birthDate, password })
    if (!result.ok) {
      redirectWithError('/signup', result.reason ?? '회원가입을 완료할 수 없습니다.')
    }

    redirect('/login?message=회원가입이 완료되었습니다. 로그인해 주세요.')
  }

  if (!hasSupabasePublicConfig()) {
    const result = await createLocalUser({ name, email, gender, birthDate, password })
    if (!result.ok) {
      redirectWithError('/signup', result.reason ?? '회원가입을 완료할 수 없습니다.')
    }

    redirect('/login?message=회원가입이 완료되었습니다. 로그인해 주세요.')
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        gender,
        birthDate,
      },
    },
  })

  if (error) {
    redirectWithError('/signup', '회원가입을 완료할 수 없습니다. 입력 정보를 확인해 주세요.')
  }

  redirect('/login?message=회원가입이 완료되었습니다. 로그인해 주세요.')
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete(LOCAL_USER_EMAIL_COOKIE)
  redirect('/login?message=로그아웃되었습니다.')
}
