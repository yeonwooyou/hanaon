import { sql } from 'drizzle-orm'
import { NextResponse } from 'next/server'

import { getDb, hasDatabaseConfig } from '@/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (!hasDatabaseConfig()) {
    return NextResponse.json(
      { ok: false, database: 'missing_config' },
      { status: 503 },
    )
  }

  try {
    await getDb().execute(sql`select 1`)

    return NextResponse.json({
      ok: true,
      database: 'reachable',
    })
  } catch {
    return NextResponse.json(
      { ok: false, database: 'unreachable' },
      { status: 503 },
    )
  }
}
