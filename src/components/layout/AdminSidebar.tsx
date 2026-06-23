'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Calendar,
  Bell,
  LogOut,
} from 'lucide-react'
import { logout } from '@/lib/auth/actions'

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: '대시보드', exact: true },
  { href: '/admin/schedules', icon: Calendar, label: '일정 관리' },
  { href: '/admin/announcements', icon: Bell, label: '공지 관리' },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 shrink-0 bg-slate-900 text-white flex flex-col min-h-screen">
      <div className="px-4 py-5 border-b border-slate-700">
        <p className="text-xs text-slate-400 font-medium">관리자</p>
        <p className="text-lg font-bold text-white">하나온</p>
      </div>
      <nav className="flex-1 py-4 space-y-0.5">
        {navItems.map(({ href, icon: Icon, label, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg mx-2 transition-colors ${
                active
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t border-slate-700">
        <form action={logout}>
          <button
            type="submit"
            className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white w-full rounded-lg hover:bg-slate-800 transition-colors"
          >
            <LogOut size={18} />
            로그아웃
          </button>
        </form>
      </div>
    </aside>
  )
}
