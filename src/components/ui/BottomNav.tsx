'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Users, Calendar, Bell } from 'lucide-react'

const navItems = [
  { href: '/home', icon: Home, label: '홈' },
  { href: '/lookup', icon: Users, label: '전체 조/방' },
  { href: '/schedule', icon: Calendar, label: '일정' },
  { href: '/announcements', icon: Bell, label: '공지' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 z-50">
      <div className="flex" style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}>
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center pt-2 pb-1 gap-0.5 text-xs font-medium transition-colors ${
                active ? 'text-slate-700' : 'text-slate-400'
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.5} />
              <span>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
