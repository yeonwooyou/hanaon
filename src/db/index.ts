import 'server-only'

import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

const globalForDb = globalThis as typeof globalThis & {
  hanaonPgPool?: Pool
}

export function hasDatabaseConfig() {
  return Boolean(process.env.DATABASE_URL?.trim())
}

function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured.')
  }

  globalForDb.hanaonPgPool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  return globalForDb.hanaonPgPool
}

export function getDb() {
  return drizzle(getPool(), { schema })
}
