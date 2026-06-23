import Link from 'next/link'
import BottomNav from '@/components/ui/BottomNav'
import PackingChecklist from '@/components/home/PackingChecklist'
import { ChevronRight, Pin, Clock, MapPin, Search, BedDouble, UsersRound, Phone, ShieldAlert } from 'lucide-react'
import type { Schedule } from '@/lib/types'
import { groupAssignments, roomAssignments, type GroupAssignment, type RoomAssignment } from '@/lib/assignments'
import { getCurrentUser } from '@/lib/auth/session'
import { defaultAnnouncements, retreatSchedules } from '@/lib/schedule-data'
import { getGroupAssignmentsFromDb, getRoomAssignmentsFromDb } from '@/db/queries/assignments'
import { getAnnouncementsFromDb, getSchedulesFromDb } from '@/db/queries/content'

const categoryColors: Record<string, string> = {
  travel: 'bg-slate-100 text-slate-700',
  worship: 'bg-purple-100 text-purple-700',
  meal: 'bg-orange-100 text-orange-700',
  activity: 'bg-blue-100 text-blue-700',
  orientation: 'bg-slate-100 text-slate-700',
  sharing: 'bg-sky-100 text-sky-700',
  lecture: 'bg-blue-100 text-blue-700',
  closing: 'bg-violet-100 text-violet-700',
  free: 'bg-green-100 text-green-700',
}
const categoryLabels: Record<string, string> = {
  travel: '이동',
  worship: '예배',
  meal: '식사',
  activity: '활동',
  orientation: '안내',
  sharing: '나눔',
  lecture: '강의',
  closing: '마무리',
  free: '자유',
}

const defaultDayOneSchedules = retreatSchedules.filter((schedule) => schedule.day === 1)

function getMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

function getKoreaMinutes() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date())

  const hours = Number(parts.find((part) => part.type === 'hour')?.value ?? 0)
  const minutes = Number(parts.find((part) => part.type === 'minute')?.value ?? 0)
  return hours * 60 + minutes
}

function findScheduleFocus(items: Schedule[]) {
  const now = getKoreaMinutes()
  const current = items.find((item) => {
    if (!item.end_time) return false
    return getMinutes(item.start_time) <= now && now < getMinutes(item.end_time)
  })

  if (current) {
    return { label: '지금 일정', schedule: current }
  }

  const upcoming = items.find((item) => getMinutes(item.start_time) > now)
  if (upcoming) {
    return { label: '다음 일정', schedule: upcoming }
  }

  return null
}

function getPreviewSchedules(items: Schedule[], focusedSchedule: Schedule | null) {
  const focusedIndex = focusedSchedule ? items.findIndex((item) => item.id === focusedSchedule.id) : -1
  if (focusedIndex < 0) return items.slice(0, 4)

  return items.filter((_, index) => index !== focusedIndex).slice(Math.max(0, focusedIndex), focusedIndex + 4)
}

function findRoomByName(name: string, rooms: RoomAssignment[]) {
  return rooms.find((room) => room.people.includes(name)) ?? null
}

function findGroupByName(name: string, groups: GroupAssignment[]) {
  return groups.find((group) => group.people.includes(name)) ?? null
}

function ChurchTitle() {
  return (
    <h1
      className="text-[2.35rem] font-semibold leading-tight tracking-[0.01em]"
      style={{ fontFamily: "'Apple SD Gothic Neo', 'Noto Sans KR', system-ui, sans-serif" }}
    >
      하.나.의.교회
    </h1>
  )
}

export default async function HomePage() {
  const currentUser = await getCurrentUser()
  const [dbRooms, dbGroups, dbAnnouncements, dbSchedules] = await Promise.all([
    getRoomAssignmentsFromDb().catch(() => null),
    getGroupAssignmentsFromDb().catch(() => null),
    getAnnouncementsFromDb(3).catch(() => null),
    getSchedulesFromDb().catch(() => null),
  ])

  const activeRooms = dbRooms?.length ? dbRooms : roomAssignments
  const activeGroups = dbGroups?.length ? dbGroups : groupAssignments
  const myRoom = currentUser ? findRoomByName(currentUser.name, activeRooms) : null
  const myGroup = currentUser ? findGroupByName(currentUser.name, activeGroups) : null
  const dayOneSchedules = dbSchedules?.filter((schedule) => schedule.day === 1) ?? defaultDayOneSchedules
  const visibleAnnouncements = dbAnnouncements?.length ? dbAnnouncements : defaultAnnouncements
  const scheduleFocus = findScheduleFocus(dayOneSchedules)
  const focusedSchedule = scheduleFocus?.schedule ?? null
  const previewSchedules = getPreviewSchedules(dayOneSchedules, focusedSchedule)

  return (
    <div className="flex min-h-screen flex-col">
      <div className="bg-gradient-to-br from-slate-700 to-zinc-900 px-6 pt-14 pb-10 text-white">
        <p className="mb-1 text-sm font-medium text-slate-300">2026 전교인 수련회</p>
        <ChurchTitle />
        <p className="mt-2 text-sm text-slate-300">하나님 나라와 그의 의를 구하는 교회</p>
      </div>

      <div className="-mt-4 flex-1 space-y-5 rounded-t-3xl bg-slate-50 px-4 pt-6 pb-24">
        {currentUser && (
          <section className="rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="text-xl font-black text-slate-950">{currentUser.name}님의 방/조</h2>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link href="/rooms" className="rounded-2xl bg-sky-50 p-4">
                <BedDouble size={22} className="text-sky-600" />
                <p className="mt-3 text-xs font-bold text-sky-500">방</p>
                {myRoom ? (
                  <>
                    <p className="mt-1 text-lg font-black text-sky-900">{myRoom.room}</p>
                    <p className="mt-1 text-xs font-semibold text-sky-600">
                      {myRoom.note ? `${myRoom.type} · ${myRoom.note}` : myRoom.type}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {myRoom.people.map((person) => (
                        <span
                          key={person}
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            person === currentUser.name ? 'bg-sky-600 text-white' : 'bg-white/80 text-sky-700'
                          }`}
                        >
                          {person}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="mt-1 text-lg font-black text-slate-700">미배정</p>
                    <p className="mt-1 text-xs font-semibold text-slate-400">방 배정을 확인해 주세요</p>
                  </>
                )}
              </Link>

              <Link href="/groups" className="rounded-2xl bg-violet-50 p-4">
                <UsersRound size={22} className="text-violet-600" />
                <p className="mt-3 text-xs font-bold text-violet-500">조</p>
                {myGroup ? (
                  <>
                    <p className="mt-1 text-lg font-black text-violet-900">{myGroup.group}조</p>
                    <p className="mt-1 text-xs font-semibold text-violet-600">{myGroup.division} 조편성</p>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {myGroup.people.map((person) => (
                        <span
                          key={person}
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            person === currentUser.name ? 'bg-violet-600 text-white' : 'bg-white/80 text-violet-700'
                          }`}
                        >
                          {person}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="mt-1 text-lg font-black text-slate-700">미배정</p>
                    <p className="mt-1 text-xs font-semibold text-slate-400">조 편성을 확인해 주세요</p>
                  </>
                )}
              </Link>
            </div>
          </section>
        )}

        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <h2 className="font-bold text-slate-800">공지사항</h2>
            <Link href="/announcements" className="flex items-center gap-0.5 text-xs font-medium text-slate-700">
              전체 보기 <ChevronRight size={14} />
            </Link>
          </div>
          {!visibleAnnouncements?.length ? (
            <p className="px-4 py-5 text-center text-sm text-slate-400">아직 공지가 없어요</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {visibleAnnouncements.map((announcement) => (
                <li key={announcement.id} className="px-4 py-3">
                  <div className="flex items-start gap-2">
                    {announcement.is_pinned && <Pin size={13} className="mt-0.5 shrink-0 text-rose-500" />}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-800">{announcement.title}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">{announcement.content}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <h2 className="font-bold text-slate-800">1일차 일정</h2>
            <Link href="/schedule" className="flex items-center gap-0.5 text-xs font-medium text-slate-700">
              전체 보기 <ChevronRight size={14} />
            </Link>
          </div>
          {scheduleFocus ? (
            <div className="border-b border-slate-100 bg-slate-900 px-4 py-4 text-white">
              <p className="text-xs font-bold text-slate-300">{scheduleFocus.label}</p>
              <div className="mt-2 flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-black">{scheduleFocus.schedule.title}</p>
                  {scheduleFocus.schedule.description && (
                    <p className="mt-1 text-sm font-medium text-slate-300">{scheduleFocus.schedule.description}</p>
                  )}
                </div>
                <p className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-slate-100">
                  {scheduleFocus.schedule.start_time}
                  {scheduleFocus.schedule.end_time ? ` - ${scheduleFocus.schedule.end_time}` : ''}
                </p>
              </div>
            </div>
          ) : (
            <p className="border-b border-slate-100 px-4 py-4 text-sm font-medium text-slate-400">
              1일차 남은 일정이 없어요
            </p>
          )}
          {!dayOneSchedules.length ? (
            <p className="px-4 py-5 text-center text-sm text-slate-400">일정이 아직 없어요</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {previewSchedules.map((schedule) => (
                <li key={schedule.id} className="flex items-start gap-3 px-4 py-3">
                  <div className="mt-0.5 flex shrink-0 items-center gap-1 text-slate-500">
                    <Clock size={13} />
                    <span className="font-mono text-xs">{schedule.start_time}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-slate-800">{schedule.title}</p>
                      <span className={`rounded-full px-1.5 py-0.5 text-xs font-medium ${categoryColors[schedule.category]}`}>
                        {categoryLabels[schedule.category]}
                      </span>
                    </div>
                    {schedule.location && (
                      <p className="mt-0.5 flex items-center gap-0.5 text-xs text-slate-400">
                        <MapPin size={11} /> {schedule.location}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <PackingChecklist />

        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <ShieldAlert size={18} className="text-slate-600" />
            <h2 className="font-bold text-slate-800">비상 연락 안내</h2>
          </div>
          <div className="mt-4 space-y-2">
            {[
              { label: '운영 문의', value: '운영진에게 문의' },
              { label: '아프거나 다쳤을 때', value: '가까운 스태프에게 바로 알리기' },
              { label: '분실물', value: '안내 데스크 또는 운영진에게 전달' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3 rounded-xl bg-slate-100 px-3 py-3">
                <Phone size={15} className="mt-0.5 shrink-0 text-slate-500" />
                <div>
                  <p className="text-sm font-bold text-slate-800">{item.label}</p>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div>
          <Link href="/lookup" className="flex flex-col gap-2 rounded-2xl bg-slate-100 p-4">
            <Search size={24} className="text-slate-700" />
            <p className="text-sm font-bold text-slate-800">전체 조/방 찾기</p>
            <p className="text-xs text-slate-500">이름으로 검색</p>
          </Link>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
