import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Inlign Tech',
  description: 'A technology training site with a 3D hero, programs and contact details.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
