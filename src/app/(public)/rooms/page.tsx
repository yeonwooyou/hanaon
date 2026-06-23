import Link from 'next/link'
import { BedDouble, Building2, Search, UserRound } from 'lucide-react'
import { roomAssignments } from '@/lib/assignments'
import { getRoomAssignmentsFromDb } from '@/db/queries/assignments'

type Props = { searchParams: Promise<{ q?: string }> }

const sections = ['게스트하우스', '1층', '2층', '3층', '4층'] as const

function matchesQuery(room: (typeof roomAssignments)[number], query: string) {
  const target = `${room.type} ${room.room} ${room.note ?? ''} ${room.people.join(' ')}`
  return target.toLowerCase().includes(query.toLowerCase())
}

export default async function RoomsPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = q?.trim() ?? ''
  const rooms = await getRoomAssignmentsFromDb().catch(() => null)
  const activeRooms = rooms?.length ? rooms : roomAssignments
  const filteredRooms = query ? activeRooms.filter((room) => matchesQuery(room, query)) : activeRooms
  const totalPeople = activeRooms.reduce((sum, room) => sum + room.people.length, 0)

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      <header className="bg-gradient-to-br from-slate-700 to-zinc-900 px-5 pt-12 pb-7 text-white">
        <div className="flex items-center gap-2 text-slate-200">
          <BedDouble size={18} />
          <p className="text-sm font-semibold">2026 전교인 수련회</p>
        </div>
        <h1 className="mt-2 text-3xl font-black tracking-tight">방 배정</h1>
        <p className="mt-2 text-sm text-slate-200">이름이나 호수로 배정된 방을 확인하세요</p>
      </header>

      <section className="-mt-4 rounded-t-3xl bg-slate-50 px-4 pt-5">
        <form action="/rooms" className="mb-4">
          <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-sm">
            <Search size={17} className="shrink-0 text-slate-400" />
            <input
              name="q"
              defaultValue={query}
              placeholder="이름, 호수, 층 검색"
              className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              autoComplete="off"
            />
            <button type="submit" className="rounded-xl bg-slate-800 px-3 py-2 text-xs font-bold text-white">
              검색
            </button>
          </div>
        </form>

        <div className="mb-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-slate-400">전체 방</p>
            <p className="mt-1 text-2xl font-black text-slate-900">{activeRooms.length}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 p-4 shadow-sm">
            <p className="text-xs font-semibold text-slate-400">배정 인원</p>
            <p className="mt-1 text-2xl font-black text-slate-800">{totalPeople}</p>
          </div>
        </div>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
          <Link href="/groups" className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold text-violet-700 shadow-sm">
            조 편성 보기
          </Link>
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm"
            >
              {section}
            </a>
          ))}
        </div>

        {filteredRooms.length === 0 ? (
          <div className="rounded-2xl bg-white px-5 py-12 text-center shadow-sm">
            <Search size={42} className="mx-auto text-slate-300" />
            <p className="mt-4 font-bold text-slate-700">검색 결과가 없어요</p>
            <p className="mt-1 text-sm text-slate-400">이름이나 호수를 다시 확인해 주세요</p>
          </div>
        ) : (
          <div className="space-y-5">
            {sections.map((section) => {
              const rooms = filteredRooms.filter((room) => room.type === section)
              if (rooms.length === 0) return null

              return (
                <section key={section} id={section} className="scroll-mt-4">
                  <div className="mb-2 flex items-center gap-2 px-1">
                    <Building2 size={17} className="text-slate-500" />
                    <h2 className="font-black text-slate-900">{section}</h2>
                    <span className="text-xs font-semibold text-slate-400">{rooms.length}개</span>
                  </div>

                  <div className="grid gap-3">
                    {rooms.map((room) => (
                      <article key={`${room.type}-${room.room}`} className="rounded-2xl bg-white p-4 shadow-sm">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-lg font-black text-slate-900">{room.room}</h3>
                              {room.note && (
                                <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700">
                                  {room.note}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs font-semibold text-slate-400">{room.type}</p>
                          </div>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500">
                            {room.people.length}명
                          </span>
                        </div>

                        {room.people.length === 0 ? (
                          <p className="mt-4 rounded-xl bg-slate-50 px-3 py-3 text-sm font-medium text-slate-400">
                            배정 전
                          </p>
                        ) : (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {room.people.map((person) => (
                              <span
                                key={person}
                                className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700"
                              >
                                <UserRound size={11} />
                                {person}
                              </span>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
