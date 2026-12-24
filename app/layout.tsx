import type { Metadata } from "next"
import { Figtree } from "next/font/google"
import "./globals.css"

const body = Figtree({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" })

export const metadata: Metadata = {
  title: "Inlighn Tech internships",
  description: "Internship programmes in AI, full-stack, data engineering and cybersecurity, from 14 to 20 weeks.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={body.variable}>
      <body>{children}</body>
    </html>
  )
}
