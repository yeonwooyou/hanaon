import AdminSidebar from '@/components/layout/AdminSidebar'
import { requireAdminUser } from '@/lib/auth/session'

export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdminUser()

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <AdminSidebar />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}
