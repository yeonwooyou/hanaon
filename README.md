# Hanaon

Retreat web app for login, rooms, groups, schedules, announcements, and admin updates.

## Getting Started

First, install dependencies and prepare the local database:

```bash
cp .env.example .env.local
npm install
npm run db:up
npm run db:migrate
npm run db:seed
```

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## 구현된 UI

Hanaon은 수련회 현장에서 빠르게 필요한 정보를 확인하는 모바일 우선 웹앱입니다. 참가자 화면은 로그인, 개인 방/조 배정, 전체 조/방 검색, 일정, 공지, 비상 안내에 집중하고, 관리자 화면은 `/admin` 아래에서 공지와 일정을 수정하는 구조입니다.

### 화면 구조

| Route | 화면 | 역할 |
| --- | --- | --- |
| `/` | Redirect | `/login`으로 이동합니다. |
| `/login` | 로그인 | 이메일/비밀번호 로그인, 성공/오류 메시지 표시. |
| `/signup` | 회원가입 | 이름, 이메일, 성별, 생년월일, 비밀번호, 비밀번호 확인 입력. |
| `/home` | 홈 | 로그인 후 개인화된 수련회 대시보드. |
| `/lookup` | 전체 조/방 찾기 | 이름으로 방 배정과 조 편성을 함께 검색. |
| `/rooms` | 방 배정 | 건물/층 섹션별 방 배정 목록과 검색. |
| `/groups` | 조 편성 | 남성/여성 구분별 조 편성 목록과 검색. |
| `/schedule` | 전체 일정 | 4일차 수련회 일정을 카테고리별 색상/아이콘으로 표시. |
| `/schedule/[id]` | 일정 상세 | 일정 상세 정보와 같은 일차의 다른 일정 이동. |
| `/announcements` | 공지사항 | 전체 공지 목록, 고정 공지, 대상 배지 표시. |
| `/admin` | 관리자 대시보드 | 공지/일정 개수와 관리 화면 바로가기. |
| `/admin/announcements` | 공지 관리 | 공지 등록, 수정, 고정, 대상 지정, 삭제. |
| `/admin/schedules` | 일정 관리 | 일정 일차, 시간, 제목, 대상, 카테고리, 장소, 설명 수정. |

### 참가자 UI

로그인이 필요한 참가자 화면은 공통 하단 탭 내비게이션을 사용합니다.

- `홈` -> `/home`
- `전체 조/방` -> `/lookup`
- `일정` -> `/schedule`
- `공지` -> `/announcements`

하단 내비게이션은 화면 아래에 고정되며, 모바일 safe area를 고려해 하단 padding을 적용합니다.

홈 화면은 다음 정보를 한 화면에 모읍니다.

- `2026 전교인 수련회`와 `하.나.의.교회`를 강조하는 상단 hero 영역.
- 로그인 사용자의 이름이 배정 데이터에 있을 때 표시되는 개인 방/조 카드.
- 고정 여부를 보여주는 공지 미리보기와 전체 공지 이동 링크.
- 한국 시간 기준으로 현재 또는 다음 일정을 강조하는 1일차 일정 미리보기.
- 브라우저 `localStorage`의 `hanaon-packing-checklist`에 저장되는 준비물 체크리스트.
- 비상 연락 안내와 전체 조/방 찾기 바로가기.

검색 화면은 현장에서 빠르게 찾는 사용 흐름에 맞춰 구성되어 있습니다.

- `/lookup`은 `?q=` 검색어를 받아 최대 10명의 검색 결과를 보여주고, 각 사람의 방/조 정보를 함께 표시합니다.
- `/rooms`는 이름, 호수, 층/섹션, 방 타입, 메모 기준으로 검색합니다.
- `/groups`는 이름 또는 조 번호로 검색하고 `남성`, `여성` 조를 구분해 보여줍니다.

### 일정 UI

일정 화면은 `1일차`, `2일차`, `3일차`, `4일차`를 지원합니다.

일정 카테고리는 badge, timeline rail, icon으로 구분합니다.

- `travel` -> 이동
- `meal` -> 식사
- `orientation` -> 안내
- `activity` -> 활동
- `sharing` -> 나눔
- `worship` -> 예배
- `lecture` -> 강의
- `closing` -> 마무리
- `free` -> 자유, timeline 화면에서는 activity 스타일로 정규화

일정 상세 화면은 제목, 일차, 시간, 대상, 장소, 카테고리, 상세 설명을 표시합니다. 설명이 없는 일정은 카테고리별 기본 안내 문구를 사용하고, 같은 일차의 다른 일정으로 바로 이동할 수 있습니다.

### 공지 UI

공지 화면은 다음 표시 상태를 지원합니다.

- 고정 공지는 상단 강조선과 `고정` 배지로 표시.
- 대상 배지: `전체`, `초등부`, `날자`, `청장년`.
- 여러 줄 공지 내용 표시.
- 생성 시각은 한국어 날짜 형식으로 표시.

홈에서는 공지를 짧게 미리 보여주고, `/announcements`에서는 전체 공지 개수와 고정 공지 개수를 함께 보여줍니다.

### 관리자 UI

관리자 화면은 `admin` role을 가진 로그인 사용자만 접근할 수 있습니다. 일반 사용자가 `/admin`으로 접근하면 `/home`으로 이동합니다.

관리자 영역은 사이드바 기반으로 구성됩니다.

- `대시보드`
- `일정 관리`
- `공지 관리`
- `로그아웃`

대시보드는 공지와 일정 개수를 보여주고, 각 관리 화면으로 이동하는 바로가기를 제공합니다.

공지 관리 화면에서 할 수 있는 작업:

- 새 공지 등록.
- 제목, 내용, 대상, 고정 여부 수정.
- 기존 공지 삭제.
- server action 처리 후 query parameter 기반 성공 메시지 표시.

일정 관리 화면에서 할 수 있는 작업:

- 일차와 시작 시간 기준으로 정렬된 기존 일정 수정.
- 일차, 시작 시간, 종료 시간, 제목, 대상, 카테고리, 장소, 설명 수정.
- 카테고리 선택: 이동, 식사, 안내, 활동, 나눔, 예배, 강의, 마무리.

### 시각 디자인 시스템

현재 UI는 다음 기준으로 구현되어 있습니다.

- Next.js App Router와 route-level server component 중심 구성.
- Tailwind CSS v4 utility class 사용.
- 화면/액션 아이콘은 `lucide-react` 사용.
- 한글 우선 폰트: `Apple SD Gothic Neo`, `Noto Sans KR`, system sans-serif fallback.
- slate/zinc 기반 팔레트, 흰색 카드, 부드러운 shadow, 둥근 section, 어두운 primary action 버튼.
- 참가자 화면은 모바일 우선, 관리자 화면은 desktop grid와 sidebar layout 보강.

전역 theme 값은 `src/app/globals.css`에 있고, 대부분의 화면 구성은 `src/app` route 파일에 직접 구현되어 있습니다. 공통 내비게이션 컴포넌트는 `src/components` 아래에 있습니다.

### UI 데이터 동작

참가자 공개 화면은 데이터베이스의 방, 조, 일정, 공지를 먼저 읽습니다. 데이터베이스 질의가 실패하거나 내용이 비어 있으면 `src/lib/assignments.ts`, `src/lib/schedule-data.ts`의 정적 수련회 데이터로 fallback되어 로컬 개발 중에도 UI를 둘러볼 수 있습니다.

인증은 환경 설정에 따라 local CSV-backed users, database users, Supabase를 사용할 수 있습니다. 보호된 참가자 route는 `src/proxy.ts`에서 처리하고, 관리자 권한은 `requireAdminUser()`에서 검증합니다.

## Local PostgreSQL

The app uses Docker PostgreSQL for local development.

```bash
npm run db:up        # start PostgreSQL
npm run db:generate  # generate Drizzle migrations after schema changes
npm run db:migrate   # apply migrations
npm run db:seed      # load retreat rooms, groups, schedules, and test announcement
npm run db:studio    # inspect data in Drizzle Studio
```

If PostgreSQL is not running or `DATABASE_URL` is missing, the app falls back to the static retreat data so the UI remains usable during development.

Seeded demo accounts:

```txt
admin:  demo@hanaon.local / hanaon1234
member: demo2@hanaon.local / hanaon1234
```

## Oracle Cloud Staging Deploy

The production-like deployment target is one Oracle Cloud Always Free VM running Docker Compose.

```txt
Caddy -> Next.js app -> PostgreSQL
```

Prepare the server:

```bash
chmod +x scripts/setup-oracle-vm.sh
./scripts/setup-oracle-vm.sh
```

Log out and back in so the Docker group applies.

Open these ports in the Oracle Cloud security list or network security group:

```txt
22/tcp
80/tcp
443/tcp
```

Clone the project and create the production environment file:

```bash
cp .env.production.example .env.production
```

Edit `.env.production` on the server:

```txt
APP_DOMAIN=your-domain.example
ACME_EMAIL=you@example.com
POSTGRES_PASSWORD=use-a-long-random-password
AUTH_SECRET=use-a-long-random-session-secret
DATABASE_URL=postgres://hanaon:use-a-long-random-password@postgres:5432/hanaon
```

For a temporary HTTP-only staging deploy before a domain is ready, use:

```txt
APP_DOMAIN=:80
```

Start the stack:

```bash
chmod +x scripts/deploy-prod.sh
./scripts/deploy-prod.sh
```

Run the seed only on the first staging setup if you want the sample retreat data:

```bash
RUN_SEED=1 ./scripts/deploy-prod.sh
```

Check the app:

```bash
curl https://your-domain.example/api/health
```

Create a database backup:

```bash
chmod +x scripts/backup-db.sh
./scripts/backup-db.sh
```

Useful production commands:

```bash
docker compose -f docker-compose.prod.yml logs -f app
docker compose -f docker-compose.prod.yml logs -f caddy
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml restart app
```

For staging without a domain, use `APP_DOMAIN=:80`. For HTTPS, point a real DNS record to the VM and set `APP_DOMAIN` to that domain. Caddy needs the domain to resolve to the server to issue HTTPS certificates.

## Deploy Update Flow

After changing code:

```bash
git pull
./scripts/backup-db.sh
./scripts/deploy-prod.sh
curl https://your-domain.example/api/health
```

Run `RUN_SEED=1 ./scripts/deploy-prod.sh` only when intentionally loading seed data.
