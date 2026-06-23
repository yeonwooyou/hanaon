import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '하나온',
  description: '2026 전교인 수련회',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  )
}
