const HMAC_ALGORITHM = 'HMAC'
const HMAC_HASH = 'SHA-256'
const TOKEN_PARTS = 2
const MILLISECONDS_PER_SECOND = 1000

const textEncoder = new TextEncoder()
const textDecoder = new TextDecoder()

export const SESSION_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30

type SessionPayload = {
  email: string
  exp: number
}

function getSessionSecret() {
  const secret = process.env.AUTH_SECRET?.trim() || process.env.SESSION_SECRET?.trim()
  if (secret) return secret

  throw new Error('AUTH_SECRET is required.')
}

function encodeBase64Url(value: string | Uint8Array) {
  const bytes = typeof value === 'string' ? textEncoder.encode(value) : value
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('')

  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/u, '')
}

function decodeBase64Url(value: string) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/')
  const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
  const binary = atob(paddedBase64)

  return Uint8Array.from(binary, (char) => char.charCodeAt(0))
}

function isSessionPayload(value: unknown): value is SessionPayload {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as SessionPayload).email === 'string' &&
    Number.isFinite((value as SessionPayload).exp)
  )
}

async function getSigningKey() {
  return crypto.subtle.importKey(
    'raw',
    textEncoder.encode(getSessionSecret()),
    { name: HMAC_ALGORITHM, hash: HMAC_HASH },
    false,
    ['sign', 'verify']
  )
}

async function signPayload(payload: string) {
  const key = await getSigningKey()
  const signature = await crypto.subtle.sign(HMAC_ALGORITHM, key, textEncoder.encode(payload))

  return encodeBase64Url(new Uint8Array(signature))
}

async function verifySignature(payload: string, signature: string) {
  const key = await getSigningKey()

  try {
    return crypto.subtle.verify(
      HMAC_ALGORITHM,
      key,
      decodeBase64Url(signature),
      textEncoder.encode(payload)
    )
  } catch {
    return false
  }
}

function readPayload(payload: string) {
  try {
    const parsed = JSON.parse(textDecoder.decode(decodeBase64Url(payload)))
    return isSessionPayload(parsed) ? parsed : null
  } catch {
    return null
  }
}

export async function createSessionToken(email: string, now = Date.now()) {
  const payload = encodeBase64Url(
    JSON.stringify({
      email: email.toLowerCase(),
      exp: now + SESSION_COOKIE_MAX_AGE_SECONDS * MILLISECONDS_PER_SECOND,
    })
  )
  const signature = await signPayload(payload)

  return `${payload}.${signature}`
}

export async function verifySessionToken(token: string | undefined, now = Date.now()) {
  if (!token) return null

  const parts = token.split('.')
  if (parts.length !== TOKEN_PARTS) return null

  const [payload, signature] = parts
  if (!payload || !signature) return null

  const sessionPayload = readPayload(payload)
  if (!sessionPayload || sessionPayload.exp <= now) return null

  const isValid = await verifySignature(payload, signature)
  return isValid ? sessionPayload.email.toLowerCase() : null
}
