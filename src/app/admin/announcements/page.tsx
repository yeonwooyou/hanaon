import { Bell, Pin, Trash2 } from 'lucide-react'
import { getAnnouncementsFromDb } from '@/db/queries/content'
import { createAnnouncement, deleteAnnouncement, updateAnnouncement } from '@/lib/admin/actions'
import type { Announcement, Audience } from '@/lib/types'

type Props = {
  searchParams: Promise<{ message?: string }>
}

const audiences: Array<{ value: Audience; label: string }> = [
  { value: 'all', label: '전체' },
  { value: '초등부', label: '초등부' },
  { value: '날자', label: '날자' },
  { value: '청장년', label: '청장년' },
]

function AudienceSelect({ defaultValue }: { defaultValue?: Audience }) {
  return (
    <select
      name="audience"
      defaultValue={defaultValue ?? 'all'}
      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-slate-500"
    >
      {audiences.map((audience) => (
        <option key={audience.value} value={audience.value}>
          {audience.label}
        </option>
      ))}
    </select>
  )
}

function AnnouncementEditForm({ announcement }: { announcement: Announcement }) {
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm">
      <form action={updateAnnouncement} className="space-y-3">
        <input type="hidden" name="id" value={announcement.id} />
        <div className="flex flex-wrap items-center gap-2">
          <AudienceSelect defaultValue={announcement.audience} />
          <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm font-bold text-slate-700">
            <input name="isPinned" type="checkbox" defaultChecked={announcement.is_pinned} className="size-4 accent-slate-800" />
            고정
          </label>
        </div>
        <input
          name="title"
          defaultValue={announcement.title}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-slate-500"
          required
          maxLength={160}
        />
        <textarea
          name="content"
          defaultValue={announcement.content}
          className="min-h-28 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm leading-6 text-slate-700 outline-none focus:ring-2 focus:ring-slate-500"
          required
        />
        <div className="flex justify-end gap-2">
          <button type="submit" className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-black text-white">
            저장
          </button>
        </div>
      </form>
      <form action={deleteAnnouncement} className="mt-2 flex justify-end">
        <input type="hidden" name="id" value={announcement.id} />
        <button type="submit" className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-bold text-rose-600 hover:bg-rose-50">
          <Trash2 size={15} />
          삭제
        </button>
      </form>
    </article>
  )
}

export default async function AdminAnnouncementsPage({ searchParams }: Props) {
  const { message } = await searchParams
  const announcements = (await getAnnouncementsFromDb().catch(() => null)) ?? []

  return (
    <div className="px-5 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-slate-500">관리자</p>
          <h1 className="mt-1 text-3xl font-black text-slate-950">공지 관리</h1>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-slate-500 shadow-sm">
          {announcements.length}개
        </span>
      </div>

      {message && <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">{message}</p>}

      <section className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <Bell size={18} className="text-slate-500" />
          <h2 className="font-black text-slate-900">새 공지</h2>
        </div>
        <form action={createAnnouncement} className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <AudienceSelect />
            <label className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm font-bold text-slate-700">
              <input name="isPinned" type="checkbox" className="size-4 accent-slate-800" />
              고정
            </label>
          </div>
          <input
            name="title"
            placeholder="제목"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-slate-500"
            required
            maxLength={160}
          />
          <textarea
            name="content"
            placeholder="공지 내용"
            className="min-h-28 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm leading-6 text-slate-700 outline-none focus:ring-2 focus:ring-slate-500"
            required
          />
          <button type="submit" className="rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-black text-white">
            공지 등록
          </button>
        </form>
      </section>

      <section className="mt-6 space-y-3">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="relative">
            {announcement.is_pinned && (
              <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                <Pin size={11} />
                고정
              </span>
            )}
            <AnnouncementEditForm announcement={announcement} />
          </div>
        ))}
      </section>
    </div>
  )
}
