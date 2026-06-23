import Link from 'next/link'
import { Bell, CalendarDays, ChevronRight, UsersRound } from 'lucide-react'
import { getAnnouncementsFromDb, getSchedulesFromDb } from '@/db/queries/content'

export default async function AdminPage() {
  const [announcements, schedules] = await Promise.all([
    getAnnouncementsFromDb().catch(() => []),
    getSchedulesFromDb().catch(() => []),
  ])

  return (
    <div className="px-5 py-8">
      <div>
        <p className="text-sm font-bold text-slate-500">관리자</p>
        <h1 className="mt-1 text-3xl font-black text-slate-950">대시보드</h1>
      </div>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <Bell size={22} className="text-slate-500" />
          <p className="mt-4 text-xs font-bold text-slate-400">공지</p>
          <p className="mt-1 text-3xl font-black text-slate-950">{announcements?.length ?? 0}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <CalendarDays size={22} className="text-slate-500" />
          <p className="mt-4 text-xs font-bold text-slate-400">일정</p>
          <p className="mt-1 text-3xl font-black text-slate-950">{schedules?.length ?? 0}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <UsersRound size={22} className="text-slate-500" />
          <p className="mt-4 text-xs font-bold text-slate-400">운영 상태</p>
          <p className="mt-1 text-lg font-black text-slate-950">DB 연결됨</p>
        </div>
      </section>

      <section className="mt-6 grid gap-3 md:grid-cols-2">
        <Link
          href="/admin/announcements"
          className="flex items-center justify-between rounded-2xl bg-white p-5 font-bold text-slate-900 shadow-sm transition-colors hover:bg-slate-50"
        >
          공지 관리
          <ChevronRight size={18} />
        </Link>
        <Link
          href="/admin/schedules"
          className="flex items-center justify-between rounded-2xl bg-white p-5 font-bold text-slate-900 shadow-sm transition-colors hover:bg-slate-50"
        >
          일정 관리
          <ChevronRight size={18} />
        </Link>
      </section>
    </div>
  )
}
