import Link from 'next/link'
import { LockKeyhole, Mail, UserPlus } from 'lucide-react'
import { login } from '@/lib/auth/actions'

type Props = {
  searchParams: Promise<{
    error?: string
    message?: string
  }>
}

export default async function LoginPage({ searchParams }: Props) {
  const { error, message } = await searchParams

  return (
    <main className="flex min-h-screen flex-col bg-slate-50">
      <section className="flex flex-1 flex-col justify-center px-5 py-10">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-7">
            <p className="text-sm font-bold text-slate-700">2026 전교인 수련회</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-[0.01em] text-slate-950">하.나.의.교회</h1>
            <p className="mt-2 text-sm text-slate-500">로그인하고 수련회 정보를 확인하세요</p>
          </div>

          <form action={login} className="rounded-3xl bg-white p-5 shadow-sm">
            <div className="space-y-4">
              {message && (
                <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{message}</p>
              )}
              {error && (
                <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p>
              )}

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
                <span className="text-xs font-bold text-slate-500">비밀번호</span>
                <span className="mt-1.5 flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-3">
                  <LockKeyhole size={17} className="text-slate-400" />
                  <input
                    name="password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="current-password"
                    placeholder="6자 이상"
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="mt-5 w-full rounded-2xl bg-slate-800 px-4 py-3.5 text-sm font-black text-white shadow-sm transition-colors hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
            >
              로그인
            </button>
          </form>

          <div className="mt-4 flex items-center justify-center gap-2 text-sm">
            <span className="text-slate-400">처음 오셨나요?</span>
            <Link href="/signup" className="inline-flex items-center gap-1 font-bold text-slate-700">
              <UserPlus size={14} />
              회원가입
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
