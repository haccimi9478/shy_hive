import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SkiHIve - 滑雪体验平台',
  description: '专业的滑雪装备定制与飞行体验平台',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  )
}

