import type { Announcement, Schedule } from '@/lib/types'

type ScheduleSeed = Omit<Schedule, 'id'> & {
  id: string
}

export const retreatSchedules: ScheduleSeed[] = [
  { id: 'day1-bus', day: 1, start_time: '08:00', end_time: '08:30', title: '버스 출발', description: null, location: null, audience: 'all', category: 'travel' },
  { id: 'day1-travel', day: 1, start_time: '09:00', end_time: '12:00', title: '이동', description: null, location: null, audience: 'all', category: 'travel' },
  { id: 'day1-lunch', day: 1, start_time: '12:00', end_time: '13:30', title: '점심식사', description: null, location: null, audience: 'all', category: 'meal' },
  { id: 'day1-orientation', day: 1, start_time: '13:30', end_time: '14:00', title: '오리엔테이션', description: null, location: null, audience: 'all', category: 'orientation' },
  { id: 'day1-recreation', day: 1, start_time: '14:00', end_time: '15:30', title: '레크레이션', description: null, location: null, audience: 'all', category: 'activity' },
  { id: 'day1-workshop', day: 1, start_time: '15:30', end_time: '18:00', title: '오프닝 워크샵', description: null, location: null, audience: 'all', category: 'orientation' },
  { id: 'day1-dinner', day: 1, start_time: '18:00', end_time: '19:30', title: '저녁식사', description: null, location: null, audience: 'all', category: 'meal' },
  { id: 'day1-testimony', day: 1, start_time: '19:30', end_time: '20:00', title: '간증', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day1-praise', day: 1, start_time: '20:00', end_time: '20:30', title: '찬양', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day1-sermon', day: 1, start_time: '20:30', end_time: '21:30', title: '말씀', description: '돈 벌기', location: null, audience: 'all', category: 'worship' },
  { id: 'day1-prayer', day: 1, start_time: '21:30', end_time: '22:00', title: '기도', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day2-breakfast', day: 2, start_time: '07:30', end_time: '09:30', title: '아침식사', description: null, location: null, audience: 'all', category: 'meal' },
  { id: 'day2-new-family', day: 2, start_time: '09:30', end_time: '10:00', title: '새가족 소개1', description: null, location: null, audience: 'all', category: 'orientation' },
  { id: 'day2-sharing', day: 2, start_time: '10:00', end_time: '12:00', title: '조별 나눔', description: null, location: null, audience: 'all', category: 'sharing' },
  { id: 'day2-lunch', day: 2, start_time: '12:00', end_time: '13:30', title: '점심식사', description: null, location: null, audience: 'all', category: 'meal' },
  { id: 'day2-course-game', day: 2, start_time: '13:30', end_time: '15:00', title: '코스게임', description: '쩐의전쟁', location: null, audience: 'all', category: 'activity' },
  { id: 'day2-lecture', day: 2, start_time: '15:00', end_time: '18:00', title: '선택식강의', description: null, location: null, audience: 'all', category: 'lecture' },
  { id: 'day2-dinner', day: 2, start_time: '18:00', end_time: '19:30', title: '저녁식사', description: null, location: null, audience: 'all', category: 'meal' },
  { id: 'day2-testimony', day: 2, start_time: '19:30', end_time: '20:00', title: '간증', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day2-praise', day: 2, start_time: '20:00', end_time: '20:30', title: '찬양', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day2-sermon', day: 2, start_time: '20:30', end_time: '21:30', title: '말씀', description: '돈 쓰기', location: null, audience: 'all', category: 'worship' },
  { id: 'day2-prayer', day: 2, start_time: '21:30', end_time: '22:00', title: '기도', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day3-breakfast', day: 3, start_time: '07:30', end_time: '09:30', title: '아침식사', description: null, location: null, audience: 'all', category: 'meal' },
  { id: 'day3-new-family', day: 3, start_time: '09:30', end_time: '10:00', title: '새가족 소개2', description: null, location: null, audience: 'all', category: 'orientation' },
  { id: 'day3-sharing', day: 3, start_time: '10:00', end_time: '12:00', title: '조별 나눔', description: null, location: null, audience: 'all', category: 'sharing' },
  { id: 'day3-lunch', day: 3, start_time: '12:00', end_time: '13:30', title: '점심식사', description: null, location: null, audience: 'all', category: 'meal' },
  { id: 'day3-outing', day: 3, start_time: '13:30', end_time: '16:30', title: '나들이', description: null, location: null, audience: 'all', category: 'activity' },
  { id: 'day3-lobby-concert', day: 3, start_time: '16:30', end_time: '18:00', title: '로비음악회', description: null, location: null, audience: 'all', category: 'activity' },
  { id: 'day3-dinner', day: 3, start_time: '18:00', end_time: '19:30', title: '저녁식사', description: null, location: null, audience: 'all', category: 'meal' },
  { id: 'day3-testimony', day: 3, start_time: '19:30', end_time: '20:00', title: '간증', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day3-praise', day: 3, start_time: '20:00', end_time: '20:30', title: '찬양', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day3-sermon', day: 3, start_time: '20:30', end_time: '21:30', title: '말씀', description: '공동체와 돈', location: null, audience: 'all', category: 'worship' },
  { id: 'day3-prayer', day: 3, start_time: '21:30', end_time: '22:00', title: '기도', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day3-hope-sharing', day: 3, start_time: '22:00', end_time: '23:00', title: '소망나누기', description: '조별나눔', location: null, audience: 'all', category: 'sharing' },
  { id: 'day4-breakfast', day: 4, start_time: '07:30', end_time: '09:30', title: '아침식사', description: null, location: null, audience: 'all', category: 'meal' },
  { id: 'day4-worship', day: 4, start_time: '09:30', end_time: '11:00', title: '찬양/말씀', description: null, location: null, audience: 'all', category: 'worship' },
  { id: 'day4-closing', day: 4, start_time: '11:00', end_time: '12:00', title: '마무리/단체사진', description: null, location: null, audience: 'all', category: 'closing' },
]

export const defaultAnnouncements = [
  {
    id: 'local-announcement-test',
    title: '공지 테스트',
    content: '공지테스트입니다.',
    audience: 'all',
    is_pinned: true,
    created_at: new Date().toISOString(),
  },
] satisfies Announcement[]
