import {
  boolean,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  time,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'

export const genderEnum = pgEnum('gender', ['male', 'female'])
export const audienceEnum = pgEnum('audience', ['all', '초등부', '날자', '청장년'])
export const scheduleCategoryEnum = pgEnum('schedule_category', [
  'travel',
  'meal',
  'orientation',
  'activity',
  'sharing',
  'worship',
  'lecture',
  'closing',
])
export const userRoleEnum = pgEnum('user_role', ['member', 'admin'])

const timestamps = {
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}

export const users = pgTable(
  'users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 80 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    gender: genderEnum('gender').notNull(),
    birthDate: date('birth_date').notNull(),
    passwordSalt: text('password_salt').notNull(),
    passwordHash: text('password_hash').notNull(),
    role: userRoleEnum('role').notNull().default('member'),
    ...timestamps,
  },
  (table) => ({
    emailUnique: uniqueIndex('idx_users_email_unique').on(table.email),
    nameIndex: index('idx_users_name').on(table.name),
  })
)

export const rooms = pgTable(
  'rooms',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    type: varchar('type', { length: 80 }).notNull(),
    room: varchar('room', { length: 80 }).notNull(),
    note: varchar('note', { length: 120 }),
    sortOrder: integer('sort_order').notNull(),
    ...timestamps,
  },
  (table) => ({
    roomUnique: uniqueIndex('idx_rooms_type_room_unique').on(table.type, table.room),
    roomSearchIndex: index('idx_rooms_room').on(table.room),
  })
)

export const roomMembers = pgTable(
  'room_members',
  {
    roomId: uuid('room_id')
      .notNull()
      .references(() => rooms.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 80 }).notNull(),
    sortOrder: integer('sort_order').notNull(),
    ...timestamps,
  },
  (table) => ({
    pk: primaryKey({ columns: [table.roomId, table.name] }),
    nameIndex: index('idx_room_members_name').on(table.name),
  })
)

export const groups = pgTable(
  'groups',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    division: varchar('division', { length: 20 }).notNull(),
    groupNumber: integer('group_number').notNull(),
    sortOrder: integer('sort_order').notNull(),
    ...timestamps,
  },
  (table) => ({
    groupUnique: uniqueIndex('idx_groups_division_number_unique').on(table.division, table.groupNumber),
    groupNumberIndex: index('idx_groups_group_number').on(table.groupNumber),
  })
)

export const groupMembers = pgTable(
  'group_members',
  {
    groupId: uuid('group_id')
      .notNull()
      .references(() => groups.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 80 }).notNull(),
    sortOrder: integer('sort_order').notNull(),
    ...timestamps,
  },
  (table) => ({
    pk: primaryKey({ columns: [table.groupId, table.name] }),
    nameIndex: index('idx_group_members_name').on(table.name),
  })
)

export const schedules = pgTable(
  'schedules',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    day: integer('day').notNull(),
    startTime: time('start_time').notNull(),
    endTime: time('end_time').notNull(),
    title: varchar('title', { length: 160 }).notNull(),
    description: text('description'),
    location: varchar('location', { length: 160 }),
    audience: audienceEnum('audience').notNull().default('all'),
    category: scheduleCategoryEnum('category').notNull(),
    sortOrder: integer('sort_order').notNull(),
    ...timestamps,
  },
  (table) => ({
    dayStartIndex: index('idx_schedules_day_start').on(table.day, table.startTime),
  })
)

export const announcements = pgTable(
  'announcements',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 160 }).notNull(),
    content: text('content').notNull(),
    audience: audienceEnum('audience').notNull().default('all'),
    isPinned: boolean('is_pinned').notNull().default(false),
    ...timestamps,
  },
  (table) => ({
    pinnedCreatedIndex: index('idx_announcements_pinned_created').on(table.isPinned, table.createdAt),
  })
)
