import { CalendarDays } from 'lucide-react'
import { getSchedulesFromDb } from '@/db/queries/content'
import { updateSchedule } from '@/lib/admin/actions'
import type { Audience, Schedule, ScheduleCategory } from '@/lib/types'

type Props = {
  searchParams: Promise<{ message?: string }>
}

const audiences: Array<{ value: Audience; label: string }> = [
  { value: 'all', label: '전체' },
  { value: '초등부', label: '초등부' },
  { value: '날자', label: '날자' },
  { value: '청장년', label: '청장년' },
]

const categories: Array<{ value: Exclude<ScheduleCategory, 'free'>; label: string }> = [
  { value: 'travel', label: '이동' },
  { value: 'meal', label: '식사' },
  { value: 'orientation', label: '안내' },
  { value: 'activity', label: '활동' },
  { value: 'sharing', label: '나눔' },
  { value: 'worship', label: '예배' },
  { value: 'lecture', label: '강의' },
  { value: 'closing', label: '마무리' },
]

function ScheduleForm({ schedule }: { schedule: Schedule }) {
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm">
      <form action={updateSchedule} className="grid gap-3">
        <input type="hidden" name="id" value={schedule.id} />
        <div className="grid gap-2 md:grid-cols-[80px_110px_110px_1fr]">
          <input
            name="day"
            type="number"
            min={1}
            max={4}
            defaultValue={schedule.day}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-slate-500"
            required
          />
          <input
            name="startTime"
            type="time"
            defaultValue={schedule.start_time}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-slate-500"
            required
          />
          <input
            name="endTime"
            type="time"
            defaultValue={schedule.end_time ?? schedule.start_time}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-slate-500"
            required
          />
          <input
            name="title"
            defaultValue={schedule.title}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-slate-500"
            required
            maxLength={160}
          />
        </div>

        <div className="grid gap-2 md:grid-cols-3">
          <select
            name="audience"
            defaultValue={schedule.audience}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-slate-500"
          >
            {audiences.map((audience) => (
              <option key={audience.value} value={audience.value}>
                {audience.label}
              </option>
            ))}
          </select>
          <select
            name="category"
            defaultValue={schedule.category === 'free' ? 'activity' : schedule.category}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-slate-500"
          >
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
          <input
            name="location"
            defaultValue={schedule.location ?? ''}
            placeholder="장소"
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-slate-500"
          />
        </div>

        <textarea
          name="description"
          defaultValue={schedule.description ?? ''}
          placeholder="상세 설명"
          className="min-h-24 rounded-xl border border-slate-200 px-3 py-2 text-sm leading-6 text-slate-700 outline-none focus:ring-2 focus:ring-slate-500"
        />

        <div className="flex justify-end">
          <button type="submit" className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-black text-white">
            저장
          </button>
        </div>
      </form>
    </article>
  )
}

export default async function AdminSchedulesPage({ searchParams }: Props) {
  const { message } = await searchParams
  const schedules = ((await getSchedulesFromDb().catch(() => null)) ?? []).sort((a, b) => {
    if (a.day !== b.day) return a.day - b.day
    return a.start_time.localeCompare(b.start_time)
  })

  return (
    <div className="px-5 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-slate-500">관리자</p>
          <h1 className="mt-1 text-3xl font-black text-slate-950">일정 관리</h1>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-slate-500 shadow-sm">
          {schedules.length}개
        </span>
      </div>

      {message && <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">{message}</p>}

      <section className="mt-6 space-y-3">
        <div className="flex items-center gap-2 px-1">
          <CalendarDays size={18} className="text-slate-500" />
          <h2 className="font-black text-slate-900">전체 일정</h2>
        </div>
        {schedules.map((schedule) => (
          <ScheduleForm key={schedule.id} schedule={schedule} />
        ))}
      </section>
    </div>
  )
}
