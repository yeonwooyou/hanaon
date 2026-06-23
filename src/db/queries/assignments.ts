import { asc, eq } from 'drizzle-orm'
import { getDb, hasDatabaseConfig } from '@/db'
import { groupMembers, groups, roomMembers, rooms } from '@/db/schema'
import type { GroupAssignment, RoomAssignment } from '@/lib/assignments'

export async function getRoomAssignmentsFromDb(): Promise<RoomAssignment[] | null> {
  if (!hasDatabaseConfig()) return null

  const db = getDb()
  const rows = await db
    .select({
      id: rooms.id,
      type: rooms.type,
      room: rooms.room,
      note: rooms.note,
      roomSortOrder: rooms.sortOrder,
      memberName: roomMembers.name,
      memberSortOrder: roomMembers.sortOrder,
    })
    .from(rooms)
    .leftJoin(roomMembers, eq(roomMembers.roomId, rooms.id))
    .orderBy(asc(rooms.sortOrder), asc(roomMembers.sortOrder))

  const roomMap = new Map<string, RoomAssignment>()

  rows.forEach((row) => {
    const current = roomMap.get(row.id) ?? {
      type: row.type,
      room: row.room,
      people: [],
      ...(row.note ? { note: row.note } : {}),
    }

    roomMap.set(row.id, {
      ...current,
      people: row.memberName ? [...current.people, row.memberName] : current.people,
    })
  })

  return [...roomMap.values()]
}

export async function getGroupAssignmentsFromDb(): Promise<GroupAssignment[] | null> {
  if (!hasDatabaseConfig()) return null

  const db = getDb()
  const rows = await db
    .select({
      id: groups.id,
      division: groups.division,
      groupNumber: groups.groupNumber,
      groupSortOrder: groups.sortOrder,
      memberName: groupMembers.name,
      memberSortOrder: groupMembers.sortOrder,
    })
    .from(groups)
    .leftJoin(groupMembers, eq(groupMembers.groupId, groups.id))
    .orderBy(asc(groups.sortOrder), asc(groupMembers.sortOrder))

  const groupMap = new Map<string, GroupAssignment>()

  rows.forEach((row) => {
    const current = groupMap.get(row.id) ?? {
      division: row.division as GroupAssignment['division'],
      group: row.groupNumber,
      people: [],
    }

    groupMap.set(row.id, {
      ...current,
      people: row.memberName ? [...current.people, row.memberName] : current.people,
    })
  })

  return [...groupMap.values()]
}
