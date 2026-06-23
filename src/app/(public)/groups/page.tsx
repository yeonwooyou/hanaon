import Link from 'next/link'
import { Search, Shield, Trophy, UserRound, UsersRound } from 'lucide-react'
import { groupAssignments } from '@/lib/assignments'
import { getGroupAssignmentsFromDb } from '@/db/queries/assignments'

type Props = { searchParams: Promise<{ q?: string }> }

const divisions = ['남성', '여성'] as const

function matchesQuery(group: (typeof groupAssignments)[number], query: string) {
  const target = `${group.division} ${group.group}조 ${group.people.join(' ')}`
  return target.toLowerCase().includes(query.toLowerCase())
}

export default async function GroupsPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = q?.trim() ?? ''
  const groups = await getGroupAssignmentsFromDb().catch(() => null)
  const activeGroups = groups?.length ? groups : groupAssignments
  const filteredGroups = query ? activeGroups.filter((group) => matchesQuery(group, query)) : activeGroups
  const totalPeople = activeGroups.reduce((sum, group) => sum + group.people.length, 0)

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      <header className="bg-gradient-to-br from-slate-700 to-zinc-900 px-5 pt-12 pb-7 text-white">
        <div className="flex items-center gap-2 text-slate-200">
          <Trophy size={18} />
          <p className="text-sm font-semibold">2026 전교인 수련회</p>
        </div>
        <h1 className="mt-2 text-3xl font-black tracking-tight">조 편성</h1>
        <p className="mt-2 text-sm text-slate-200">이름으로 조를 찾거나 전체 편성을 확인하세요</p>
      </header>

      <section className="-mt-4 rounded-t-3xl bg-slate-50 px-4 pt-5">
        <form action="/groups" className="mb-4">
          <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-sm">
            <Search size={17} className="shrink-0 text-slate-400" />
            <input
              name="q"
              defaultValue={query}
              placeholder="이름 또는 조 번호 검색"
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
            <p className="text-xs font-semibold text-slate-400">전체 조</p>
            <p className="mt-1 text-2xl font-black text-slate-900">{activeGroups.length}</p>
          </div>
          <div className="rounded-2xl bg-violet-50 p-4 shadow-sm">
            <p className="text-xs font-semibold text-violet-400">편성 인원</p>
            <p className="mt-1 text-2xl font-black text-violet-800">{totalPeople}</p>
          </div>
        </div>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
          <Link href="/rooms" className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm">
            방 배정 보기
          </Link>
          {divisions.map((division) => (
            <a
              key={division}
              href={`#${division}`}
              className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold text-violet-700 shadow-sm"
            >
              {division} 조
            </a>
          ))}
        </div>

        {filteredGroups.length === 0 ? (
          <div className="rounded-2xl bg-white px-5 py-12 text-center shadow-sm">
            <Search size={42} className="mx-auto text-slate-300" />
            <p className="mt-4 font-bold text-slate-700">검색 결과가 없어요</p>
            <p className="mt-1 text-sm text-slate-400">이름이나 조 번호를 다시 확인해 주세요</p>
          </div>
        ) : (
          <div className="space-y-5">
            {divisions.map((division) => {
              const groups = filteredGroups.filter((group) => group.division === division)
              if (groups.length === 0) return null

              return (
                <section key={division} id={division} className="scroll-mt-4">
                  <div className="mb-2 flex items-center gap-2 px-1">
                    <UsersRound size={17} className="text-violet-500" />
                    <h2 className="font-black text-slate-900">{division} 조</h2>
                    <span className="text-xs font-semibold text-slate-400">{groups.length}개</span>
                  </div>

                  <div className="grid gap-3">
                    {groups.map((group) => (
                      <article key={`${group.division}-${group.group}`} className="rounded-2xl bg-white p-4 shadow-sm">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <span className="rounded-xl bg-violet-100 p-2 text-violet-700">
                              <Shield size={17} />
                            </span>
                            <div>
                              <h3 className="text-lg font-black text-slate-900">{group.group}조</h3>
                              <p className="text-xs font-semibold text-slate-400">{group.division}</p>
                            </div>
                          </div>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500">
                            {group.people.length}명
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {group.people.map((person) => (
                            <span
                              key={person}
                              className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700"
                            >
                              <UserRound size={11} />
                              {person}
                            </span>
                          ))}
                        </div>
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
