import type { Schedule, ScheduleCategory } from '@/lib/types'
import { retreatSchedules } from '@/lib/schedule-data'

export type ScheduleDay = 1 | 2 | 3 | 4

export type ScheduleEvent = {
  id: string
  day: ScheduleDay
  start: string
  end: string
  title: string
  description?: string
  category: Exclude<ScheduleCategory, 'free'>
}

export const dayLabels: Record<ScheduleDay, string> = {
  1: '1일차',
  2: '2일차',
  3: '3일차',
  4: '4일차',
}

export const scheduleDays = [1, 2, 3, 4] as const

export function normalizeScheduleCategory(category: ScheduleCategory): ScheduleEvent['category'] {
  return category === 'free' ? 'activity' : category
}

export function toScheduleEvent(schedule: Schedule): ScheduleEvent {
  return {
    id: schedule.id,
    day: schedule.day as ScheduleDay,
    start: schedule.start_time,
    end: schedule.end_time ?? schedule.start_time,
    title: schedule.title,
    description: schedule.description ?? undefined,
    category: normalizeScheduleCategory(schedule.category),
  }
}

export function toSchedule(schedule: (typeof retreatSchedules)[number]): Schedule {
  return {
    id: schedule.id,
    day: schedule.day,
    start_time: schedule.start_time,
    end_time: schedule.end_time,
    title: schedule.title,
    description: schedule.description,
    location: schedule.location,
    audience: schedule.audience,
    category: schedule.category,
  }
}

export const fallbackSchedules = retreatSchedules.map(toSchedule)
export const fallbackScheduleEvents = fallbackSchedules.map(toScheduleEvent)
