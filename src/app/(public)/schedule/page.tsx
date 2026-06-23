import Link from 'next/link'
import { BookOpen, Bus, CalendarDays, Coffee, HeartHandshake, Mic2, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { getSchedulesFromDb } from '@/db/queries/content'
import { dayLabels, fallbackScheduleEvents, scheduleDays, toScheduleEvent, type ScheduleDay, type ScheduleEvent } from '@/lib/schedule-view'

export const dynamic = 'force-dynamic'

const categoryStyles: Record<
  ScheduleEvent['category'],
  {
    label: string
    icon: LucideIcon
    badge: string
    rail: string
    surface: string
  }
> = {
  travel: {
    label: '이동',
    icon: Bus,
    badge: 'bg-slate-100 text-slate-600',
    rail: 'bg-slate-300',
    surface: 'bg-white',
  },
  meal: {
    label: '식사',
    icon: Coffee,
    badge: 'bg-amber-100 text-amber-700',
    rail: 'bg-amber-300',
    surface: 'bg-amber-50',
  },
  orientation: {
    label: '안내',
    icon: CalendarDays,
    badge: 'bg-slate-200 text-slate-700',
    rail: 'bg-slate-300',
    surface: 'bg-slate-100',
  },
  activity: {
    label: '활동',
    icon: Users,
    badge: 'bg-emerald-100 text-emerald-700',
    rail: 'bg-emerald-300',
    surface: 'bg-emerald-50',
  },
  sharing: {
    label: '나눔',
    icon: HeartHandshake,
    badge: 'bg-sky-100 text-sky-700',
    rail: 'bg-sky-300',
    surface: 'bg-sky-50',
  },
  worship: {
    label: '예배',
    icon: Mic2,
    badge: 'bg-lime-100 text-lime-700',
    rail: 'bg-lime-300',
    surface: 'bg-lime-50',
  },
  lecture: {
    label: '강의',
    icon: BookOpen,
    badge: 'bg-blue-100 text-blue-700',
    rail: 'bg-blue-300',
    surface: 'bg-blue-50',
  },
  closing: {
    label: '마무리',
    icon: CalendarDays,
    badge: 'bg-violet-100 text-violet-700',
    rail: 'bg-violet-300',
    surface: 'bg-violet-50',
  },
}

function getDayEvents(day: ScheduleDay, sourceEvents: ScheduleEvent[]) {
  return sourceEvents.filter((event) => event.day === day)
}

function getMainEvents(day: ScheduleDay, sourceEvents: ScheduleEvent[]) {
  return getDayEvents(day, sourceEvents).filter((event) => !['meal', 'worship'].includes(event.category)).slice(0, 3)
}

export default async function SchedulePage() {
  const dbSchedules = await getSchedulesFromDb().catch(() => null)
  const activeEvents = dbSchedules?.length ? dbSchedules.map(toScheduleEvent) : fallbackScheduleEvents

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      <header className="bg-gradient-to-br from-slate-700 to-zinc-900 px-5 pt-12 pb-7 text-white">
        <div className="flex items-center gap-2 text-slate-200">
          <CalendarDays size={18} />
          <p className="text-sm font-semibold">2026 전교인 수련회</p>
        </div>
        <h1 className="mt-2 text-3xl font-black tracking-tight">전체 일정</h1>
      </header>

      <section className="-mt-4 rounded-t-3xl bg-slate-50 px-4 pt-5">
        <div className="flex gap-2 overflow-x-auto pb-3">
          {scheduleDays.map((day) => (
            <a
              key={day}
              href={`#day-${day}`}
              className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
            >
              {dayLabels[day]}
            </a>
          ))}
        </div>

        <div className="space-y-5">
          {scheduleDays.map((day) => {
            const dayEvents = getDayEvents(day, activeEvents)
            const mainEvents = getMainEvents(day, activeEvents)

            return (
              <section key={day} id={`day-${day}`} className="scroll-mt-4">
                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                  <div className="border-b border-slate-100 px-4 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold uppercase text-slate-500">{dayLabels[day]}</p>
                        <h2 className="mt-1 text-xl font-black text-slate-900">
                          {dayEvents.length > 0 ? `${dayEvents[0].start} - ${dayEvents[dayEvents.length - 1].end}` : '일정 준비 중'}
                        </h2>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                        {dayEvents.length}개 일정
                      </span>
                    </div>

                    {mainEvents.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {mainEvents.map((event) => {
                          const style = categoryStyles[event.category]

                          return (
                            <span
                              key={`${event.start}-${event.title}`}
                              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${style.badge}`}
                            >
                              {event.title}
                            </span>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  {dayEvents.length === 0 ? (
                    <p className="px-4 py-8 text-center text-sm font-semibold text-slate-400">
                      아직 등록된 일정이 없어요
                    </p>
                  ) : (
                    <ol className="divide-y divide-slate-100">
                      {dayEvents.map((event) => {
                      const style = categoryStyles[event.category]
                      const Icon = style.icon

                      return (
                        <li key={event.id}>
                          <Link
                            href={`/schedule/${event.id}`}
                            className="flex gap-3 px-4 py-3.5 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-slate-500"
                          >
                          <div className="w-[68px] shrink-0 pt-0.5">
                            <p className="text-sm font-bold text-slate-800">{event.start}</p>
                            <p className="text-xs font-medium text-slate-400">{event.end}</p>
                          </div>

                          <div className={`w-1 self-stretch rounded-full ${style.rail}`} />

                          <div className={`min-w-0 flex-1 rounded-xl px-3 py-2.5 ${style.surface}`}>
                            <div className="flex items-start gap-2">
                              <span className={`rounded-lg p-1.5 ${style.badge}`}>
                                <Icon size={14} />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <h3 className="font-bold text-slate-900">{event.title}</h3>
                                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${style.badge}`}>
                                    {style.label}
                                  </span>
                                </div>
                                {event.description && (
                                  <p className="mt-1 text-sm font-medium text-slate-500">{event.description}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          </Link>
                        </li>
                      )
                    })}
                    </ol>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      </section>
    </main>
  )
}
