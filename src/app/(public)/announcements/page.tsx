import { Bell, Inbox, Pin, UsersRound } from 'lucide-react'
import type { Announcement } from '@/lib/types'
import { defaultAnnouncements } from '@/lib/schedule-data'
import { getAnnouncementsFromDb } from '@/db/queries/content'

export const dynamic = 'force-dynamic'

const audienceLabels: Record<Announcement['audience'], string> = {
  all: '전체',
  초등부: '초등부',
  날자: '날자',
  청장년: '청장년',
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

async function getAnnouncements() {
  const dbAnnouncements = await getAnnouncementsFromDb().catch(() => null)
  return dbAnnouncements?.length ? dbAnnouncements : defaultAnnouncements
}

export default async function AnnouncementsPage() {
  const announcements = await getAnnouncements()
  const pinnedCount = announcements.filter((announcement) => announcement.is_pinned).length

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      <header className="bg-gradient-to-br from-slate-700 to-zinc-900 px-5 pt-12 pb-7 text-white">
        <div className="flex items-center gap-2 text-slate-200">
          <Bell size={18} />
          <p className="text-sm font-semibold">2026 전교인 수련회</p>
        </div>
        <h1 className="mt-2 text-3xl font-black tracking-tight">공지사항</h1>
      </header>

      <section className="-mt-4 rounded-t-3xl bg-slate-50 px-4 pt-5">
        <div className="mb-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-slate-400">전체 공지</p>
            <p className="mt-1 text-2xl font-black text-slate-900">{announcements.length}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 p-4 shadow-sm">
            <p className="text-xs font-semibold text-slate-400">고정 공지</p>
            <p className="mt-1 text-2xl font-black text-slate-800">{pinnedCount}</p>
          </div>
        </div>

        {announcements.length === 0 ? (
          <div className="rounded-2xl bg-white px-5 py-12 text-center shadow-sm">
            <Inbox size={42} className="mx-auto text-slate-300" />
            <p className="mt-4 font-bold text-slate-700">아직 공지가 없어요</p>
            <p className="mt-1 text-sm text-slate-400">새 공지가 올라오면 여기에서 확인할 수 있어요</p>
          </div>
        ) : (
          <ol className="space-y-3">
            {announcements.map((announcement) => (
              <li key={announcement.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {announcement.is_pinned && <div className="h-1.5 bg-slate-700" />}
                <article className="p-4">
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 rounded-xl p-2 ${
                        announcement.is_pinned ? 'bg-slate-200 text-slate-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {announcement.is_pinned ? <Pin size={16} /> : <Bell size={16} />}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {announcement.is_pinned && (
                          <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                            고정
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                          <UsersRound size={11} />
                          {audienceLabels[announcement.audience]}
                        </span>
                      </div>

                      <h2 className="mt-2 text-base font-black leading-snug text-slate-900">{announcement.title}</h2>
                      <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">{announcement.content}</p>
                      <p className="mt-3 text-xs font-medium text-slate-400">{formatDate(announcement.created_at)}</p>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  )
}
