import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Too Honest AI',
  description: 'Rewrite brutally honest statements into truthful but socially survivable versions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}

