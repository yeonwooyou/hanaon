import { mkdir, readFile, writeFile } from 'fs/promises'
import path from 'path'
import { hashPasswordWithRandomSalt, verifyPassword } from '@/lib/auth/password'

type LocalUser = {
  createdAt: string
  name: string
  email: string
  gender: string
  birthDate: string
  passwordSalt: string
  passwordHash: string
}

export type LocalUserProfile = Pick<LocalUser, 'name' | 'email' | 'gender' | 'birthDate'>

type CreateLocalUserInput = {
  name: string
  email: string
  gender: string
  birthDate: string
  password: string
}

const DATA_DIR = path.join(process.cwd(), 'data')
const USERS_PATH = path.join(DATA_DIR, 'local-users.csv')
const CSV_HEADER = 'createdAt,name,email,gender,birthDate,passwordSalt,passwordHash\n'

function escapeCsv(value: string) {
  if (!/[",\n]/.test(value)) return value
  return `"${value.replaceAll('"', '""')}"`
}

function parseCsvLine(line: string) {
  const values: string[] = []
  let current = ''
  let isQuoted = false

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index]
    const next = line[index + 1]

    if (char === '"' && isQuoted && next === '"') {
      current += '"'
      index += 1
    } else if (char === '"') {
      isQuoted = !isQuoted
    } else if (char === ',' && !isQuoted) {
      values.push(current)
      current = ''
    } else {
      current += char
    }
  }

  values.push(current)
  return values
}

async function ensureUsersFile() {
  await mkdir(DATA_DIR, { recursive: true })

  try {
    await readFile(USERS_PATH, 'utf8')
  } catch {
    await writeFile(USERS_PATH, CSV_HEADER, 'utf8')
  }
}

async function readUsers() {
  await ensureUsersFile()
  const content = await readFile(USERS_PATH, 'utf8')
  const lines = content.split(/\r?\n/).filter(Boolean).slice(1)

  return lines.map((line) => {
    const [createdAt, name, email, gender, birthDate, passwordSalt, passwordHash] = parseCsvLine(line)
    return { createdAt, name, email, gender, birthDate, passwordSalt, passwordHash }
  })
}

async function writeUsers(users: LocalUser[]) {
  const lines = users.map((user) =>
    [
      user.createdAt,
      user.name,
      user.email,
      user.gender,
      user.birthDate,
      user.passwordSalt,
      user.passwordHash,
    ]
      .map(escapeCsv)
      .join(',')
  )

  await mkdir(DATA_DIR, { recursive: true })
  await writeFile(USERS_PATH, `${CSV_HEADER}${lines.join('\n')}${lines.length ? '\n' : ''}`, 'utf8')
}

export async function createLocalUser(input: CreateLocalUserInput) {
  const users = await readUsers()
  const normalizedEmail = input.email.toLowerCase()
  const exists = users.some((user) => user.email.toLowerCase() === normalizedEmail)

  if (exists) {
    return { ok: false, reason: '이미 가입된 이메일입니다.' }
  }

  const { passwordSalt, passwordHash } = await hashPasswordWithRandomSalt(input.password)
  const user: LocalUser = {
    createdAt: new Date().toISOString(),
    name: input.name,
    email: normalizedEmail,
    gender: input.gender,
    birthDate: input.birthDate,
    passwordSalt,
    passwordHash,
  }

  await writeUsers([...users, user])
  return { ok: true }
}

export async function verifyLocalUser(email: string, password: string) {
  const users = await readUsers()
  const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase())
  if (!user) return false

  return verifyPassword(password, user.passwordSalt, user.passwordHash)
}

export async function getLocalUserByEmail(email: string): Promise<LocalUserProfile | null> {
  const users = await readUsers()
  const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase())
  if (!user) return null

  return {
    name: user.name,
    email: user.email,
    gender: user.gender,
    birthDate: user.birthDate,
  }
}
