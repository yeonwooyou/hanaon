import Link from 'next/link'
import { CalendarDays, LockKeyhole, Mail, UserRound, VenusAndMars } from 'lucide-react'
import { signup } from '@/lib/auth/actions'

type Props = {
  searchParams: Promise<{
    error?: string
  }>
}

export default async function SignupPage({ searchParams }: Props) {
  const { error } = await searchParams

  return (
    <main className="flex min-h-screen flex-col bg-slate-50">
      <section className="flex flex-1 flex-col justify-center px-5 py-10">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-7">
            <p className="text-sm font-bold text-slate-700">2026 전교인 수련회</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950">회원가입</h1>
            <p className="mt-2 text-sm text-slate-500">하.나.의.교회 계정을 만들어 주세요</p>
          </div>

          <form action={signup} className="rounded-3xl bg-white p-5 shadow-sm">
            <div className="space-y-4">
              {error && (
                <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p>
              )}

              <label className="block">
                <span className="text-xs font-bold text-slate-500">이름</span>
                <span className="mt-1.5 flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-3">
                  <UserRound size={17} className="text-slate-400" />
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="이름"
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </span>
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-500">이메일</span>
                <span className="mt-1.5 flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-3">
                  <Mail size={17} className="text-slate-400" />
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </span>
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-500">성별</span>
                <span className="mt-1.5 flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-3">
                  <VenusAndMars size={17} className="text-slate-400" />
                  <select
                    name="gender"
                    required
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      선택
                    </option>
                    <option value="female">여성</option>
                    <option value="male">남성</option>
                  </select>
                </span>
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-500">생년월일</span>
                <span className="mt-1.5 flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-3">
                  <CalendarDays size={17} className="text-slate-400" />
                  <input
                    name="birthDate"
                    type="date"
                    required
                    max="2026-06-15"
                    autoComplete="bday"
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none"
                  />
                </span>
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-500">비밀번호</span>
                <span className="mt-1.5 flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-3">
                  <LockKeyhole size={17} className="text-slate-400" />
                  <input
                    name="password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    placeholder="6자 이상"
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </span>
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-500">비밀번호 확인</span>
                <span className="mt-1.5 flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-3">
                  <LockKeyhole size={17} className="text-slate-400" />
                  <input
                    name="passwordConfirm"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    placeholder="한 번 더 입력"
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="mt-5 w-full rounded-2xl bg-slate-800 px-4 py-3.5 text-sm font-black text-white shadow-sm transition-colors hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
            >
              가입하기
            </button>
          </form>

          <div className="mt-4 text-center text-sm">
            <span className="text-slate-400">이미 계정이 있나요?</span>{' '}
            <Link href="/login" className="font-bold text-slate-700">
              로그인
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
