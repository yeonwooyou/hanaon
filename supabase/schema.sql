-- 하나온 수련회 DB 스키마
-- Supabase SQL Editor에서 전체 실행

-- 부서 (Division)
CREATE TABLE IF NOT EXISTS divisions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 조 (Group)
CREATE TABLE IF NOT EXISTS groups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  division_id UUID REFERENCES divisions(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT '#6366f1',
  score INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 방 (Room)
CREATE TABLE IF NOT EXISTS rooms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  division_id UUID REFERENCES divisions(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  floor INTEGER,
  capacity INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 참가자 (Participant)
CREATE TABLE IF NOT EXISTS participants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  grade TEXT,
  age INTEGER,
  phone TEXT,
  division_id UUID REFERENCES divisions(id) ON DELETE SET NULL,
  group_id UUID REFERENCES groups(id) ON DELETE SET NULL,
  room_id UUID REFERENCES rooms(id) ON DELETE SET NULL,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'leader', 'room_leader', 'staff')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 일정 (Schedule)
CREATE TABLE IF NOT EXISTS schedules (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  day INTEGER NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT,
  title TEXT NOT NULL,
  description TEXT,
  location TEXT,
  audience TEXT NOT NULL DEFAULT 'all' CHECK (audience IN ('all', '초등부', '날자', '청장년')),
  category TEXT NOT NULL DEFAULT 'activity' CHECK (category IN ('worship', 'meal', 'activity', 'free')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 공지사항 (Announcement)
CREATE TABLE IF NOT EXISTS announcements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  audience TEXT NOT NULL DEFAULT 'all' CHECK (audience IN ('all', '초등부', '날자', '청장년')),
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 미션 (Mission)
CREATE TABLE IF NOT EXISTS missions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  max_points INTEGER NOT NULL DEFAULT 10,
  audience TEXT NOT NULL DEFAULT 'all' CHECK (audience IN ('all', '초등부', '날자', '청장년')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 조별 미션 현황 (GroupMission)
CREATE TABLE IF NOT EXISTS group_missions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
  mission_id UUID REFERENCES missions(id) ON DELETE CASCADE,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  points INTEGER NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ,
  note TEXT,
  UNIQUE(group_id, mission_id)
);

-- 인덱스
CREATE INDEX IF NOT EXISTS idx_participants_name ON participants(name);
CREATE INDEX IF NOT EXISTS idx_participants_group ON participants(group_id);
CREATE INDEX IF NOT EXISTS idx_participants_room ON participants(room_id);
CREATE INDEX IF NOT EXISTS idx_schedules_day ON schedules(day, start_time);
CREATE INDEX IF NOT EXISTS idx_group_missions_group ON group_missions(group_id);

-- RLS 활성화
ALTER TABLE divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_missions ENABLE ROW LEVEL SECURITY;

-- 공개 읽기 허용
CREATE POLICY "allow_read" ON divisions FOR SELECT USING (true);
CREATE POLICY "allow_read" ON groups FOR SELECT USING (true);
CREATE POLICY "allow_read" ON rooms FOR SELECT USING (true);
CREATE POLICY "allow_read" ON participants FOR SELECT USING (true);
CREATE POLICY "allow_read" ON schedules FOR SELECT USING (true);
CREATE POLICY "allow_read" ON announcements FOR SELECT USING (true);
CREATE POLICY "allow_read" ON missions FOR SELECT USING (true);
CREATE POLICY "allow_read" ON group_missions FOR SELECT USING (true);

-- 부서 기본 데이터
INSERT INTO divisions (name, slug) VALUES
  ('초등부', 'elementary'),
  ('날자', 'youth'),
  ('청장년', 'young-adult')
ON CONFLICT (slug) DO NOTHING;
