import { config } from 'dotenv'

import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import { announcements, groupMembers, groups, roomMembers, rooms, schedules, users } from '../src/db/schema'
import { groupAssignments, roomAssignments } from '../src/lib/assignments'
import { hashPasswordWithRandomSalt } from '../src/lib/auth/password'
import { defaultAnnouncements, retreatSchedules } from '../src/lib/schedule-data'

config({ path: '.env.local' })
config()

const demoUsers = [
  {
    name: '유연우',
    email: 'demo@hanaon.local',
    gender: 'male' as const,
    birthDate: '1990-01-01',
    password: 'hanaon1234',
    role: 'admin' as const,
  },
  {
    name: '김다혜',
    email: 'demo2@hanaon.local',
    gender: 'female' as const,
    birthDate: '1990-01-02',
    password: 'hanaon1234',
    role: 'member' as const,
  },
]

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured.')
  }

  const pool = new Pool({ connectionString: process.env.DATABASE_URL })
  const db = drizzle(pool)

  await db.transaction(async (tx) => {
    await tx.delete(roomMembers)
    await tx.delete(groupMembers)
    await tx.delete(rooms)
    await tx.delete(groups)
    await tx.delete(schedules)
    await tx.delete(announcements)

    for (const [roomIndex, room] of roomAssignments.entries()) {
      const [createdRoom] = await tx
        .insert(rooms)
        .values({
          type: room.type,
          room: room.room,
          note: room.note,
          sortOrder: roomIndex,
        })
        .returning({ id: rooms.id })

      if (room.people.length > 0) {
        await tx.insert(roomMembers).values(
          room.people.map((name, memberIndex) => ({
            roomId: createdRoom.id,
            name,
            sortOrder: memberIndex,
          }))
        )
      }
    }

    for (const [groupIndex, group] of groupAssignments.entries()) {
      const [createdGroup] = await tx
        .insert(groups)
        .values({
          division: group.division,
          groupNumber: group.group,
          sortOrder: groupIndex,
        })
        .returning({ id: groups.id })

      await tx.insert(groupMembers).values(
        group.people.map((name, memberIndex) => ({
          groupId: createdGroup.id,
          name,
          sortOrder: memberIndex,
        }))
      )
    }

    await tx.insert(schedules).values(
      retreatSchedules.map((schedule, index) => ({
        day: schedule.day,
        startTime: schedule.start_time,
        endTime: schedule.end_time ?? schedule.start_time,
        title: schedule.title,
        description: schedule.description,
        location: schedule.location,
        audience: schedule.audience,
        category: schedule.category === 'free' ? 'activity' : schedule.category,
        sortOrder: index,
      }))
    )

    await tx.insert(announcements).values(
      defaultAnnouncements.map((announcement) => ({
        title: announcement.title,
        content: announcement.content,
        audience: announcement.audience,
        isPinned: announcement.is_pinned,
      }))
    )

    for (const demoUser of demoUsers) {
      const { passwordSalt, passwordHash } = await hashPasswordWithRandomSalt(demoUser.password)

      await tx
        .insert(users)
        .values({
          name: demoUser.name,
          email: demoUser.email,
          gender: demoUser.gender,
          birthDate: demoUser.birthDate,
          passwordSalt,
          passwordHash,
          role: demoUser.role,
        })
        .onConflictDoUpdate({
          target: users.email,
          set: {
            name: demoUser.name,
            gender: demoUser.gender,
            birthDate: demoUser.birthDate,
            passwordSalt,
            passwordHash,
            role: demoUser.role,
            updatedAt: new Date(),
          },
        })
    }
  })

  await pool.end()
}

main().catch(async (error) => {
  console.error(error)
  process.exit(1)
})
