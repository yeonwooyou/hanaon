import 'server-only'

import { eq } from 'drizzle-orm'
import { getDb, hasDatabaseConfig } from '@/db'
import { users } from '@/db/schema'
import { hashPasswordWithRandomSalt, verifyPassword } from '@/lib/auth/password'

type CreateDbUserInput = {
  name: string
  email: string
  gender: 'male' | 'female'
  birthDate: string
  password: string
}

export type DbUserProfile = {
  name: string
  email: string
  gender: 'male' | 'female'
  birthDate: string
  role: 'member' | 'admin'
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

export async function createDbUser(input: CreateDbUserInput) {
  if (!hasDatabaseConfig()) return { ok: false, reason: 'DATABASE_URL이 설정되어 있지 않습니다.' }

  const email = normalizeEmail(input.email)
  const existing = await getDb().select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1)

  if (existing.length > 0) {
    return { ok: false, reason: '이미 가입된 이메일입니다.' }
  }

  const { passwordSalt, passwordHash } = await hashPasswordWithRandomSalt(input.password)

  await getDb().insert(users).values({
    name: input.name,
    email,
    gender: input.gender,
    birthDate: input.birthDate,
    passwordSalt,
    passwordHash,
  })

  return { ok: true }
}

export async function verifyDbUser(email: string, password: string) {
  if (!hasDatabaseConfig()) return false

  const [user] = await getDb()
    .select({
      passwordSalt: users.passwordSalt,
      passwordHash: users.passwordHash,
    })
    .from(users)
    .where(eq(users.email, normalizeEmail(email)))
    .limit(1)

  if (!user) return false
  return verifyPassword(password, user.passwordSalt, user.passwordHash)
}

export async function getDbUserByEmail(email: string): Promise<DbUserProfile | null> {
  if (!hasDatabaseConfig()) return null

  const [user] = await getDb()
    .select({
      name: users.name,
      email: users.email,
      gender: users.gender,
      birthDate: users.birthDate,
      role: users.role,
    })
    .from(users)
    .where(eq(users.email, normalizeEmail(email)))
    .limit(1)

  if (!user) return null

  return {
    name: user.name,
    email: user.email,
    gender: user.gender,
    birthDate: user.birthDate,
    role: user.role,
  }
}
