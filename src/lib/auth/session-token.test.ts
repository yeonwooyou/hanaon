import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import {
  createSessionToken,
  SESSION_COOKIE_MAX_AGE_SECONDS,
  verifySessionToken,
} from './session-token'

const TEST_NOW = Date.UTC(2026, 0, 1)

function encodePayload(payload: object) {
  return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
}

beforeEach(() => {
  process.env.AUTH_SECRET = 'test-session-secret'
})

test('returns the email from a valid signed session token', async () => {
  const token = await createSessionToken('USER@example.com', TEST_NOW)

  const email = await verifySessionToken(token, TEST_NOW)

  assert.equal(email, 'user@example.com')
})

test('rejects a session token when the payload is modified', async () => {
  const token = await createSessionToken('member@example.com', TEST_NOW)
  const [, signature] = token.split('.')
  const forgedPayload = encodePayload({
    email: 'demo@hanaon.local',
    exp: TEST_NOW + SESSION_COOKIE_MAX_AGE_SECONDS * 1000,
  })

  const email = await verifySessionToken(`${forgedPayload}.${signature}`, TEST_NOW)

  assert.equal(email, null)
})

test('rejects an expired session token', async () => {
  const token = await createSessionToken('member@example.com', TEST_NOW)

  const email = await verifySessionToken(token, TEST_NOW + SESSION_COOKIE_MAX_AGE_SECONDS * 1000 + 1)

  assert.equal(email, null)
})
