export type Division = {
  id: string
  name: string
  slug: string
}

export type Group = {
  id: string
  division_id: string
  name: string
  color: string
  score: number
  division?: Division
}

export type Room = {
  id: string
  division_id: string
  name: string
  gender: 'male' | 'female'
  floor: number | null
  capacity: number | null
  division?: Division
}

export type ParticipantRole = 'member' | 'leader' | 'room_leader' | 'staff'

export type Participant = {
  id: string
  name: string
  gender: 'male' | 'female'
  grade: string | null
  age: number | null
  phone: string | null
  division_id: string
  group_id: string | null
  room_id: string | null
  role: ParticipantRole
  division?: Division
  group?: Group
  room?: Room
}

export type ScheduleCategory =
  | 'travel'
  | 'meal'
  | 'orientation'
  | 'activity'
  | 'sharing'
  | 'worship'
  | 'lecture'
  | 'closing'
  | 'free'
export type Audience = 'all' | '초등부' | '날자' | '청장년'

export type Schedule = {
  id: string
  day: number
  start_time: string
  end_time: string | null
  title: string
  description: string | null
  location: string | null
  audience: Audience
  category: ScheduleCategory
}

export type Announcement = {
  id: string
  title: string
  content: string
  audience: Audience
  is_pinned: boolean
  created_at: string
}

export type Mission = {
  id: string
  title: string
  description: string | null
  max_points: number
  audience: Audience
}

export type GroupMission = {
  id: string
  group_id: string
  mission_id: string
  is_completed: boolean
  points: number
  completed_at: string | null
  note: string | null
  group?: Group
  mission?: Mission
}
