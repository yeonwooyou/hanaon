import { BedDouble, CircleOff, Search, Users } from 'lucide-react'
import { groupAssignments, roomAssignments, type GroupAssignment, type RoomAssignment } from '@/lib/assignments'
import { getGroupAssignmentsFromDb, getRoomAssignmentsFromDb } from '@/db/queries/assignments'

type Props = { searchParams: Promise<{ q?: string }> }
type LookupResult = {
  name: string
  room: RoomAssignment | null
  group: GroupAssignment | null
}

async function getAssignments() {
  try {
    const [dbRooms, dbGroups] = await Promise.all([getRoomAssignmentsFromDb(), getGroupAssignmentsFromDb()])

    return {
      rooms: dbRooms?.length ? dbRooms : roomAssignments,
      groups: dbGroups?.length ? dbGroups : groupAssignments,
    }
  } catch {
    return {
      rooms: roomAssignments,
      groups: groupAssignments,
    }
  }
}

function findRoomByName(name: string, rooms: RoomAssignment[]) {
  return rooms.find((room) => room.people.includes(name)) ?? null
}

function findGroupByName(name: string, groups: GroupAssignment[]) {
  return groups.find((group) => group.people.includes(name)) ?? null
}

function getLookupResults(query: string, rooms: RoomAssignment[], groups: GroupAssignment[]) {
  if (!query) return []

  const names = new Set<string>()

  rooms.forEach((room) => {
    room.people.forEach((person) => {
      if (person.includes(query)) names.add(person)
    })
  })

  groups.forEach((group) => {
    group.people.forEach((person) => {
      if (person.includes(query)) names.add(person)
    })
  })

  return [...names].slice(0, 10).map<LookupResult>((name) => ({
    name,
    room: findRoomByName(name, rooms),
    group: findGroupByName(name, groups),
  }))
}

export default async function LookupPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = q?.trim() ?? ''
  const { rooms, groups } = await getAssignments()
  const results = getLookupResults(query, rooms, groups)

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white px-4 pt-12 pb-4">
        <h1 className="mb-3 text-xl font-black text-slate-900">전체 조/방 찾기</h1>
        <form method="GET" action="/lookup">
          <div className="flex gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5">
              <Search size={16} className="shrink-0 text-slate-400" />
              <input
                name="q"
                defaultValue={query}
                placeholder="이름을 입력하세요"
                className="flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                autoComplete="off"
              />
            </div>
            <button type="submit" className="rounded-xl bg-slate-800 px-4 text-sm font-semibold text-white">
              찾기
            </button>
          </div>
        </form>
      </div>

      <div className="space-y-4 px-4 py-4">
        {query && results.length === 0 && (
          <div className="py-12 text-center">
            <CircleOff size={40} className="mx-auto mb-3 text-slate-300" />
            <p className="font-medium text-slate-600">찾을 수 없어요</p>
            <p className="mt-1 text-sm text-slate-400">이름을 다시 확인해 주세요</p>
          </div>
        )}

        {!query && (
          <div className="py-16 text-center">
            <Search size={48} className="mx-auto mb-4 text-slate-300" />
            <p className="font-medium text-slate-600">이름으로 검색하면</p>
            <p className="mt-1 text-sm text-slate-400">내 조와 방을 확인할 수 있어요</p>
          </div>
        )}

        {results.map((person) => (
          <div key={person.name} className="space-y-3">
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="border-b border-slate-100 px-4 py-3">
                <span className="text-base font-bold text-slate-900">{person.name}</span>
              </div>

              <div className="px-4 py-3">
                <div className="mb-2 flex items-center gap-2">
                  <Users size={15} className="text-slate-400" />
                  <span className="text-sm font-semibold text-slate-700">
                    {person.group ? `${person.group.group}조` : '조 배정 전'}
                  </span>
                  {person.group && <span className="ml-auto text-xs text-slate-400">{person.group.division}</span>}
                </div>
                {person.group && (
                  <div className="flex flex-wrap gap-1.5">
                    {person.group.people.map((member) => (
                      <span
                        key={member}
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          member === person.name
                            ? 'bg-slate-200 font-semibold text-slate-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {member}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 px-4 py-3">
                <div className="mb-2 flex items-center gap-2">
                  <BedDouble size={15} className="text-slate-400" />
                  <span className="text-sm font-semibold text-slate-700">
                    {person.room ? `${person.room.room} · ${person.room.type}` : '방 배정 전'}
                  </span>
                </div>
                {person.room && (
                  <div className="flex flex-wrap gap-1.5">
                    {person.room.people.map((member) => (
                      <span
                        key={member}
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          member === person.name
                            ? 'bg-blue-100 font-semibold text-blue-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {member}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
