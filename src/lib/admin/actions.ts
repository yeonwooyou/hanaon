'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { eq } from 'drizzle-orm'
import { getDb } from '@/db'
import { announcements, schedules } from '@/db/schema'
import { requireAdminUser } from '@/lib/auth/session'
import type { Audience, ScheduleCategory } from '@/lib/types'

const audiences = new Set<Audience>(['all', '초등부', '날자', '청장년'])
const scheduleCategories = new Set<Exclude<ScheduleCategory, 'free'>>([
  'travel',
  'meal',
  'orientation',
  'activity',
  'sharing',
  'worship',
  'lecture',
  'closing',
])

function getFormValue(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function getRequiredValue(formData: FormData, key: string, label: string) {
  const value = getFormValue(formData, key)
  if (!value) {
    throw new Error(`${label}을 입력해 주세요.`)
  }

  return value
}

function getAudience(formData: FormData) {
  const audience = getRequiredValue(formData, 'audience', '대상')
  if (!audiences.has(audience as Audience)) {
    throw new Error('대상 값이 올바르지 않습니다.')
  }

  return audience as Audience
}

function getScheduleCategory(formData: FormData) {
  const category = getRequiredValue(formData, 'category', '분류')
  if (!scheduleCategories.has(category as Exclude<ScheduleCategory, 'free'>)) {
    throw new Error('분류 값이 올바르지 않습니다.')
  }

  return category as Exclude<ScheduleCategory, 'free'>
}

function getBoolean(formData: FormData, key: string) {
  return formData.get(key) === 'on'
}

function getOptionalValue(formData: FormData, key: string) {
  const value = getFormValue(formData, key)
  return value || null
}

function getDay(formData: FormData) {
  const day = Number(getRequiredValue(formData, 'day', '일차'))
  if (!Number.isInteger(day) || day < 1 || day > 4) {
    throw new Error('일차는 1부터 4까지 입력해 주세요.')
  }

  return day
}

function getTime(formData: FormData, key: string, label: string) {
  const value = getRequiredValue(formData, key, label)
  if (!/^\d{2}:\d{2}$/.test(value)) {
    throw new Error(`${label} 형식이 올바르지 않습니다.`)
  }

  return value
}

export async function createAnnouncement(formData: FormData) {
  await requireAdminUser()

  const title = getRequiredValue(formData, 'title', '제목')
  const content = getRequiredValue(formData, 'content', '내용')

  await getDb().insert(announcements).values({
    title,
    content,
    audience: getAudience(formData),
    isPinned: getBoolean(formData, 'isPinned'),
  })

  revalidatePath('/announcements')
  revalidatePath('/admin/announcements')
  redirect('/admin/announcements?message=공지 등록 완료')
}

export async function updateAnnouncement(formData: FormData) {
  await requireAdminUser()

  const id = getRequiredValue(formData, 'id', '공지 ID')
  const title = getRequiredValue(formData, 'title', '제목')
  const content = getRequiredValue(formData, 'content', '내용')

  await getDb()
    .update(announcements)
    .set({
      title,
      content,
      audience: getAudience(formData),
      isPinned: getBoolean(formData, 'isPinned'),
      updatedAt: new Date(),
    })
    .where(eq(announcements.id, id))

  revalidatePath('/announcements')
  revalidatePath('/admin/announcements')
  redirect('/admin/announcements?message=공지 수정 완료')
}

export async function deleteAnnouncement(formData: FormData) {
  await requireAdminUser()

  const id = getRequiredValue(formData, 'id', '공지 ID')
  await getDb().delete(announcements).where(eq(announcements.id, id))

  revalidatePath('/announcements')
  revalidatePath('/admin/announcements')
  redirect('/admin/announcements?message=공지 삭제 완료')
}

export async function updateSchedule(formData: FormData) {
  await requireAdminUser()

  const id = getRequiredValue(formData, 'id', '일정 ID')
  const day = getDay(formData)
  const startTime = getTime(formData, 'startTime', '시작 시간')
  const endTime = getTime(formData, 'endTime', '종료 시간')

  await getDb()
    .update(schedules)
    .set({
      day,
      startTime,
      endTime,
      title: getRequiredValue(formData, 'title', '제목'),
      description: getOptionalValue(formData, 'description'),
      location: getOptionalValue(formData, 'location'),
      audience: getAudience(formData),
      category: getScheduleCategory(formData),
      updatedAt: new Date(),
    })
    .where(eq(schedules.id, id))

  revalidatePath('/schedule')
  revalidatePath(`/schedule/${id}`)
  revalidatePath('/admin/schedules')
  redirect('/admin/schedules?message=일정 수정 완료')
}
