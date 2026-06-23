import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CalendarDays, Clock, MapPin, Tag, UsersRound } from 'lucide-react'
import { getScheduleByIdFromDb, getSchedulesFromDb } from '@/db/queries/content'
import { retreatSchedules } from '@/lib/schedule-data'
import type { Schedule, ScheduleCategory } from '@/lib/types'
import { fallbackSchedules, toSchedule } from '@/lib/schedule-view'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ id: string }>
}

const categoryLabels: Record<ScheduleCategory, string> = {
  travel: '이동',
  meal: '식사',
  orientation: '안내',
  activity: '활동',
  sharing: '나눔',
  worship: '예배',
  lecture: '강의',
  closing: '마무리',
  free: '자유',
}

const categoryTone: Record<ScheduleCategory, string> = {
  travel: 'bg-slate-100 text-slate-700',
  meal: 'bg-amber-100 text-amber-700',
  orientation: 'bg-slate-200 text-slate-700',
  activity: 'bg-emerald-100 text-emerald-700',
  sharing: 'bg-sky-100 text-sky-700',
  worship: 'bg-lime-100 text-lime-700',
  lecture: 'bg-blue-100 text-blue-700',
  closing: 'bg-violet-100 text-violet-700',
  free: 'bg-green-100 text-green-700',
}

const audienceLabels: Record<Schedule['audience'], string> = {
  all: '전체',
  초등부: '초등부',
  날자: '날자',
  청장년: '청장년',
}

const defaultDetails: Record<ScheduleCategory, string> = {
  travel: '정해진 시간에 늦지 않게 모이고, 이동 중 안내에 따라 함께 움직입니다.',
  meal: '식사 장소와 배식 안내를 확인하고, 조별 또는 방별 안내에 따라 이동합니다.',
  orientation: '수련회 진행 방식과 이후 일정에 필요한 안내를 확인하는 시간입니다.',
  activity: '함께 참여하는 프로그램입니다. 편한 복장과 필요한 개인 물품을 미리 챙겨 주세요.',
  sharing: '조원들과 생각을 나누고 서로를 더 알아가는 시간입니다.',
  worship: '찬양과 말씀, 기도로 함께 예배하는 시간입니다.',
  lecture: '선택식 강의 또는 배움 프로그램입니다. 현장 안내에 따라 강의 장소로 이동합니다.',
  closing: '수련회를 정리하고 함께 마무리하는 시간입니다.',
  free: '개인 정비와 다음 일정을 준비하는 시간입니다.',
}

async function getSchedule(id: string) {
  const dbSchedule = await getScheduleByIdFromDb(id).catch(() => null)
  if (dbSchedule) return dbSchedule

  const localSchedule = retreatSchedules.find((schedule) => schedule.id === id)
  return localSchedule ? toSchedule(localSchedule) : null
}

async function getSameDaySchedules(day: number) {
  const dbSchedules = await getSchedulesFromDb().catch(() => null)
  const schedules = dbSchedules?.length ? dbSchedules : fallbackSchedules

  return schedules.filter((schedule) => schedule.day === day)
}

export default async function ScheduleDetailPage({ params }: Props) {
  const { id } = await params
  const schedule = await getSchedule(id)

  if (!schedule) {
    notFound()
  }

  const sameDaySchedules = await getSameDaySchedules(schedule.day)
  const tone = categoryTone[schedule.category]
  const detail = schedule.description ?? defaultDetails[schedule.category]

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      <header className="bg-gradient-to-br from-slate-700 to-zinc-900 px-5 pt-12 pb-8 text-white">
        <Link
          href="/schedule"
          className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-slate-100 transition-colors hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/60"
        >
          <ArrowLeft size={15} />
          전체 일정
        </Link>
        <p className="mt-5 text-sm font-semibold text-slate-300">{schedule.day}일차</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">{schedule.title}</h1>
        <p className="mt-3 text-sm font-semibold text-slate-200">
          {schedule.start_time} - {schedule.end_time ?? schedule.start_time}
        </p>
      </header>

      <section className="-mt-4 space-y-4 rounded-t-3xl bg-slate-50 px-4 pt-5">
        <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-slate-100 px-4 py-4">
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${tone}`}>
              {categoryLabels[schedule.category]}
            </span>
            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-600">{detail}</p>
          </div>

          <dl className="grid grid-cols-2 divide-x divide-y divide-slate-100">
            <div className="px-4 py-4">
              <dt className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <Clock size={13} />
                시간
              </dt>
              <dd className="mt-1 text-sm font-black text-slate-900">
                {schedule.start_time} - {schedule.end_time ?? schedule.start_time}
              </dd>
            </div>
            <div className="px-4 py-4">
              <dt className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <CalendarDays size={13} />
                일차
              </dt>
              <dd className="mt-1 text-sm font-black text-slate-900">{schedule.day}일차</dd>
            </div>
            <div className="px-4 py-4">
              <dt className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <UsersRound size={13} />
                대상
              </dt>
              <dd className="mt-1 text-sm font-black text-slate-900">{audienceLabels[schedule.audience]}</dd>
            </div>
            <div className="px-4 py-4">
              <dt className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <MapPin size={13} />
                장소
              </dt>
              <dd className="mt-1 text-sm font-black text-slate-900">{schedule.location ?? '현장 안내'}</dd>
            </div>
          </dl>
        </article>

        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <Tag size={16} className="text-slate-500" />
            <h2 className="font-black text-slate-900">{schedule.day}일차 다른 일정</h2>
          </div>

          <ol className="space-y-2">
            {sameDaySchedules.map((item) => {
              const isCurrent = item.id === schedule.id

              return (
                <li key={item.id}>
                  <Link
                    href={`/schedule/${item.id}`}
                    className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 ${
                      isCurrent ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate font-bold">{item.title}</span>
                    <span className={`shrink-0 text-xs font-semibold ${isCurrent ? 'text-slate-200' : 'text-slate-400'}`}>
                      {item.start_time}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </section>
      </section>
    </main>
  )
}
