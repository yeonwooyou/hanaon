import { asc, desc, eq } from 'drizzle-orm'
import { getDb, hasDatabaseConfig } from '@/db'
import { announcements, schedules } from '@/db/schema'
import type { Announcement, Schedule } from '@/lib/types'

function toTime(value: string) {
  return value.slice(0, 5)
}

export async function getSchedulesFromDb(): Promise<Schedule[] | null> {
  if (!hasDatabaseConfig()) return null

  const rows = await getDb().select().from(schedules).orderBy(asc(schedules.day), asc(schedules.startTime))

  return rows.map((row) => ({
    id: row.id,
    day: row.day,
    start_time: toTime(row.startTime),
    end_time: toTime(row.endTime),
    title: row.title,
    description: row.description,
    location: row.location,
    audience: row.audience,
    category: row.category,
  }))
}

export async function getScheduleByIdFromDb(id: string): Promise<Schedule | null> {
  if (!hasDatabaseConfig()) return null

  const [row] = await getDb().select().from(schedules).where(eq(schedules.id, id)).limit(1)
  if (!row) return null

  return {
    id: row.id,
    day: row.day,
    start_time: toTime(row.startTime),
    end_time: toTime(row.endTime),
    title: row.title,
    description: row.description,
    location: row.location,
    audience: row.audience,
    category: row.category,
  }
}

export async function getAnnouncementsFromDb(limit?: number): Promise<Announcement[] | null> {
  if (!hasDatabaseConfig()) return null

  const query = getDb()
    .select()
    .from(announcements)
    .orderBy(desc(announcements.isPinned), desc(announcements.createdAt))

  const rows = typeof limit === 'number' ? await query.limit(limit) : await query

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    content: row.content,
    audience: row.audience,
    is_pinned: row.isPinned,
    created_at: row.createdAt.toISOString(),
  }))
}
