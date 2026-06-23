import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'crypto'
import { promisify } from 'util'

const scrypt = promisify(scryptCallback)
const KEY_LENGTH = 64

export async function hashPassword(password: string, salt: string) {
  const derivedKey = (await scrypt(password, salt, KEY_LENGTH)) as Buffer
  return derivedKey.toString('hex')
}

export async function hashPasswordWithRandomSalt(password: string) {
  const passwordSalt = randomBytes(16).toString('hex')
  const passwordHash = await hashPassword(password, passwordSalt)

  return { passwordSalt, passwordHash }
}

export async function verifyPassword(password: string, passwordSalt: string, savedPasswordHash: string) {
  const passwordHash = await hashPassword(password, passwordSalt)
  const saved = Buffer.from(savedPasswordHash, 'hex')
  const incoming = Buffer.from(passwordHash, 'hex')

  return saved.length === incoming.length && timingSafeEqual(saved, incoming)
}
